# Clan Manager (Vercel + Supabase)

Веб-приложение для игрового клана: хранение участников, рангов и базовой активности.

## Что уже реализовано

- База данных Supabase (`clan_members`, `clan_events`, `clan_attendance`)
- Страница списка участников
- Добавление нового участника
- Изменение ранга участника
- Архивирование/восстановление участника
- Готовность к деплою в Vercel

## 1) Настройка Supabase

1. Создайте новый проект в [Supabase](https://supabase.com).
2. Откройте SQL Editor.
3. Выполните SQL из файла:
   - `supabase/schema.sql`
4. В `Project Settings -> API` скопируйте:
   - `Project URL`
   - `anon public key`
   - `service_role key`

## 2) Локальный запуск

1. Установите зависимости:

```bash
npm install
```

2. Создайте `.env.local` на основе `.env.example`:

```bash
cp .env.example .env.local
```

3. Заполните переменные окружения в `.env.local`.
4. Запустите приложение:

```bash
npm run dev
```

## 3) Деплой в Vercel

1. Загрузите проект в Git-репозиторий.
2. Импортируйте репозиторий в [Vercel](https://vercel.com).
3. В настройках проекта Vercel добавьте env-переменные:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
4. Выполните Deploy.

## Безопасность (важно)

Сейчас политики RLS в `supabase/schema.sql` открыты (`using (true)`) для упрощенного старта админ-панели.
Для production лучше добавить авторизацию и ограничить доступ по `auth.uid()`/ролям.

## Стек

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