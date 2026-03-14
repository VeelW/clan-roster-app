# Clan Manager (Vercel + Supabase)

Р’РµР±-РїСЂРёР»РѕР¶РµРЅРёРµ РґР»СЏ РёРіСЂРѕРІРѕРіРѕ РєР»Р°РЅР°: С…СЂР°РЅРµРЅРёРµ СѓС‡Р°СЃС‚РЅРёРєРѕРІ, СЂР°РЅРіРѕРІ Рё Р±Р°Р·РѕРІРѕР№ Р°РєС‚РёРІРЅРѕСЃС‚Рё.

## Р§С‚Рѕ СѓР¶Рµ СЂРµР°Р»РёР·РѕРІР°РЅРѕ

- Р‘Р°Р·Р° РґР°РЅРЅС‹С… Supabase (`clan_members`, `clan_events`, `clan_attendance`)
- РЎС‚СЂР°РЅРёС†Р° СЃРїРёСЃРєР° СѓС‡Р°СЃС‚РЅРёРєРѕРІ
- Р”РѕР±Р°РІР»РµРЅРёРµ РЅРѕРІРѕРіРѕ СѓС‡Р°СЃС‚РЅРёРєР°
- РР·РјРµРЅРµРЅРёРµ СЂР°РЅРіР° СѓС‡Р°СЃС‚РЅРёРєР°
- РђСЂС…РёРІРёСЂРѕРІР°РЅРёРµ/РІРѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРµ СѓС‡Р°СЃС‚РЅРёРєР°
- Р“РѕС‚РѕРІРЅРѕСЃС‚СЊ Рє РґРµРїР»РѕСЋ РІ Vercel

## 1) РќР°СЃС‚СЂРѕР№РєР° Supabase

1. РЎРѕР·РґР°Р№С‚Рµ РЅРѕРІС‹Р№ РїСЂРѕРµРєС‚ РІ [Supabase](https://supabase.com).
2. РћС‚РєСЂРѕР№С‚Рµ SQL Editor.
3. Р’С‹РїРѕР»РЅРёС‚Рµ SQL РёР· С„Р°Р№Р»Р°:
   - `supabase/schema.sql`
4. Р’ `Project Settings -> API` СЃРєРѕРїРёСЂСѓР№С‚Рµ:
   - `Project URL`
   - `anon public key`
   - `service_role key`

## 2) Р›РѕРєР°Р»СЊРЅС‹Р№ Р·Р°РїСѓСЃРє

1. РЈСЃС‚Р°РЅРѕРІРёС‚Рµ Р·Р°РІРёСЃРёРјРѕСЃС‚Рё:

```bash
npm install
```

2. РЎРѕР·РґР°Р№С‚Рµ `.env.local` РЅР° РѕСЃРЅРѕРІРµ `.env.example`:

```bash
cp .env.example .env.local
```

3. Р—Р°РїРѕР»РЅРёС‚Рµ РїРµСЂРµРјРµРЅРЅС‹Рµ РѕРєСЂСѓР¶РµРЅРёСЏ РІ `.env.local`.
4. Р—Р°РїСѓСЃС‚РёС‚Рµ РїСЂРёР»РѕР¶РµРЅРёРµ:

```bash
npm run dev
```

## 3) Р”РµРїР»РѕР№ РІ Vercel

1. Р—Р°РіСЂСѓР·РёС‚Рµ РїСЂРѕРµРєС‚ РІ Git-СЂРµРїРѕР·РёС‚РѕСЂРёР№.
2. РРјРїРѕСЂС‚РёСЂСѓР№С‚Рµ СЂРµРїРѕР·РёС‚РѕСЂРёР№ РІ [Vercel](https://vercel.com).
3. Р’ РЅР°СЃС‚СЂРѕР№РєР°С… РїСЂРѕРµРєС‚Р° Vercel РґРѕР±Р°РІСЊС‚Рµ env-РїРµСЂРµРјРµРЅРЅС‹Рµ:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
4. Р’С‹РїРѕР»РЅРёС‚Рµ Deploy.

## Р‘РµР·РѕРїР°СЃРЅРѕСЃС‚СЊ (РІР°Р¶РЅРѕ)

РЎРµР№С‡Р°СЃ РїРѕР»РёС‚РёРєРё RLS РІ `supabase/schema.sql` РѕС‚РєСЂС‹С‚С‹ (`using (true)`) РґР»СЏ СѓРїСЂРѕС‰РµРЅРЅРѕРіРѕ СЃС‚Р°СЂС‚Р° Р°РґРјРёРЅ-РїР°РЅРµР»Рё.
Р”Р»СЏ production Р»СѓС‡С€Рµ РґРѕР±Р°РІРёС‚СЊ Р°РІС‚РѕСЂРёР·Р°С†РёСЋ Рё РѕРіСЂР°РЅРёС‡РёС‚СЊ РґРѕСЃС‚СѓРї РїРѕ `auth.uid()`/СЂРѕР»СЏРј.

## РЎС‚РµРє

- Next.js (App Router)
- TypeScript
- Supabase PostgreSQL
- Vercel

## Email authentication

This project now supports Supabase Auth (email + password).

1. Open Supabase -> Authentication -> Providers -> Email.
2. Enable Email provider.
3. (Optional) Disable "Confirm email" for faster testing.
4. Keep these env vars in local and Vercel:
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   - SUPABASE_SERVICE_ROLE_KEY

After deployment, unauthenticated users will see login/signup forms on the main page.
## CAPTCHA (Cloudflare Turnstile)

1. Create a Turnstile widget in Cloudflare dashboard.
2. Put site key into app env:
   - NEXT_PUBLIC_TURNSTILE_SITE_KEY
3. In Supabase open Authentication -> Bot Detection / CAPTCHA and enable Turnstile.
4. Paste Turnstile secret key in Supabase CAPTCHA settings.
5. Redeploy in Vercel after adding NEXT_PUBLIC_TURNSTILE_SITE_KEY.

Without this setup, login and signup will show "Please complete CAPTCHA challenge.".