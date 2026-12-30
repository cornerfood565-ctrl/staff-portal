# Staff Portal

A Discord-integrated staff management portal built with Next.js, Supabase and Discord.js.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS v4
- Supabase Auth, Postgres and Storage
- Discord.js bot (run separately from Vercel)

## Local setup
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add your Supabase project URL and anon key.
4. Run the SQL in `supabase/schema.sql` in the Supabase SQL Editor.
5. Run `npm run dev` and open http://localhost:3000.

## Deployment
Import this repository into Vercel. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in the project environment variables.

The Discord bot is a separate persistent process. Deploy the `bot/` folder to an always-on Node host and configure its environment variables.

## Security notes
- Never commit real secrets or bot tokens.
- Staff access must be provisioned server-side after validating Discord role membership.
- Use one-time, expiring account setup links; never DM reusable passwords.
- Review and tighten Row Level Security policies before production use.

## Current status
The repository contains the portal UI and initial database/bot scaffolding. Discord OAuth provisioning, admin workflows, task CRUD, server-side role sync and production RLS policies still need to be configured and tested.
