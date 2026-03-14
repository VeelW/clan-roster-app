import { createMember, setMemberRank, toggleMemberStatus } from '@/app/actions';
import { supabaseAdmin } from '@/lib/supabase';
import { ClanMember, ClanRank } from '@/types/clan';

const RANKS: ClanRank[] = ['leader', 'officer', 'veteran', 'member', 'recruit'];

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

export default async function HomePage() {
  const members = await getMembers();

  return (
    <main className="container">
      <header>
        <h1>Учет участников игрового клана</h1>
        <p>Vercel + Supabase панель для набора, ролей и активности.</p>
      </header>

      <section className="card">
        <h2>Добавить участника</h2>
        <form action={createMember} className="grid-form">
          <input name="nickname" placeholder="Никнейм" required />
          <input name="discord_tag" placeholder="Discord (например user#1234)" />
          <input name="game_uid" placeholder="Игровой ID" />
          <select name="rank" defaultValue="member">
            {RANKS.map((rank) => (
              <option key={rank} value={rank}>
                {rank}
              </option>
            ))}
          </select>
          <input name="timezone" placeholder="Часовой пояс (например Europe/Moscow)" />
          <textarea name="notes" placeholder="Заметки" rows={3} />
          <button type="submit">Сохранить</button>
        </form>
      </section>

      <section className="card">
        <h2>Состав клана ({members.length})</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Ник</th>
                <th>Discord</th>
                <th>Игровой ID</th>
                <th>Ранг</th>
                <th>Дата вступления</th>
                <th>Статус</th>
                <th>Действия</th>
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
                      <button type="submit">Сохранить ранг</button>
                    </form>
                  </td>
                  <td>{member.joined_at}</td>
                  <td>{member.active ? 'active' : 'inactive'}</td>
                  <td>
                    <form action={toggleMemberStatus}>
                      <input type="hidden" name="id" value={member.id} />
                      <input type="hidden" name="active" value={String(member.active)} />
                      <button type="submit">{member.active ? 'Архивировать' : 'Восстановить'}</button>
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