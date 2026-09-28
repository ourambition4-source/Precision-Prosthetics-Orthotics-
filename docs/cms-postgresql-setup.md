# PRECIZON CMS PostgreSQL setup

The CMS is currently seeded from browser storage. PostgreSQL is prepared through
the Supabase migration at `supabase/migrations/001_cms_schema.sql`.

## Connect it

1. Create a Supabase project (the database is PostgreSQL).
2. Open **SQL Editor**, paste the migration file, and run it.
3. Add these variables to the deployment that serves the API:

```text
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVER_ONLY_SERVICE_ROLE_KEY
```

`SUPABASE_SERVICE_ROLE_KEY` must only be configured as a server-side secret. It
must not use a `VITE_` prefix and must never be committed to GitHub.

The public site can read published records with the anon key. CMS writes must be
authenticated as a Supabase user whose metadata role is `admin` or `editor`.
Until those variables are configured, the current local-storage fallback remains
active so the admin UI does not lose existing browser content.

