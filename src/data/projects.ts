import type { ProjectItem } from './types';
import projectLaravelCore1 from '../assets/images/Website Kasir Bengkel Motor Three Boys.jpg';
import projectLaravelCore2 from '../assets/images/Website Kasir Bengkel Motor Anak Panggoaran.jpg';
import projectPhpNative from '../assets/images/Website Kasir Bengkel Motor Three Boys - PHP Native.jpg';
import projectBiTelemetry1 from '../assets/images/Dashboard Anlysis ElektroMax.png';
import projectBiTelemetry2 from '../assets/images/Dashboard Coffee Chain Wars.png';
import projectStreamlit from '../assets/images/Dashboard Rekomendasi Bundling Bengkel Motor Three Boys.jpg';
import projectDataStudio1 from '../assets/images/Dahsboard Kesehatan Mental Remaja.jpg';
import projectDataStudio2 from '../assets/images/Dashboard Promosi Produk Techmart.jpg';
import projectSmarttradeAnalyzer from '../assets/images/Smarttrade Analyzer-Financial and Data Processing.png';
import projectGoogleColab from '../assets/images/Dashboard analisis properti kpr Indonesia.png';
import projectExcel1 from '../assets/images/Analisis Harga Sembako dan Risiko Inflasi 2026.jpg';
import projectExcel2 from '../assets/images/Analisis AML Rekening Mule Judol 2026.jpg';
/**
 * PROJECT CATALOG TEMPLATE (Copy & Paste to add a new project):
 * -------------------------------------------------------------
 * {
 *   id: 'my-project-slug',
 *   title: 'Project Title Here',
 *   shortDescription: '1-2 sentence overview for the card display.',
 *   fullDescription: 'Comprehensive case study breakdown for the Read More detail modal.',
 *   tags: ['Power BI', 'MySQL', 'Laravel'], // Filter tags
 *   year: '2026',
 *   image: myProjectImageImport, // Or '/images/projects/your-image.webp'
 *   imageAlt: 'Accessible description of the screenshot or dashboard',
 *   featured: false, // Set true for spotlight top banner
 *   isPlaceholder: false, // Mark false once real content is added!
 *   links: {
 *     repo: 'https://github.com/your-username/repo',
 *     live: 'https://your-live-demo.com',
 *     other: 'https://...',
 *     otherLabel: 'Case Notes',
 *   },
 * }
 */
