import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function placeholderWarningPlugin(): Plugin {
  return {
    name: 'placeholder-warning',
    buildStart() {
      try {
        const projectsSrc = fs.readFileSync(path.resolve(__dirname, 'src/data/projects.ts'), 'utf8');
        const certsSrc = fs.readFileSync(path.resolve(__dirname, 'src/data/certificates.ts'), 'utf8');
        const profileSrc = fs.readFileSync(path.resolve(__dirname, 'src/data/profile.ts'), 'utf8');
        const cvPath = path.resolve(__dirname, 'public/CV_Sardianto_Sihotang.pdf');

        const warnings: string[] = [];

        if (projectsSrc.includes('isPlaceholder: true')) {
          warnings.push('• projects.ts still contains entries marked with isPlaceholder: true');
        }
        if (certsSrc.includes('isPlaceholder: true')) {
          warnings.push('• certificates.ts still contains credentials marked with isPlaceholder: true');
        }
        if (profileSrc.includes('foto_profil.png')) {
          warnings.push('• profile.ts is still using the AI Studio generated placeholder portrait');
        }
        if (fs.existsSync(cvPath)) {
          const stats = fs.statSync(cvPath);
          if (stats.size < 5000) {
            warnings.push('• public/CV_Sardianto_Sihotang.pdf appears to be the default placeholder PDF (< 5KB)');
          }
        } else {
          warnings.push('• public/CV_Sardianto_Sihotang.pdf is missing');
        }

        if (warnings.length > 0) {
          console.warn('\n\x1b[33m%s\x1b[0m', '════════════════════════════════════════════════════════════════════════════════');
          console.warn('\x1b[33m\x1b[1m%s\x1b[0m', ' [DEPLOYMENT WARNING] PLACEHOLDER CONTENT DETECTED IN BUILD:');
          warnings.forEach((w) => console.warn('\x1b[33m%s\x1b[0m', `   ${w}`));
          console.warn('\x1b[33m%s\x1b[0m', ' Replace with your genuine projects, certificates, photo, and CV before going live.');
          console.warn('\x1b[33m%s\x1b[0m\n', '════════════════════════════════════════════════════════════════════════════════');

          const isProductionCi =
            process.env.VERCEL_ENV === 'production' || process.env.CONTEXT === 'production';
          const allowPlaceholders = process.env.ALLOW_PLACEHOLDERS === 'true';

          if (isProductionCi && !allowPlaceholders) {
            throw new Error(
              '[PRODUCTION BUILD BLOCKED] Placeholder content was detected in projects.ts, certificates.ts, profile.ts, or cv.pdf. Replace with genuine content before production deploy, or set ALLOW_PLACEHOLDERS=true to bypass.'
            );
          }
        }
      } catch (err: any) {
        if (err.message && err.message.includes('[PRODUCTION BUILD BLOCKED]')) {
          throw err;
        }
        // Non-blocking for local file access issues
      }
    },
  };
}

const DEFAULT_SITE_URL = 'https://sardianto-portfolio.vercel.app';

function siteMetadataPlugin(): Plugin {
  return {
    name: 'site-metadata',
    buildStart() {
      const isProduction =
        process.env.NODE_ENV === 'production' ||
        process.env.VERCEL_ENV === 'production' ||
        process.env.CONTEXT === 'production';
      if (isProduction && !process.env.VITE_SITE_URL) {
        console.warn('\n\x1b[33m%s\x1b[0m', '════════════════════════════════════════════════════════════════════════════════');
        console.warn('\x1b[33m\x1b[1m%s\x1b[0m', ' [DOMAIN WARNING] VITE_SITE_URL is not set for production build.');
        console.warn('\x1b[33m%s\x1b[0m', ` Falling back to default: ${DEFAULT_SITE_URL}`);
        console.warn('\x1b[33m%s\x1b[0m', ' After initial deploy, copy your real domain into VITE_SITE_URL and redeploy.');
        console.warn('\x1b[33m%s\x1b[0m\n', '════════════════════════════════════════════════════════════════════════════════');
      }
    },
    transformIndexHtml(html) {
      const siteUrl = (process.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, '');
      return html.replaceAll('__SITE_URL__', siteUrl);
    },
    closeBundle() {
      const siteUrl = (process.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, '');
      const distRobots = path.resolve(__dirname, 'dist/robots.txt');
      const distSitemap = path.resolve(__dirname, 'dist/sitemap.xml');
      if (fs.existsSync(distRobots)) {
        const content = fs.readFileSync(distRobots, 'utf8');
        fs.writeFileSync(distRobots, content.replaceAll('https://sardianto-portfolio.vercel.app', siteUrl));
      }
      if (fs.existsSync(distSitemap)) {
        const content = fs.readFileSync(distSitemap, 'utf8');
        fs.writeFileSync(distSitemap, content.replaceAll('https://sardianto-portfolio.vercel.app', siteUrl));
      }
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    placeholderWarningPlugin(),
    siteMetadataPlugin(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three') || id.includes('node_modules/@react-three')) {
            return 'three-vendor';
          }
          if (id.includes('node_modules/motion')) {
            return 'motion-vendor';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'lucide-vendor';
          }
        },
      },
    },
  },
});
