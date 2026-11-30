import type { SkillCategory } from './types';

/**
 * Editable Toolkit data.
 * Rename or add categories/items here without touching components.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'data-analytics',
    code: 'SYS.BI',
    title: 'Data & Analytics',
    summary: 'Mengolah data, membuat dashboard, dan menyampaikan insight dengan cara yang mudah dipahami.',
    items: [
      {
        name: 'Power BI',
        detail: 'Dashboard interaktif, DAX dasar, pemodelan data, Power Query',
        tooltip: 'Dipakai untuk dashboard penjualan ritel dan analisis persaingan coffee shop.',
        iconKey: 'powerbi',
      },
      {
        name: 'Looker Studio (Google Data Studio)',
        detail: 'Dashboard, grafik, dan visualisasi data',
        tooltip: 'Dipakai untuk dashboard kesehatan mental remaja dan promosi produk.',
        iconKey: 'lookerstudio',
      },
      {
        name: 'Excel',
        detail: 'VLOOKUP, COUNTIFS, SUMIFS, INDEX-MATCH, dashboard',
        tooltip: 'Dipakai untuk membersihkan data dan latihan analisis harga sembako serta transaksi simulasi.',
        iconKey: 'excel',
      },
      {
        name: 'Python',
        detail: 'Pandas, Streamlit, Google Colab',
        tooltip: 'Dipakai untuk analisis data, dashboard Streamlit, dan SmartTrade Analyzer.',
        iconKey: 'python',
      },
      {
        name: 'SQL',
        detail: 'Query dasar untuk mengambil dan mengolah data',
        tooltip: 'Dipelajari lewat kursus dan diterapkan pada proyek berbasis database.',
        iconKey: 'sql',
      },
    ],
  },
  {
    id: 'database',
    code: 'SYS.DB',
    title: 'Database',
    summary: 'Menyimpan dan mengelola data untuk aplikasi web dan laporan.',
    items: [
      {
        name: 'MySQL',
        detail: 'Rancangan tabel, relasi, dan pengelolaan data aplikasi',
        tooltip: 'Database yang dipakai pada website kasir bengkel dan SmartTrade Analyzer.',
        iconKey: 'mysql',
      },
    ],
  },
  {
    id: 'web-development',
    code: 'SYS.WEB',
    title: 'Web Development',
    summary: 'Membuat aplikasi web yang membantu kegiatan operasional sehari-hari.',
    items: [
      {
        name: 'Laravel',
        detail: 'Aplikasi kasir, stok, laporan, dan dashboard',
        tooltip: 'Dipakai untuk website kasir di dua bengkel dan SmartTrade Analyzer.',
        iconKey: 'laravel',
      },
      {
        name: 'PHP',
        detail: 'PHP Native dan dasar untuk Laravel',
        tooltip: 'Dipakai sejak membuat website kasir bengkel versi pertama.',
        iconKey: 'php',
      },
      {
        name: 'JavaScript',
        detail: 'Interaksi halaman web dan dasar back-end',
        tooltip: 'Dipelajari lewat kursus dan dipakai untuk membuat halaman web lebih interaktif.',
        iconKey: 'javascript',
      },
      {
        name: 'HTML/CSS',
        detail: 'Struktur halaman dan tampilan responsif',
        tooltip: 'Dasar untuk menyusun tampilan website.',
        iconKey: 'htmlcss',
      },
      {
        name: 'Tailwind CSS',
        detail: 'Styling tampilan web dengan utility class',
        tooltip: 'Dipakai untuk merapikan tampilan aplikasi web.',
        iconKey: 'tailwindcss',
      },
    ],
  },
  {
    id: 'tools',
    code: 'SYS.OPS',
    title: 'Tools',
    summary: 'Alat bantu untuk menulis kode, menyimpan versi proyek, dan bekerja dengan bantuan AI.',
    items: [
      {
        name: 'Git & GitHub',
        detail: 'Menyimpan kode dan membagikan proyek',
        tooltip: 'Dipakai untuk menyimpan dan menampilkan repository proyek.',
        iconKey: 'git',
      },
      {
        name: 'VS Code',
        detail: 'Editor utama untuk menulis kode',
        tooltip: 'Dipakai untuk mengerjakan proyek sehari-hari.',
        iconKey: 'vscode',
      },
      {
        name: 'Antigravity',
        detail: 'Editor dengan bantuan AI untuk membuat proyek',
        tooltip: 'Alat bantu AI saat menulis, memahami, dan memperbaiki kode.',
        iconKey: 'antigravity',
      },
    ],
  },
];