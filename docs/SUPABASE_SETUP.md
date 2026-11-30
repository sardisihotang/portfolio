# Supabase Guestbook & Moderation Setup Guide

The **Contact** tab features a public Visitor Guestbook powered by Supabase PostgreSQL, Anonymous Sign-Ins, Realtime subscriptions, and strict Row Level Security (RLS).

When `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are not configured in your `.env`, the portfolio automatically runs in **Demo Mode** (persisting comments locally in the browser's `localStorage` and providing an Admin mode toggle for demonstration).

Follow this step-by-step checklist to connect your live Supabase database.

---

## 1. Create Project
1. Log in to [supabase.com](https://supabase.com) and click **New project**.
2. Select your organization, choose a project name (e.g. `sardianto-portfolio`), and set a secure database password.
3. Select the region closest to your visitors (e.g., `Singapore (ap-southeast-1)` for Indonesia/Southeast Asia).
4. Wait for database provisioning to finish.

---

## 2. Copy URL + Anon Key
1. In your Supabase Dashboard, navigate to **Project Settings -> API** (or the **Connect** dialog).
2. Under **Project API keys**, locate:
   - **Project URL** (e.g. `https://xyzcompany.supabase.co`)
   - **`anon` `public` key** (starts with `eyJ...`)
3. Copy both values.
   > **Security Warning:** NEVER copy or use the `service_role` secret key in your client code or `.env` files. Only use the public `anon` key.

---

## 3. Run `schema.sql`
1. In the left navigation, click **SQL Editor**.
2. Click **New query**.
3. Copy and paste the entire contents of `supabase/schema.sql` from this repository.
4. Click **Run** (or press `Ctrl+Enter`).
5. Verify that all statements succeed:
   - `public.admins` table created with RLS enabled and direct public access revoked.
   - `public.is_admin()` function created as `SECURITY DEFINER` with fixed `search_path = public`.
   - `public.comments` table created with length constraints, `user_id default auth.uid()`, and `created_at desc` index.
   - RLS policies installed:
     - `SELECT`: Anyone reads approved comments (`approved = true`); owner admin reads all.
     - `INSERT`: Authenticated users insert rows where `user_id = auth.uid()` and `approved = true`.
     - `DELETE`: Visitors delete only their own rows (`user_id = auth.uid()`); owner admin can delete any row.
     - `UPDATE`: Only owner admin (`is_admin()`) can update `approved` (hide or unhide).
   - `trg_enforce_comment_rate_limit` installed: enforces 30-second cooldown and 10 comments/day per `user_id`.
   - `public.comments` added to `supabase_realtime` publication.

---

## 4. Enable Anonymous Sign-Ins
1. In the Supabase Dashboard, go to **Authentication -> Providers**.
2. Scroll to **Anonymous** and switch it **ON**.
3. Click **Save**.
   *(This allows portfolio visitors to post without registering, while giving each visitor an authentic `auth.uid()` for Row Level Security.)*
4. *(Optional but recommended)*: Under **Authentication -> Attack Protection**, enable **Cloudflare Turnstile** and add your `VITE_TURNSTILE_SITE_KEY` to `.env`.

---

## 5. Disable Public Email Sign-Ups
To prevent arbitrary visitors from registering email accounts on your Supabase instance:
1. Go to **Authentication -> Providers -> Email**.
2. Toggle **Enable Email provider** **ON**.
3. Uncheck / toggle **OFF** **"Allow new users to sign up"** (or "Confirm email" if applicable).
4. Click **Save**.
   *(Now only users manually created by you in the Dashboard can log in via email/password.)*

---

## 6. Create Your Single Admin User
1. Go to **Authentication -> Users**.
2. Click **Add user -> Create user**.
3. Enter your personal admin email and a strong password.
4. Check **Auto Confirm User?** so the email is immediately verified without requiring an email confirmation link.
5. Click **Create user**.
6. Find the newly created user in the list and click the **Copy UID** icon (a 36-character UUID like `a1b2c3d4-e5f6-...`).

---

## 7. Insert the Admin UUID into `admins`
1. Return to **SQL Editor -> New query**.
2. Run the following SQL query, replacing `PASTE_YOUR_COPIED_UUID_HERE` with your actual admin UID:
   ```sql
   insert into public.admins (user_id)
   values ('PASTE_YOUR_COPIED_UUID_HERE')
   on conflict (user_id) do nothing;
   ```
3. Run the query.
4. Verify by running:
   ```sql
   select * from public.admins;
   ```
   You should see your admin user ID listed.

---

## 8. Set Allowed URLs
1. In Supabase Dashboard, navigate to **Authentication -> URL Configuration**.
2. Set **Site URL** to your production domain (e.g. `https://sardianto.dev` or `https://sardianto-portfolio.vercel.app`).
3. Under **Redirect URLs**, add:
   - `http://localhost:3000` (for local development)
   - `http://localhost:4173` (for local preview)
   - `https://your-production-domain.com`
4. Click **Save**.

---

## 9. Add Environment Variables on the Hosting Provider
1. For local development:
   Create a `.env` file in the project root:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
   VITE_SITE_URL=https://your-domain.com
   # Optional:
   VITE_TURNSTILE_SITE_KEY=
   ```
2. For production hosting (Vercel / Netlify / Cloudflare Pages):
   - Go to your project's **Settings -> Environment Variables**.
   - Add `VITE_SUPABASE_URL` with your project URL.
   - Add `VITE_SUPABASE_ANON_KEY` with your anon public key.
   - Add `VITE_SITE_URL` with your production URL.
   - Trigger a redeploy.

---

## 10. Run the Test Checklist
1. **Visitor Commenting**:
   - Open your site in an incognito window.
   - Go to **Contact** -> Visitor Comments.
   - Post a note. It should appear immediately with a `"YOU"` badge.
2. **Visitor Delete**:
   - Click the Trash icon on your comment and confirm deletion. It should disappear.
3. **Visitor Row Level Security Isolation**:
   - Open a second private window (different anonymous session).
   - Post a comment from Window A.
   - In Window B, you should see Window A's comment, but **NO** trash can button.
4. **Rate Limit Test**:
   - Post a comment, then immediately try to post another within 30 seconds.
   - Verify that the warning `"Please wait 30 seconds between comments"` appears.
5. **Owner Admin Moderation**:
   - Click the Lock icon in the footer.
   - Log in with your admin email and password.
   - Verify the `"ADMIN MODE"` badge appears on the Guestbook.
   - Test the Eye icon (Hide/Unhide) and Trash icon on any comment.
   - Click the Lock icon again and sign out.
6. **Project Inactivity Reminder**:
   - Supabase free-tier projects pause after 7 days of inactivity. If visitors ever see a 503 error, log in to Supabase and click **Restore Project**.
