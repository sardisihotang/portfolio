import type { CertificateItem } from './types';

// Urutan: Kelompok 1 (Data Analyst) dari terbaru ke terlama,
// lalu Kelompok 2 (Full Stack Developer) dari terbaru ke terlama,
// terakhir sertifikat umum.
export const certificates: CertificateItem[] = [
  // ==========================================================
  // KELOMPOK 1 — DATA ANALYST (terbaru → terlama)
  // ==========================================================
  {
    id: 'cert-bnsp-data-analyst',
    title: 'Data Analyst (BNSP)',
    issuer: 'BNSP',
    issueDate: 'Jul 2026 – Jul 2029',
    credentialId: '9999-BNSP-0000',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Sertifikat BNSP Data Analyst.jpg',
    imageAlt: 'Sertifikat Data Analyst BNSP',
    shortDescription:
      'Sertifikasi kompetensi Data Analyst dari BNSP yang menunjukkan kemampuan mengolah dan menyajikan data untuk kebutuhan bisnis.',
    fullDescription:
      'Sertifikasi kompetensi Data Analyst dari Badan Nasional Sertifikasi Profesi (BNSP) yang berlaku tiga tahun. Cakupannya meliputi pengumpulan dan validasi data, pengolahan serta analisis data/cleaning data seperti data kosong (null), data duplikat, outlier, penyusunan dashboard Business Intelligence, dan pelaporan hasil analisis sebagai bahan pertimbangan keputusan. Sebelum sertifikasi, saya mengikuti pelatihan dan praktik di kampus, salah satunya membuat dashboard kesehatan mental remaja, dan mengerjakan analisis dataset dengan Python.',
    isPlaceholder: false,
  },
  {
    id: 'cert-business-intelligence',
    title: 'Membuat Business Intelligence',
    issuer: 'Universitas Gunadarma',
    issueDate: 'Jun 2026',
    credentialId: '0000-UG-9999',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Membuat Business Intelligence.jpg',
    imageAlt: 'Sertifikat Membuat Business Intelligence',
    shortDescription:
      'Praktikum di Universitas Gunadarma tentang membuat Business Intelligence untuk memantau kondisi bisnis lewat data.',
    fullDescription:
      'Praktikum di Universitas Gunadarma yang mengenalkan konsep Business Intelligence dan peran data dalam proses bisnis. Saya belajar alur dari pengumpulan, penataan, dan analisis data hingga menyajikannya dalam bentuk dashboard dan laporan yang berguna untuk memantau kinerja serta mendukung pengambilan keputusan.',
    isPlaceholder: false,
  },
  {
    id: 'cert-sololearn-coding-for-data',
    title: 'Coding For Data',
    issuer: 'Sololearn',
    issueDate: 'Feb 2026',
    credentialId: '0099-SLRN-9900',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Coding For Data.jpg',
    imageAlt: 'Sertifikat Coding For Data',
    shortDescription:
      'Kursus daring Sololearn tentang memakai pemrograman untuk mengolah dan menganalisis data.',
    fullDescription:
      'Kursus daring di Sololearn yang mengenalkan cara memakai pemrograman sebagai alat untuk bekerja dengan data. Lewat materi dan latihan kode, saya belajar mengambil, merapikan, dan memproses data sehingga siap dianalisis, sebagai bekal untuk pekerjaan analisis data dengan Python.',
    isPlaceholder: false,
  },
  {
    id: 'cert-sololearn-python-intermediate',
    title: 'Python Intermediate',
    issuer: 'Sololearn',
    issueDate: 'Jan 2026',
    credentialId: '0099-SLRN-9900',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Python Intermediate.jpg',
    imageAlt: 'Sertifikat Python Intermediate',
    shortDescription:
      'Kursus daring Sololearn untuk memperdalam Python ke tingkat menengah lewat latihan kode.',
    fullDescription:
      'Kursus daring di Sololearn yang melanjutkan dasar Python ke tingkat menengah. Lewat latihan pemrograman, saya memperkuat kemampuan menyusun kode yang lebih terstruktur dan memecahkan masalah, yang saya pakai untuk pengolahan data dan analisis.',
    isPlaceholder: false,
  },
  {
    id: 'cert-sololearn-visualize-data',
    title: 'Visualize Your Data',
    issuer: 'Sololearn',
    issueDate: 'Okt 2025',
    credentialId: '0099-SLRN-9900',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Visualize Your Data.jpg',
    imageAlt: 'Sertifikat Visualize Your Data',
    shortDescription:
      'Kursus daring Sololearn tentang menyajikan data lewat grafik agar mudah dipahami.',
    fullDescription:
      'Kursus daring di Sololearn yang mengenalkan visualisasi data dan perannya dalam menyampaikan informasi. Saya belajar memilih jenis grafik yang sesuai, menonjolkan pola dan perbandingan, serta menyajikan data secara jelas agar mudah ditafsirkan oleh pembaca.',
    isPlaceholder: false,
  },
  {
    id: 'cert-data-preparation',
    title: 'Persiapan Data untuk Proses Bisnis',
    issuer: 'Universitas Gunadarma',
    issueDate: 'Sep 2025',
    credentialId: '0000-UG-9999',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Persiapan Data untuk Proses Busnis.jpg',
    imageAlt: 'Sertifikat Persiapan Data untuk Proses Bisnis',
    shortDescription:
      'Praktikum di Universitas Gunadarma tentang menyiapkan dan merapikan data sebelum dianalisis.',
    fullDescription:
      'Praktikum di Universitas Gunadarma yang berfokus pada persiapan data untuk kebutuhan bisnis. Saya mempelajari pentingnya kualitas, konsistensi, dan kerapian data, termasuk membersihkan data dan menangani data yang tidak lengkap atau tidak konsisten, supaya laporan dan analisis yang dihasilkan bisa dipercaya.',
    isPlaceholder: false,
  },
  {
    id: 'cert-sololearn-data-analytics-ai',
    title: 'Data Analytics With AI',
    issuer: 'Sololearn',
    issueDate: 'Sep 2025',
    credentialId: '0099-SLRN-9900',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Data Analytics With AI.jpg',
    imageAlt: 'Sertifikat Data Analytics With AI',
    shortDescription:
      'Kursus daring Sololearn tentang memanfaatkan AI untuk membantu pekerjaan analisis data.',
    fullDescription:
      'Kursus daring di Sololearn yang mengenalkan penggunaan AI dalam analisis data. Saya mempelajari bagaimana alat AI dapat membantu mengolah data, merangkum informasi, dan mendukung sebagian proses analisis, sekaligus pentingnya memeriksa kembali hasil yang dibuat AI sebelum dipakai.',
    isPlaceholder: false,
  },
  {
    id: 'cert-dicoding-python',
    title: 'Memulai Pemrograman dengan Python',
    issuer: 'Dicoding',
    issueDate: 'Jul 2024',
    credentialId: '9900-DCDG-0099',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Memulai Pemrograman dengan Python.jpg',
    imageAlt: 'Sertifikat Memulai Pemrograman dengan Python',
    shortDescription:
      'Kelas Dicoding untuk memulai Python, dari sintaks dasar sampai alur program.',
    fullDescription:
      'Kelas di Dicoding yang mengenalkan dasar pemrograman Python lewat latihan membuat program sederhana. Materinya meliputi variabel dan tipe data, percabangan, perulangan, fungsi, serta cara memakai Python untuk menyelesaikan masalah dasar. Ini menjadi fondasi saya sebelum mendalami Python untuk analisis data.',
    isPlaceholder: false,
  },
  {
    id: 'cert-dicoding-sql',
    title: 'Belajar Dasar Structured Query Language (SQL)',
    issuer: 'Dicoding',
    issueDate: 'Jun 2024',
    credentialId: '9900-DCDG-0099',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Belajar Dasar Structured Query Language (SQL).jpg',
    imageAlt: 'Sertifikat Belajar Dasar Structured Query Language SQL',
    shortDescription:
      'Kelas Dicoding tentang dasar SQL untuk mengambil dan mengelola data di database relasional.',
    fullDescription:
      'Kelas di Dicoding yang mengenalkan dasar Structured Query Language (SQL) untuk database relasional. Saya belajar menulis query untuk mengambil, memfilter, mengurutkan, dan merangkum data, serta membuat dan mengubah tabel. Keterampilan ini saya pakai untuk bekerja dengan data terstruktur, baik saat membangun aplikasi maupun menganalisis data.',
    isPlaceholder: false,
  },
  {
    id: 'cert-dicoding-data-visualization',
    title: 'Belajar Dasar Visualisasi Data',
    issuer: 'Dicoding',
    issueDate: 'Jun 2024',
    credentialId: '9900-DCDG-0099',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Belajar Dasar Visualisasi Data.jpg',
    imageAlt: 'Sertifikat Belajar Dasar Visualisasi Data',
    shortDescription:
      'Kelas Dicoding tentang dasar menyajikan data dalam bentuk grafik yang mudah dipahami.',
    fullDescription:
      'Kelas di Dicoding yang mengenalkan konsep dasar visualisasi data. Saya belajar memilih bentuk grafik yang tepat, menyajikan informasi dengan jelas, dan menonjolkan pola di dalam data agar lebih mudah dibaca dan dipahami lewat tampilan visual.',
    isPlaceholder: false,
  },
  {
    id: 'cert-dicoding-dasar-AI',
    title: 'Belajar Dasar AI',
    issuer: 'Dicoding',
    issueDate: 'Jun 2024',
    credentialId: '9900-DCDG-0099',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Belajar Dasar AI.jpg',
    imageAlt: 'Sertifikat Belajar Dasar AI',
    shortDescription:
      'Kelas Dicoding yang mengenalkan konsep dasar kecerdasan buatan (AI).',
    fullDescription:
      'Kelas di Dicoding yang mengenalkan konsep dasar kecerdasan buatan. Saya mendapat gambaran tentang apa itu AI, bagaimana data dipakai untuk melatih model, serta contoh penerapannya, yang menjadi bekal memahami peran AI dalam analisis data dan pengembangan aplikasi.',
    isPlaceholder: false,
  },

  // ==========================================================
  // KELOMPOK 2 — FULL STACK DEVELOPER (terbaru → terlama)
  // ==========================================================
  {
    id: 'cert-sololearn-front-end-for-beginners',
    title: 'Front end for Beginners',
    issuer: 'Sololearn',
    issueDate: 'Mei 2026',
    credentialId: '0099-SLRN-9900',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Front end for Beginners.jpg',
    imageAlt: 'Sertifikat Front-end for Beginners',
    shortDescription:
      'Kursus daring Sololearn tentang dasar pengembangan front-end untuk membuat tampilan web.',
    fullDescription:
      'Kursus daring di Sololearn yang mengenalkan dasar pengembangan front-end. Saya mempelajari cara menyusun halaman web dengan HTML, mengatur tampilannya dengan CSS, dan menambahkan interaksi dasar dengan JavaScript, sebagai bekal membuat antarmuka aplikasi web.',
    isPlaceholder: false,
  },
  {
    id: 'cert-dicoding-dasar-pemrograman-web',
    title: 'Belajar Dasar Pemrograman Web',
    issuer: 'Dicoding',
    issueDate: 'Sep 2025',
    credentialId: '9900-DCDG-0099',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Belajar Dasar Pemrograman Web.jpg',
    imageAlt: 'Sertifikat Belajar Dasar Pemrograman Web',
    shortDescription:
      'Kelas Dicoding tentang dasar pemrograman web dengan HTML, CSS, dan JavaScript.',
    fullDescription:
      'Kelas di Dicoding yang mengenalkan dasar pemrograman web. Saya belajar membuat struktur halaman dengan HTML, mengatur tampilan dengan CSS, dan menambahkan perilaku dengan JavaScript, sehingga mampu membangun halaman web sederhana yang rapi dan responsif.',
    isPlaceholder: false,
  },
  {
    id: 'cert-csharp-intermediate',
    title: 'Pemrograman C# untuk Tingkat Menengah',
    issuer: 'Universitas Gunadarma',
    issueDate: 'Agu 2025',
    credentialId: '0000-UG-9999',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Pemrograman C sharp Tingkat Menengah.jpg',
    imageAlt: 'Sertifikat Pemrograman C# untuk Tingkat Menengah',
    shortDescription:
      'Praktikum di Universitas Gunadarma untuk memperdalam pemrograman C# ke tingkat menengah.',
    fullDescription:
      'Praktikum di Universitas Gunadarma yang memperdalam dasar pemrograman C#. Lewat latihan menulis kode, saya mempelajari konsep tingkat menengah, termasuk pemrograman berorientasi objek, dan cara menyusun program C# agar lebih terstruktur dan mudah dikembangkan.',
    isPlaceholder: false,
  },
  {
    id: 'cert-ug-go-intermediate',
    title: 'Pemrograman GO Tingkat Menengah',
    issuer: 'Universitas Gunadarma',
    issueDate: 'Feb 2025',
    credentialId: '0099-UG-9900',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Pemrograman Go Tingkat Menengah.jpg',
    imageAlt: 'Sertifikat Pemrograman GO Tingkat Menengah',
    shortDescription:
      'Praktikum di Universitas Gunadarma untuk melanjutkan belajar pemrograman Go ke tingkat menengah.',
    fullDescription:
      'Praktikum di Universitas Gunadarma yang melanjutkan dasar pemrograman Go. Lewat latihan menulis kode, saya mempelajari konsep tingkat menengah seperti struct, penanganan error, dan penataan program, sebagai bekal membangun aplikasi sisi server yang efisien.',
    isPlaceholder: false,
  },
  {
    id: 'cert-dicoding-backend-javascript',
    title: 'Belajar Back-End Pemula dengan JavaScript',
    issuer: 'Dicoding',
    issueDate: 'Jan 2025',
    credentialId: '9900-DCDG-0099',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Belajar Back-End Pemula dengan JavaScript.jpg',
    imageAlt: 'Sertifikat Belajar Back-End Pemula dengan JavaScript',
    shortDescription:
      'Kelas Dicoding untuk memulai pengembangan back-end dengan JavaScript (Node.js).',
    fullDescription:
      'Kelas di Dicoding yang mengenalkan dasar pengembangan back-end dengan JavaScript menggunakan Node.js. Saya belajar membuat server web dan REST API sederhana, mengelola routing, serta memahami alur permintaan dan respons antara klien dan server.',
    isPlaceholder: false,
  },
  {
    id: 'cert-dicoding-dasar-pemrograman-javascript',
    title: 'Belajar Dasar Pemrograman JavaScript',
    issuer: 'Dicoding',
    issueDate: 'Des 2024',
    credentialId: '9900-DCDG-0099',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Belajar Dasar Pemrograman JavaScript.jpg',
    imageAlt: 'Sertifikat Belajar Dasar Pemrograman JavaScript',
    shortDescription:
      'Kelas Dicoding tentang dasar pemrograman JavaScript.',
    fullDescription:
      'Kelas di Dicoding yang mengenalkan dasar pemrograman JavaScript. Saya mempelajari variabel dan tipe data, percabangan, perulangan, fungsi, serta cara mengolah data dengan array dan objek, sebagai fondasi untuk pengembangan web dan back-end.',
    isPlaceholder: false,
  },
  {
    id: 'cert-dicoding-aws-cloud',
    title: 'Cloud Practitioner Essentials (Belajar Dasar AWS Cloud)',
    issuer: 'Dicoding',
    issueDate: 'Okt 2024',
    credentialId: '9900-DCDG-0099',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Cloud Practitioner Essentials (Belajar Dasar AWS Cloud).jpg',
    imageAlt: 'Sertifikat Cloud Practitioner Essentials AWS Cloud',
    shortDescription:
      'Kelas Dicoding tentang konsep dasar cloud computing dan pengenalan Amazon Web Services (AWS).',
    fullDescription:
      'Kelas di Dicoding yang mengenalkan konsep cloud computing dan dasar-dasar Amazon Web Services (AWS). Saya mendapat gambaran tentang layanan komputasi, penyimpanan, jaringan, dan keamanan di cloud, serta bagaimana aplikasi dapat di-host dan dikelola di infrastruktur cloud.',
    isPlaceholder: false,
  },
  {
    id: 'cert-ug-csharp-beginner',
    title: 'Pemrograman C# Tingkat Pemula',
    issuer: 'Universitas Gunadarma',
    issueDate: 'Agu 2024',
    credentialId: '0099-UG-9900',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Pemrograman C Sharp Tingkat Pemula.jpg',
    imageAlt: 'Sertifikat Pemrograman C# Tingkat Pemula',
    shortDescription:
      'Praktikum di Universitas Gunadarma tentang dasar pemrograman C#.',
    fullDescription:
      'Praktikum di Universitas Gunadarma yang mengenalkan dasar pemrograman dengan C#. Lewat latihan menulis kode, saya mempelajari variabel, tipe data, percabangan, perulangan, dan fungsi, serta membuat program sederhana dengan C#.',
    isPlaceholder: false,
  },
  {
    id: 'cert-ug-javascript-beginner',
    title: 'Dasar Bahasa Pemrograman Javascript',
    issuer: 'Universitas Gunadarma',
    issueDate: 'Mar 2024',
    credentialId: '0099-UG-9900',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Dasar Bahasa Pemrograman Javascript.jpg',
    imageAlt: 'Sertifikat Dasar Bahasa Pemrograman Javascript',
    shortDescription:
      'Praktikum di Universitas Gunadarma tentang dasar bahasa pemrograman JavaScript.',
    fullDescription:
      'Praktikum di Universitas Gunadarma yang mengenalkan dasar bahasa JavaScript. Lewat latihan menulis kode, saya mempelajari sintaks dasar, alur program, dan fungsi, serta membuat program sederhana yang menjadi bekal untuk pengembangan web.',
    isPlaceholder: false,
  },
  {
    id: 'cert-ug-go-beginner',
    title: 'Pemrograman GO Tingkat Pemula',
    issuer: 'Universitas Gunadarma',
    issueDate: 'Feb 2024',
    credentialId: '0099-UG-9900',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Pemrograman Go Tingkat Pemula.jpg',
    imageAlt: 'Sertifikat Pemrograman GO Tingkat Pemula',
    shortDescription:
      'Praktikum di Universitas Gunadarma tentang dasar pemrograman Go.',
    fullDescription:
      'Praktikum di Universitas Gunadarma yang mengenalkan dasar pemrograman dengan bahasa Go. Lewat latihan menulis kode, saya mempelajari sintaks dasar, tipe data, percabangan, perulangan, dan fungsi, serta membuat program sederhana dengan Go.',
    isPlaceholder: false,
  },
  {
    id: 'cert-ug-web-programming-beginner',
    title: 'Dasar Pemrograman Berbasis Web',
    issuer: 'Universitas Gunadarma',
    issueDate: 'Agu 2023',
    credentialId: '0099-UG-9900',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Dasar Pemrograman Berbasis Web.jpg',
    imageAlt: 'Sertifikat Dasar Pemrograman Berbasis Web',
    shortDescription:
      'Praktikum di Universitas Gunadarma tentang dasar pemrograman berbasis web.',
    fullDescription:
      'Praktikum di Universitas Gunadarma yang mengenalkan dasar pemrograman berbasis web. Lewat latihan menulis kode, saya belajar membuat halaman web sederhana dengan HTML dan CSS serta memahami cara kerja aplikasi web, yang menjadi awal perjalanan saya di pengembangan web.',
    isPlaceholder: false,
  },
  {
    id: 'cert-ug-networking-beginner',
    title: 'Dasar Pemrograman Jaringan',
    issuer: 'Universitas Gunadarma',
    issueDate: 'Feb 2023',
    credentialId: '0099-UG-9900',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Dasar Pemrograman Jaringan.jpg',
    imageAlt: 'Sertifikat Dasar Pemrograman Jaringan',
    shortDescription:
      'Praktikum di Universitas Gunadarma tentang dasar jaringan komputer dan pemrograman jaringan.',
    fullDescription:
      'Praktikum di Universitas Gunadarma yang mengenalkan dasar jaringan komputer dan pemrograman jaringan. Lewat latihan, saya memahami bagaimana perangkat dan aplikasi saling berkomunikasi lewat jaringan, termasuk konsep client-server yang juga mendasari cara kerja aplikasi web.',
    isPlaceholder: false,
  },

  // ==========================================================
  // UMUM
  // ==========================================================
  {
    id: 'cert-ug-aptitude-test',
    title: 'Aptitude Test',
    issuer: 'Universitas Gunadarma',
    issueDate: 'Apr 2026',
    credentialId: '0099-UG-9900',
    credentialUrl: 'https://www.linkedin.com/in/sardianto-sihotang-a44350293/',
    image: '/images/certs/Aptitude Test.jpg',
    imageAlt: 'Sertifikat Aptitude Test',
    shortDescription:
      'Tes aptitude dari Universitas Gunadarma untuk mengukur kemampuan kognitif.',
    fullDescription:
      'Tes aptitude yang diselenggarakan Universitas Gunadarma untuk mengukur kemampuan kognitif, seperti penalaran dan pemecahan masalah. Tes ini memberi gambaran tentang potensi dan kesiapan saya untuk belajar dan bekerja.',
    isPlaceholder: false,
  },
];