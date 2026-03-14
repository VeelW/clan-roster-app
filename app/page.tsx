import {
  createMember,
  setMemberRank,
  signInWithEmail,
  signOut,
  signUpWithEmail,
  toggleMemberStatus
} from '@/app/actions';
import { createServerSupabaseClient } from '@/lib/supabase-auth';
import { supabaseAdmin } from '@/lib/supabase';
import { ClanMember, ClanRank } from '@/types/clan';

const RANKS: ClanRank[] = ['leader', 'officer', 'veteran', 'member', 'recruit'];

type SearchParams = Record<string, string | string[] | undefined>;
type PageProps = {
  searchParams?: SearchParams | Promise<SearchParams>;
};

async function getMembers(): Promise<ClanMember[]> {
  const { data, error } = await supabaseAdmin
    .from('clan_members')
    .select('*')
    .order('active', { ascending: false })
    .order('joined_at', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function Alert({ type, message }: { type: 'error' | 'info'; message: string }) {
  return <div className={`alert ${type === 'error' ? 'alert-error' : 'alert-info'}`}>{message}</div>;
}

function AuthCard({
  errorMessage,
  infoMessage,
  captchaSiteKey
}: {
  errorMessage?: string;
  infoMessage?: string;
  captchaSiteKey?: string;
}) {
  const captchaEnabled = Boolean(captchaSiteKey);

  return (
    <main className="container">
      <section className="card">
        <h1>Clan Manager Login</h1>
        <p>Use your email to sign in or create an account.</p>
        {errorMessage ? <Alert type="error" message={errorMessage} /> : null}
        {infoMessage ? <Alert type="info" message={infoMessage} /> : null}
        {!captchaEnabled ? (
          <Alert
            type="error"
            message="CAPTCHA is not configured. Set NEXT_PUBLIC_TURNSTILE_SITE_KEY in environment variables."
          />
        ) : null}
        <div className="grid-form">
          <form action={signInWithEmail} className="grid-form">
            <input type="email" name="email" placeholder="Email" required />
            <input type="password" name="password" placeholder="Password" required minLength={6} />
            {captchaEnabled ? (
              <div className="captcha-wrap">
                <div
                  className="cf-turnstile"
                  data-sitekey={captchaSiteKey}
                  data-response-field-name="captcha_token"
                />
              </div>
            ) : null}
            <button type="submit">Sign in</button>
          </form>
          <form action={signUpWithEmail} className="grid-form">
            <input type="email" name="email" placeholder="Email" required />
            <input type="password" name="password" placeholder="Password" required minLength={6} />
            {captchaEnabled ? (
              <div className="captcha-wrap">
                <div
                  className="cf-turnstile"
                  data-sitekey={captchaSiteKey}
                  data-response-field-name="captcha_token"
                />
              </div>
            ) : null}
            <button type="submit">Sign up</button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await Promise.resolve(searchParams ?? {});
  const errorMessage = firstParam(params.error);
  const infoMessage = firstParam(params.info);
  const captchaSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return <AuthCard errorMessage={errorMessage} infoMessage={infoMessage} captchaSiteKey={captchaSiteKey} />;
  }

  const members = await getMembers();

  return (
    <main className="container">
      <header>
        <h1>Clan Members Dashboard</h1>
        <p>Logged in as {user.email}</p>
        <form action={signOut}>
          <button type="submit">Sign out</button>
        </form>
      </header>

      {errorMessage ? <Alert type="error" message={errorMessage} /> : null}
      {infoMessage ? <Alert type="info" message={infoMessage} /> : null}

      <section className="card">
        <h2>Add Member</h2>
        <form action={createMember} className="grid-form">
          <input name="nickname" placeholder="Nickname" required />
          <input name="discord_tag" placeholder="Discord (example user#1234)" />
          <input name="game_uid" placeholder="Game ID" />
          <select name="rank" defaultValue="member">
            {RANKS.map((rank) => (
              <option key={rank} value={rank}>
                {rank}
              </option>
            ))}
          </select>
          <input name="timezone" placeholder="Timezone (example Europe/Moscow)" />
          <textarea name="notes" placeholder="Notes" rows={3} />
          <button type="submit">Save</button>
        </form>
      </section>

      <section className="card">
        <h2>Clan Members ({members.length})</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Nickname</th>
                <th>Discord</th>
                <th>Game ID</th>
                <th>Rank</th>
                <th>Joined</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member.id}>
                  <td>{member.nickname}</td>
                  <td>{member.discord_tag ?? '-'}</td>
                  <td>{member.game_uid ?? '-'}</td>
                  <td>
                    <form action={setMemberRank}>
                      <input type="hidden" name="id" value={member.id} />
                      <select name="rank" defaultValue={member.rank}>
                        {RANKS.map((rank) => (
                          <option key={rank} value={rank}>
                            {rank}
                          </option>
                        ))}
                      </select>
                      <button type="submit">Save rank</button>
                    </form>
                  </td>
                  <td>{member.joined_at}</td>
                  <td>{member.active ? 'active' : 'inactive'}</td>
                  <td>
                    <form action={toggleMemberStatus}>
                      <input type="hidden" name="id" value={member.id} />
                      <input type="hidden" name="active" value={String(member.active)} />
                      <button type="submit">{member.active ? 'Archive' : 'Restore'}</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}