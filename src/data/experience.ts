import type { ExperienceConfig } from './types';

/**
 * Toggle `enabled: false` to hide the Experience & Education timeline section
 * without modifying any React components.
 */
export const experienceConfig: ExperienceConfig = {
  enabled: true,
  entries: [
    {
      id: 'exp-1',
      period: '2025 — SEKARANG',
      type: 'WORK',
      title: 'Proyek Website Kasir Bengkel',
      organization: 'Bengkel Motor Three Boys & Anak Panggoaran',
      location: 'Indonesia',
      summary:
        'Membuat website kasir untuk membantu transaksi, stok, dan operasional bengkel. Berawal dari PHP Native untuk penulisan ilmiah, lalu diperbarui dengan Laravel. Versi Laravel masih dipakai di dua bengkel.',
      stack: ['Laravel', 'PHP', 'MySQL'],
    },
    {
      id: 'exp-2',
      period: '2025 — 2026',
      type: 'WORK',
      title: 'Proyek Mandiri & Latihan Analisis Data',
      organization: 'Portofolio Pribadi',
      location: 'Indonesia',
      summary:
        'Membuat dashboard dan analisis data penjualan ritel, persaingan coffee shop, serta properti dan KPR sebagai sarana belajar.',
      stack: ['Power BI', 'Excel', 'Python', 'Looker Studio'],
    },
    {
      id: 'edu-1',
      period: '2022 — 2026',
      type: 'EDUCATION',
      title: 'S1 Sistem Informasi',
      organization: 'Universitas Gunadarma',
      location: 'Indonesia',
      summary:
        'Lulus dengan IPK 3,84. Mempelajari sistem informasi, basis data, analisis data, dan pengembangan web.',
      stack: ['Basis Data', 'Analisis Data', 'Pengembangan Web'],
    },
  ],
};