# Moving Our Little Universe off Enter

Everything in this folder is what changes when the app stops depending on Enter
Cloud and runs on your own Supabase project and your own host.

You need: the exported project code, a Supabase account, and a Vercel or Netlify
account. Nothing here contains your secrets.

## 1. Get the code out

With your plan active, use **Download Code** in the project menu (or connect
GitHub in project settings and push). Keep the whole project, including
`src/integrations/supabase/`.

## 2. Create your Supabase project

1. New project at supabase.com, choose a region near you and save the database password.
2. Open **SQL Editor** and run `schema.sql` from this folder in one go.
   It creates the tables, the two invite functions, row-level security, the
   realtime subscription and the private `keepsakes` bucket (photos and audio).
3. **Authentication → Providers → Email**: enable it. Turn **Confirm email**
   off if you want instant sign-up, or leave it on and set the Site URL to your
   future domain.
4. **Authentication → URL configuration**: set Site URL and the redirect URL to
   your deployed address (for example `https://our-universe.vercel.app`).

## 3. Deploy the one portable backend function

The YouTube lookup function has no Enter dependencies. With the Supabase CLI:

```bash
supabase login
supabase link --project-ref <your-project-ref>
supabase functions deploy youtube-lookup-76b8d4cea638
supabase functions deploy weather-lookup-76b8d4cea638
```

Neither needs secrets. Keep the names — the app calls them by these exact names.
Add this to `supabase/config.toml` so JWT stays required:

```toml
[functions.youtube-lookup-76b8d4cea638]
verify_jwt = true

[functions.weather-lookup-76b8d4cea638]
verify_jwt = true
```

## 4. Point the app at your project

1. Replace `src/integrations/supabase/client.ts` with `client.ts` from this folder.
2. Copy `.env.example` to `.env` and fill in your project URL and anon key
   (Project Settings → API). Only the anon/publishable key belongs in a frontend.
3. Replace `vite.config.ts` with the standalone one here, and remove
   `vite-plugin-enter-dev` from `package.json`.

## 5. Remove the Enter-only pieces

- `src/main.tsx`: delete the `bootstrapGeneratedSiteAnalytics()` import and call.
- Delete `src/analytics.ts` and the `@enter-pro/analytics-sdk` dependency.
- Delete the `.enter/` folder and the old `supabase/migrations/` traces.
- **Google Calendar**: the sync uses an Enter Connector that does not exist on a
  plain Supabase project. Either remove the Google Calendar card from
  `src/pages/Planner.tsx` together with `src/lib/google.ts` and
  `supabase/functions/google-calendar-sync-76b8d4cea638`, or rebuild that
  integration with your own Google OAuth app later.
- The background music, prayer board, keepsakes, memories, reading, planner,
  money and settings all work unchanged.

## 6. Build and host

```bash
pnpm install
pnpm build
```

- **Vercel**: import the repo, framework Vite, add the two `VITE_` variables,
  and the included `vercel.json` handles client-side routes.
- **Netlify**: build `pnpm build`, publish `dist`, and add a `_redirects` file
  containing `/* /index.html 200`.

## 7. Bring your data across

1. In the old project's SQL editor, export the shared document and keep the result:
   ```sql
   select jsonb_pretty(data)
   from public.universe_spaces
   where join_code = '<your code>';
   ```
2. On the new project, sign up both of you, let the first person create a
   universe, then paste that JSON back:
   ```sql
   update public.universe_spaces
   set data = $data$ PASTE_THE_JSON_HERE $data$::jsonb
   where join_code = '<the new code>';
   ```
3. Re-upload the photos and music clips through the app (they are private files,
   so signed-in upload is the simplest reliable path).
4. Old accounts are not portable — sign up again on the new project. Everything
   you wrote lives in the JSON document above.

## 8. After the move

- Update the Site URL in Supabase so sign-in and confirmations point at your domain.
- Test: sign in, join with the invite code, add a prayer card, upload a keepsake,
  save a music note, play the background song.
- Google Calendar sync will be absent unless you rebuild it with your own OAuth
  credentials.

Keep your service-role key out of the frontend and out of this repository.
