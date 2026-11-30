# Sardianto Sihotang — Personal Portfolio & Data Analytics Showcase

A high-performance personal portfolio for **Sardianto Sihotang** (Data Analyst & Full-Stack Web Developer based in Jakarta, Indonesia). Originally scaffolded via Google AI Studio and re-engineered for production with React 19, TypeScript, Tailwind CSS v4, Three.js (`@react-three/fiber`), Framer Motion (`motion/react`), and optional Supabase guestbook persistence.

---

## ⚡ Tech Stack

- **Framework**: React 19 + Vite 6
- **Language**: TypeScript 5.7 (strict typing)
- **Styling**: Tailwind CSS v4 (native `@theme` variables, dual cyberpunk dark & daylight light themes)
- **3D & Motion**: Three.js, `@react-three/fiber`, `@react-three/drei`, `motion/react` (Framer Motion)
- **Testing**: Vitest
- **Database & Auth**: Supabase PostgreSQL with Anonymous Auth, Row Level Security (RLS), and Realtime subscriptions
- **Icons**: Lucide React + Simple Icons (SVGs)

---

## 🚀 Quick Start (Local Development)

### 1. Prerequisites
Ensure [Node.js](https://nodejs.org/) (v20+ or v22 LTS) and `npm` are installed.

### 2. Installation
```bash
npm install
```

### 3. Running Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Running Unit Tests
```bash
npm run test
```

### 5. Production Build & Preview
```bash
npm run build
npm run preview
```
Open [http://localhost:4173](http://localhost:4173) to preview the optimized production build.

---

## 📁 Project Structure

```
├── docs/
│   └── SUPABASE_SETUP.md         # Complete 10-step Supabase database & moderation guide
├── public/
│   ├── CV_Sardianto_Sihotang.pdf                    # Downloadable resume PDF
│   ├── favicon.svg               # Browser favicon
│   ├── og-image.png              # 1200x630 Open Graph & Twitter social card
│   ├── robots.txt                # Search engine crawler instructions
│   └── sitemap.xml               # URL index with tab anchors
├── src/
│   ├── assets/images/            # High-efficiency WebP images (photo & project thumbs)
│   ├── components/               # React components (Sections, Modals, 3D Canvas, UI)
│   ├── data/                     # Typed data files for all portfolio content
│   │   ├── certificates.ts       # Certification credentials & verification links
│   │   ├── experience.ts         # Career & education timeline (toggleable)
│   │   ├── profile.ts            # Bio, name, roles, photo, and ID card details
│   │   ├── projects.ts           # Case studies, tech tags, metrics, and links
│   │   ├── skills.ts             # Categorized toolkit items with SVG icons
│   │   └── socials.ts            # LinkedIn, GitHub, email links
│   ├── utils/                    # Routing, validation, Supabase client, and helper logic
│   ├── App.tsx                   # Main application shell & tab router
│   ├── index.css                 # Design tokens, chamfer borders, and animations
│   └── main.tsx                  # Application entry point
├── supabase/
│   └── schema.sql                # Complete idempotent SQL migration for comments & RLS
├── netlify.toml                  # Netlify deployment configuration
├── vercel.json                   # Vercel deployment configuration
└── vite.config.ts                # Vite config with manual chunking & placeholder warnings
```

---

## 📝 Manual Edit Checklist Before Going Live

All content is decoupled from components in `/src/data/`. Before public deployment, update the following files with your genuine information.

### Exact Files & Field Names to Update:

| Target File | Exact Field Names (TypeScript Interface) | Purpose & Requirements |
| :--- | :--- | :--- |
| `src/assets/images/foto_profil.png` | Physical image file (or imported asset) | Replace with real portrait photo (square or 4:5 aspect ratio, WebP format, at least 800px). Update import in `profile.ts` if filename changes. |
| `public/CV_Sardianto_Sihotang.pdf` | Physical PDF file | Replace placeholder with real resume PDF (file size > 5 KB to clear the build guard). |
| `src/data/profile.ts` | `monogram`, `name`, `role`, `tagline`, `typingPhrases`, `locationLabel`, `locationMapUrl`, `coordinates`, `email`, `cvUrl`, `portraitImage`, `portraitAlt`, `bio`, `availabilityStatus`, `idCard` (`idNumber`, `statusText`, `indicatorLabel`, `department`), `formspreeEndpoint`, `facts` (`label`, `value`, `href`) | Personal bio, typewriter headlines, contact email, and interactive digital ID card metadata. |
| `src/data/projects.ts` | Per item: `id`, `title`, `shortDescription`, `fullDescription`, `tags`, `year`, `image`, `imageAlt`, `featured`, `isPlaceholder` (set `false`), `links` (`repo`, `live`, `other`, `otherLabel`) | Genuine project case studies. Setting `isPlaceholder: false` removes the SAMPLE card/modal badge. |
| `src/data/certificates.ts` | Per item: `id`, `title`, `issuer`, `issueDate`, `credentialId`, `credentialUrl`, `image`, `imageAlt`, `shortDescription`, `fullDescription`, `isPlaceholder` (set `false`) | Genuine credential catalog. Setting `isPlaceholder: false` clears the SAMPLE badge. |
| `src/data/skills.ts` | Per category: `id`, `code`, `title`, `summary`. Per item: `name`, `detail`, `tooltip`, `iconKey`, `tier` (`'CORE' \| 'PROD' \| 'ACTIVE'`) | Categorized toolkit items and technical competencies. |
| `src/data/socials.ts` | Per item: `id` (`'github' \| 'linkedin' \| 'email' \| 'location'`), `label`, `handle`, `href`, `external` | Social links, email mailto target, and maps link. |
| `.env.local` / Host Env | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_SITE_URL`, `VITE_TURNSTILE_SITE_KEY`, `ALLOW_PLACEHOLDERS` | Supabase backend connection keys and custom production domain. |

---

## 🛡️ Production Build Guards & Domain Configuration

### 1. Placeholder Content Guard
`vite.config.ts` includes an automated build guard:
- **Local Development & Preview Builds:** Prints a clear warning banner listing remaining placeholders without halting the build.
- **Production CI (`VERCEL_ENV=production` or `CONTEXT=production`):** `npm run build` **fails** if any item retains `isPlaceholder: true`, default portrait, or default `<5KB` CV.
- **Bypass Flag:** If you intentionally want to test a production build with placeholder samples, set environment variable `ALLOW_PLACEHOLDERS=true` in your host dashboard.

### 2. Custom Domain & Social Sharing (Open Graph)
The default domain `https://sardianto-portfolio.vercel.app` is provided only as a fallback:
- When building without `VITE_SITE_URL`, a loud warning is emitted during build.
- **First Deploy Workflow:**
  1. Complete your first deployment to Vercel or Netlify.
  2. Copy your assigned live production URL (e.g. `https://sardianto-portfolio.vercel.app` or your custom domain `https://sardiantosihotang.com`).
  3. Set `VITE_SITE_URL=https://your-real-domain.com` in your project environment variables.
  4. Trigger a redeploy. Vite will automatically inject the canonical URL, `og:url`, `og:image`, `robots.txt`, and `sitemap.xml` with your exact domain.
- To customize the social card, overwrite `public/og-image.png` (1200×630px).

---

## 🔒 Guestbook & Supabase Setup

The Visitor Guestbook on the **Contact** tab runs in **Demo Mode** by default (storing comments in local browser `localStorage`).

To enable live multi-user comments backed by Supabase with Row Level Security:
1. Follow the comprehensive 10-step guide in [`docs/SUPABASE_SETUP.md`](./docs/SUPABASE_SETUP.md).
2. Run `supabase/schema.sql` in the Supabase SQL Editor.
3. Enable **Anonymous Sign-Ins** in Authentication -> Providers.
4. Disable public email sign-ups so only your admin user can authenticate with password.
5. Create your admin user, insert its UID into `public.admins`, and set `.env` with your project keys:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
   ```

### Comment Moderation
- Click the discreet **Lock icon** in the site footer.
- In **Demo Mode**, click **"Enable Demo Admin Mode"** to test Hide, Unhide, and Delete actions.
- In **Live Mode**, sign in with your Supabase owner credentials to access live moderation.

---

## 🌐 Deployment

### Deploying to Vercel (Recommended)
1. Push your repository to GitHub (see below).
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Framework preset will automatically detect **Vite**.
5. Add Environment Variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_SITE_URL` (e.g. `https://sardianto.vercel.app`)
6. Click **Deploy**.
   *(The included `vercel.json` automatically handles SPA routing and asset caching.)*

### Deploying to Netlify
1. Go to [netlify.com](https://netlify.com) and click **"Add new site" -> "Import an existing project"**.
2. Select your GitHub repository.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add environment variables in **Site settings -> Environment variables**.
   *(The included `netlify.toml` handles build commands and SPA redirects.)*

### Deploying to GitHub Pages
If deploying under a subpath like `https://username.github.io/portfolio/`:
1. Open `vite.config.ts`.
2. Update `base`:
   ```ts
   base: '/portfolio/',
   ```
3. In `package.json`, add `"deploy": "gh-pages -d dist"`.

---

## 🐙 Push to a New GitHub Repository

### Step 1: Initialize Git and Commit
Open PowerShell or Terminal in the project root:
```bash
git init
git add .
git commit -m "feat: complete portfolio audit, optimization, SEO, and deployment configs"
```

### Step 2: Create a New GitHub Repository
1. Open [github.com/new](https://github.com/new).
2. Repository name: `sardianto-portfolio` (or your preferred name).
3. Set visibility to **Public** (or **Private**).
4. **Do NOT** check "Add a README file", ".gitignore", or "license" (the project already has them).
5. Click **Create repository**.

### Step 3: Link and Push
Run the commands shown on your GitHub page:
```bash
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/sardianto-portfolio.git
git push -u origin main
```

---

## 🛡️ License

MIT License. Feel free to use this template for your own developer or analyst portfolio.