export const projects: ProjectItem[] = [
  {
    id: 'Website Kasir Bengkel Motor Three Boys',
    title: 'Website Kasir Bengkel Motor Three Boys',
    shortDescription:
      'Website kasir dan manajemen bengkel berbasis Laravel, pembaruan dari versi PHP Native. Sampai sekarang masih dipakai pihak bengkel.',
    fullDescription:
      'Proyek ini saya buat di tahun 2026 di sela waktu senggang, sebagai pembaruan website kasir Bengkel Motor Three Boys yang dulu saya buat dengan PHP Native untuk penulisan ilmiah. Sekarang saya pindahkan ke Laravel dan saya tambahkan fitur baru supaya operasional bengkel lebih mudah. Fiturnya meliputi transaksi kasir, pengelolaan barang dan jasa, pembelian untuk menambah stok, pemantauan stok, pembuatan barcode, dashboard, laporan penjualan dan stok, serta pengelolaan mekanik, komisi, dan perhitungan gaji. Website ini masih berjalan dan dipakai pihak bengkel, dan masih saya kembangkan kalau ada permintaan dari mereka.',
    tags: ['Laravel', 'MySQL'],
    year: '2026',
    image: projectLaravelCore1,
    imageAlt: 'Three Boys Motor workshop cashier and management website',
    featured: true,
    isPlaceholder: false,
    links: {
      repo: 'https://github.com/sardisihotang/threeboys-motor-workshop-laravel',
      live: 'https://pos.bengkelmotorthreeboys.my.id/',
      other: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
      otherLabel: 'Case Notes',
    },
  },
  {
    id: 'Website Kasir Bengkel Motor Anak Panggoaran',
    title: 'Website Kasir Bengkel Motor Anak Panggoaran',
    shortDescription:
      'Website kasir berbasis Laravel untuk membantu transaksi dan pengelolaan stok di Bengkel Motor Anak Panggoaran. Masih dipakai sampai sekarang.',
    fullDescription:
      'Website ini konsepnya mirip dengan website kasir Three Boys versi Laravel, tetapi dipakai oleh bengkel yang berbeda. Tujuannya membantu transaksi kasir, pengelolaan stok, dan pencatatan operasional harian supaya tidak lagi bergantung pada cara manual. Website ini mulai dipakai bengkel tersebut pada tahun 2026, masih berjalan sampai sekarang, dan tetap saya kembangkan kalau ada permintaan dari pihak bengkel.',
    tags: ['Laravel', 'MySQL'],
    year: '2026',
    image: projectLaravelCore2,
    imageAlt: 'Anak Panggoaran Motor workshop cashier website',
    featured: false,
    isPlaceholder: false,
    links: {
      repo: 'https://github.com/sardisihotang/threeboys-motor-workshop-laravel',
      live: 'https://kasir.bengkelmotorpanggoaran.my.id/',
      otherLabel: 'Production',
    },
  },
  {
    id: 'elektroMax-Retail-Sales-Customer-Analytics-Dashboard',
    title: 'ElektroMax – Retail Sales & Customer Analytics Dashboard',
    shortDescription:
      'Dashboard Power BI untuk melihat performa penjualan, produk, toko, dan pelanggan dari bisnis ritel elektronik fiktif. Dibuat sebagai latihan belajar.',
    fullDescription:
      'Proyek belajar untuk memahami persiapan data, pemodelan data, analisis KPI, dan pembuatan laporan interaktif dengan Power BI. Saya mengikuti tutorial YouTube sebagai referensi, tetapi tema dan bentuk dashboardnya saya pilih sendiri. Datanya berupa file Excel berisi 7 tabel periode 2023–2025 (1 tabel fakta dan 6 tabel dimensi). Saya memeriksa data duplikat dan nilai kosong, serta menyeragamkan penulisan status transaksi. Dashboardnya terdiri dari tiga halaman: Executive Overview, Product & Store, dan Customer Analysis. Dari perhitungan awal untuk transaksi berstatus Selesai selama tiga tahun, ada 48.182 transaksi dengan penjualan bersih sekitar Rp247,09 miliar, laba kotor Rp76,31 miliar (margin 30,9%), dan subkategori Televisi menjadi penyumbang penjualan terbesar. Angka ini bersifat deskriptif dan bisa berbeda dengan tampilan dashboard yang memakai filter tertentu.',
    tags: ['Power BI', 'Excel'],
    year: '2026',
    image: projectBiTelemetry1,
    imageAlt: 'ElektroMax retail sales and customer analytics Power BI dashboard',
    featured: false,
    isPlaceholder: false,
    links: {
      repo: 'https://github.com/sardisihotang/elektromax-retail-sales-analysis',
      live: 'https://www.linkedin.com/posts/sardianto-sihotang-a44350293_dataanalytics-powerbi-dataanalyst-activity-7529107594859216896--z7D?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEcQbtQBJa-pntr2OxMGohpLMB4x-PlH1e8',
      otherLabel: 'LinkedIn',
    },
  },
  {
    id: 'indonesia-coffee-chain-wars',
    title: 'Indonesia Coffee Chain Wars – Data Analysis & Power BI Dashboard',
    shortDescription:
      'Analisis persaingan jaringan coffee shop di Indonesia dengan Power BI, mulai dari performa brand, wilayah, sampai perilaku pelanggan.',
    fullDescription:
      'Di proyek ini saya tidak mengikuti tutorial, tetapi memakai AI sebagai pengarah sampai berhasil membuat dashboard yang responsif. Datanya adalah Indonesia Coffee Chain Wars Enriched 2026 (13.000 baris, 26 kolom). Saya mengecek tipe data, nilai kosong, dan duplikat dengan Excel dan Power Query, lalu membuat measure dengan DAX. Beberapa temuannya: Kopi Kenangan memiliki estimasi pendapatan tertinggi, Tomoro Coffee memiliki jumlah cup terjual terbanyak, Jakarta Selatan menjadi wilayah dengan estimasi pendapatan tertinggi, dan alasan pindah brand yang paling sering tercatat adalah munculnya kompetitor yang lebih murah. Hasil ini hanya gambaran dari dataset yang dipakai, bukan laporan keuangan resmi.',
    tags: ['Power BI', 'Excel'],
    year: '2026',
    image: projectBiTelemetry2,
    imageAlt: 'Indonesia Coffee Chain Wars Power BI dashboard',
    featured: false,
    isPlaceholder: false,
    links: {
      repo: 'https://github.com/sardisihotang/indonesia-coffee-chain-wars',
      live: 'https://www.linkedin.com/posts/sardianto-sihotang-a44350293_dataanalysis-powerbi-dataanalytics-activity-7530901665617698816-DpX2?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEcQbtQBJa-pntr2OxMGohpLMB4x-PlH1e8',
      otherLabel: 'LinkedIn',
    },
  },
  {
    id: 'Website Kasir Bengkel Motor Three Boys - PHP Native',
    title: 'Website Kasir Bengkel Motor Three Boys - PHP Native',
    shortDescription:
      'Versi pertama website kasir Bengkel Motor Three Boys dengan PHP Native, dibuat untuk penulisan ilmiah saya di semester 6.',
    fullDescription:
      'Proyek ini adalah penulisan ilmiah saya di semester 6, yang harus lulus sebagai salah satu syarat sidang skripsi. Studi kasusnya sebuah bengkel yang bagian kasirnya masih manual, lalu saya bantu beralih ke website kasir dengan stok yang diperbarui secara real-time. Website ini dibuat dengan PHP Native dan MySQL. Websitenya masih aktif, tetapi sudah tidak digunakan bengkel karena mereka beralih ke versi terbaru berbasis Laravel.',
    tags: ['PHP Native', 'MySQL'],
    year: '2025',
    image: projectPhpNative,
    imageAlt: 'Three Boys Motor workshop cashier website',
    featured: false,
    isPlaceholder: false,
    links: {
      repo: 'https://github.com/sardisihotang/threeboys-motor-workshop-php',
      live: 'https://kasir.bengkelmotorthreeboys.my.id/',
      otherLabel: 'Production',
    },
  },
  {
    id: 'Website Dashboard Rekomendasi Bundling Bengkel Motor Three Boys',
    title: 'Website Dashboard Rekomendasi Bundling Bengkel Motor Three Boys',
    shortDescription:
      'Dashboard analisis untuk membantu bengkel menyusun promo paket bundling berdasarkan data penjualan.',
    fullDescription:
      'Dashboard ini dibuat dengan Python, Streamlit, dan juga Laravel untuk mempermudah pihak bengkel menganalisis penjualan dan menyusun promo paket bundling. Data yang dipakai saat ini berasal dari website kasir lama (PHP Native). Karena bengkel sudah beralih ke versi Laravel, data barunya belum bisa langsung dimasukkan dan perlu diproses dulu. Dashboard yang bisa menghasilkan rekomendasi bundling dari data versi Laravel masih direncanakan dan dalam proses pengembangan.',
    tags: ['Python', 'Streamlit','Google Colab'],
    year: '2026',
    image: projectStreamlit,
    imageAlt: 'Three Boys Motor recommendation bundling dashboard',
    featured: false,
    isPlaceholder: false,
    links: {
      repo: 'https://github.com/sardisihotang/dashboard-bengkel-motor-threeboys',
      live: 'https://dashboard-bengkel-motor-threeboys.streamlit.app/',
      otherLabel: 'Production',
    },
  },
  {
    id: 'Dashboard Kesehatan Mental Remaja',
    title: 'Dashboard Kesehatan Mental Remaja',
    shortDescription:
      'Dashboard Google Data Studio tentang kesehatan mental remaja, dibuat sebagai latihan saat pelatihan menuju sertifikasi BNSP Data Analyst.',
    fullDescription:
      'Dashboard ini saya buat di semester 8 saat pelatihan atau praktikum untuk sertifikasi BNSP Data Analyst. Ini proyek latihan, bukan hasil ujian sertifikasinya. Saya mengecek tipe data, nilai kosong, duplikat, dan nilai yang tidak wajar. Setelah dibersihkan, data berubah dari 1.200 menjadi 1.174 baris. Lalu saya membandingkan penggunaan media sosial, waktu tidur, tingkat stres, dan kecemasan. Kelompok dengan depression_label = 1 rata-rata memakai media sosial lebih lama (sekitar 6,72 jam dibanding 4,47 jam per hari) dan tidur lebih sedikit (sekitar 4,76 jam dibanding 6,48 jam). Ini hanya pola pada data, bukan bukti bahwa media sosial menyebabkan depresi.',
    tags: ['Google Data Studio', 'Excel', 'Google Colab'],
    year: '2026',
    image: projectDataStudio1,
    imageAlt: 'Dashboard Kesehatan Mental Remaja',
    featured: false,
    isPlaceholder: false,
    links: {
      repo: 'https://github.com/sardisihotang/teen-mental-health-data-analysis',
      live: 'https://datastudio.google.com/reporting/49887cd1-abb3-402b-8010-83d7c43ddf8a',
      otherLabel: 'Google Data Studio',
    },
  },
  {
    id: 'Dashboard Promosi Produk Techmart',
    title: 'Dashboard Promosi Produk Techmart',
    shortDescription:
      'Dashboard sederhana untuk tugas mata kuliah Sistem Penunjang Keputusan (SPK) dengan metode SAW.',
    fullDescription:
      'Ini proyek dashboard sederhana yang saya buat saat semester 7 untuk tugas mata kuliah Sistem Penunjang Keputusan (SPK). Di sini saya menerapkan metode SAW (Simple Additive Weighting) pada kasus promosi produk Techmart, lalu menampilkannya di Google Data Studio. Dari proyek ini saya belajar bagaimana data dan perhitungan bisa dipakai untuk membantu mengambil keputusan.',
    tags: ['Google Data Studio', 'Excel'],
    year: '2025',
    image: projectDataStudio2,
    imageAlt: 'Dashboard Promosi Produk Techmart',
    featured: false,
    isPlaceholder: false,
    links: {
      live: 'https://datastudio.google.com/reporting/9a2efe1f-5349-4afd-8a1e-bacba3904b4c',
      otherLabel: 'Google Data Studio',
    },
  },
  {
    id: 'SmartTrade Analyzer',
    title: 'SmartTrade Analyzer',
    shortDescription:
      'Aplikasi web pribadi untuk membantu analisis teknikal saham dengan Laravel, Python, dan bantuan AI. Masih berjalan di localhost.',
    fullDescription:
      'SmartTrade Analyzer adalah proyek pribadi untuk membantu melihat pergerakan harga saham, terutama bagi yang masih belajar. Laravel dipakai untuk aplikasi web, Python (Pandas dan yfinance) untuk mengolah data historis, MySQL untuk database, dan Groq AI untuk menjelaskan hasil analisis dengan bahasa yang lebih mudah dipahami. Fiturnya antara lain perhitungan Entry Price, Take Profit, dan Stop Loss, Support dan Resistance, grafik candlestick dan garis, watchlist, serta kamus saham. Datanya belum benar-benar real-time dari IDX karena versi yang lebih profesional butuh biaya. Aplikasi ini belum di-hosting dan saya gunakan sendiri di localhost. Hasilnya bukan saran investasi.',
    tags: ['Python', 'Laravel'],
    year: '2026',
    image: projectSmarttradeAnalyzer,
    imageAlt: 'Smarttrade Analyzer-Financial and Data Processing',
    featured: false,
    isPlaceholder: false,
    links: {
      repo: 'https://github.com/sardisihotang/SmartTradeSaham',
      otherLabel: 'Production',
    },
  },
  {
    id: 'Dashboard Analisis properti KPR Indonesia',
    title: 'Dashboard Analisis properti KPR Indonesia',
    shortDescription:
      'Latihan analisis data properti dan KPR di Indonesia dengan Python di Google Colab, dibantu AI.',
    fullDescription:
      'Proyek latihan memakai dataset pasar properti dan KPR (10.000 baris, 26 kolom), dibantu AI (Claude) untuk menyusun dan memahami kode serta merapikan penjelasan. Saya mengecek nilai kosong dan duplikat, melihat statistik dasar, lalu membandingkan jenis properti dan kategori risiko. Temuannya, rumah subsidi FLPP memiliki harga dan cicilan rata-rata paling rendah, kelompok risiko tinggi memiliki rasio cicilan terhadap pendapatan (DTI) jauh lebih besar, dan sekitar 47% data memiliki DTI di atas 30%. Sumber dataset tidak dijelaskan, jadi hasilnya saya anggap latihan eksplorasi, bukan gambaran pasti pasar properti Indonesia.',
    tags: ['Python', 'Google Colab'],
    year: '2026',
    image: projectGoogleColab,
    imageAlt: 'Dashboard analisis properti kpr Indonesia',
    featured: false,
    isPlaceholder: false,
    links: {
      repo: 'https://github.com/sardisihotang/indonesia-property-kpr-data-analysis',
      live: 'https://colab.research.google.com/drive/19j8GTE6B1-077cpa9CGyEjneYLxF6TOz?usp=sharing',
      otherLabel: 'Google Colab',
    },
  },
  {
    id: 'Analisis Harga Sembako dan Risiko Inflasi 2026 (Excel)',
    title: 'Analisis Harga Sembako dan Risiko Inflasi 2026 (Excel)',
    shortDescription:
      'Latihan analisis harga sembako dan risiko inflasi sepenuhnya di Excel, lengkap dengan dashboard, dibantu AI.',
    fullDescription:
      'Proyek ini saya buat untuk belajar Excel, termasuk VLOOKUP, kolom bantu, COUNTIFS, SUMIFS, AVERAGEIFS, dan dashboard dengan filter komoditas serta wilayah. Sebagian besar pembuatan workbook, rumus, dashboard, dan penjelasannya dibantu AI Claude lewat prompt yang saya susun. Dari workbook ini terlihat harga cabai dan bawang berubah lebih tajam dibanding beberapa komoditas lain, lonjakan lebih tinggi muncul di bulan Maret dan April, dan porsi ongkos angkut lebih besar di wilayah yang jauh dari sentra produksi. Ini portofolio belajar, bukan laporan resmi.',
    tags: ['Excel'],
    year: '2026',
    image: projectExcel1,
    imageAlt: 'Analisis Harga Sembako dan Risiko Inflasi 2026',
    featured: false,
    isPlaceholder: false,
    links: {
      repo: 'https://github.com/sardisihotang/excel-food-price-inflation-analysis',
      otherLabel: 'Excel',
    },
  },
  {
    id: 'Analisis AML Rekening Mule Judol 2026 (Excel)',
    title: 'Analisis AML Rekening Mule Judol 2026 (Excel)',
    shortDescription:
      'Latihan analisis pola transaksi mencurigakan terkait rekening penampung judi online dengan Excel, memakai data simulasi dan dibantu AI.',
    fullDescription:
      'Proyek belajar memakai data sintetis 10.000 akun dari bank konvensional, bank digital, dan dompet digital. Prosesnya mulai dari membersihkan data, membuat skor risiko, mengelompokkan akun, sampai menyajikan dashboard di Excel, dengan rumus seperti IFS, COUNTIFS, SUMIFS, dan INDEX-MATCH. Sebagian besar workbook, rumus, dan model analisisnya dibantu AI Claude lewat prompt yang saya susun. Berdasarkan aturan yang dibuat, sekitar 22% akun masuk kelompok mule atau sindikat. Hasil ini hanya simulasi pembelajaran, belum divalidasi dengan data nyata, dan bukan bukti bahwa suatu rekening benar-benar terlibat tindak pidana.',
    tags: ['Excel'],
    year: '2026',
    image: projectExcel2,
    imageAlt: 'Analisis AML Rekening Mule Judol 2026',
    featured: false,
    isPlaceholder: false,
    links: {
      repo: 'https://github.com/sardisihotang/excel-aml-mule-account-analysis',
      otherLabel: 'Excel',
    },
  },
];