import type { ProfileData } from './types';
import portraitImg from '../assets/images/sardianto-sihotang.png';

/**
 * Owner profile configuration.
 * Edit fields here to update bio, typing phrases, Digital ID card metadata, and contact endpoints.
 *
 * HOW TO REPLACE YOUR PORTRAIT PHOTO:
 * 1. Place your photo in `src/assets/images/portrait.webp` (recommended: square or 4:5 aspect ratio, at least 800px width in WebP format).
 * 2. Update the `import portraitImg from '../assets/images/...'` line above.
 *
 * HOW TO REPLACE YOUR CV / RESUME:
 * 1. Overwrite `public/cv.pdf` with your real resume PDF document.
 * 2. The Download CV button in the header and mobile menu will automatically download it.
 */
export const profile: ProfileData = {
  monogram: 'SARDIANTO SIHOTANG',
  name: 'Sardianto Sihotang',
  role: 'Data Analyst & Full-Stack Web Developer',
  tagline: 'Power BI · Looker Studio · MySQL · Laravel',
  typingPhrases: [
    'Power BI dashboards',
    'Looker Studio reports',
    'MySQL queries',
    'Laravel web apps',
  ],
  locationLabel: 'Jakarta, Indonesia',
  locationMapUrl: 'https://maps.app.goo.gl/Y6Fw3dasbHve2Zur8',
  email: 'sardiantosihotang2@gmail.com',
  cvUrl: '/CV_Sardianto_Sihotang.pdf',
  portraitImage: portraitImg,
  portraitAlt: 'Foto profil Sardianto Sihotang',
  bio: 'Lulusan S1 Sistem Informasi Universitas Gunadarma dengan IPK 3,84 dan sertifikasi BNSP Data Analyst. Memiliki pengalaman proyek dalam data cleaning, exploratory data analysis (EDA), serta pembuatan dashboard menggunakan Power BI, Looker Studio, Excel, dan Python. Mengembangkan website kasir berbasis Laravel dan MySQL yang digunakan di dua bengkel motor. Menerapkan market basket analysis menggunakan algoritma Apriori dan FP-Growth pada data transaksi bengkel untuk mengidentifikasi pola pembelian.',
  idCard: {
    idNumber: '#0000-SS-9517',
    statusText: 'Fresh Graduate · Terbuka untuk Peluang',
    department: 'System Analyst & Web Engineering',
    indicatorLabel: ''
  },
  // Optional: paste your Formspree URL (e.g. "https://formspree.io/f/xxxxxxx").
  // When empty, the contact form validates inputs and provides a ready-to-send mailto handoff.
  formspreeEndpoint: '',
  facts: [
    {
      label: 'Lokasi',
      value: 'Jakarta, ID',
      href: 'https://maps.app.goo.gl/Y6Fw3dasbHve2Zur8',
    },
    {
      label: 'Fokus Utama',
      value: 'Analisis Data & Pengembangan Web',
    },
    {
      label: 'Keahlian',
      value: 'Power BI · Looker Studio · Python · MySQL · Laravel',
    },
  ],
  coordinates: ''
};