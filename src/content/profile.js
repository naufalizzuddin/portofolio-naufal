// Home page content. Each text is either a plain string (same in both
// languages) or an { id, en } pair.

export const hero = {
  // The prefix changes together with the typed role.
  roles: [
    { prefix: 'Fullstack Developer', role: 'Frontend Developer' },
    { prefix: 'Fullstack Developer', role: 'Backend Developer' },
    { prefix: 'Cybersecurity', role: 'Web Security' },
  ],
  bio: {
    id: 'Saya membangun aplikasi web dari database sampai antarmuka, dan memperlakukan keamanan sebagai bagian dari desain, bukan tambahan di akhir.',
    en: 'I build web applications from the database to the interface, and treat security as part of the design, not an afterthought.',
  },
  ctaProjects: { id: 'Lihat proyek', en: 'View projects' },
  ctaCv: { id: 'Unduh CV', en: 'Download CV' },
  scroll: { id: 'Gulir', en: 'Scroll' },
  scrollLabel: { id: 'Gulir ke bagian Tentang', en: 'Scroll to the About section' },
  // Terminal greetings; each page starts with its own language.
  greetings: [
    ['Indonesia', 'python', 'hello_indonesia.py', 'Halo, dunia!'],
    ['English', 'node', 'hello_english.js', 'Hello, world!'],
    ['Jawa', 'php', 'hello_jawa.php', 'Sugeng rawuh, jagad!'],
    ['日本語', 'python', 'hello_japanese.py', 'こんにちは、世界！'],
    ['Español', 'python', 'hello_spanish.py', '¡Hola, mundo!'],
    ['Français', 'python', 'hello_french.py', 'Bonjour, le monde !'],
    ['한국어', 'python', 'hello_korean.py', '안녕하세요, 세계!'],
    ['中文', 'python', 'hello_mandarin.py', '你好，世界！'],
  ],
};

export const about = {
  eyebrow: { id: '01 // TENTANG', en: '01 // ABOUT' },
  title: { id: 'Tentang Saya', en: 'About Me' },
  photoAlt: { id: 'Foto Naufal Izzuddin Taufik', en: 'Photo of Naufal Izzuddin Taufik' },
  open: { id: 'Terbuka untuk peluang kerja', en: 'Open to work' },
  paragraphs: [
    {
      id: 'Setiap fitur saya mulai dari pertanyaan yang sama: data apa yang disimpan, siapa yang boleh mengubahnya, dan bagaimana kalau ada yang mencoba menyalahgunakannya. Dari situ saya merancang tabel, API, dan antarmukanya.',
      en: 'Every feature starts with the same questions for me: what data is stored, who is allowed to change it, and what happens if someone tries to misuse it. From there I design the tables, the API, and the interface.',
    },
    {
      id: 'Bagi saya, **keamanan web** bukan pekerjaan tambahan di akhir proyek, melainkan bagian dari cara saya membangun: memvalidasi setiap input, membatasi akses sesuai peran, dan mencatat setiap perubahan penting. Hal-hal ini jarang terlihat pengguna, tapi membuat aplikasi bisa dipercaya.',
      en: 'To me, **web security** is not an add-on at the end of a project but part of how I build: validating every input, restricting access by role, and logging every important change. Users rarely see this work, but it is what makes an application trustworthy.',
    },
    {
      id: 'Lulusan Teknik Komputer Universitas Diponegoro. Sekarang terbuka untuk posisi **Fullstack Developer**, sambil terus mendalami keamanan aplikasi web.',
      en: 'Computer Engineering graduate from Diponegoro University, open to **Fullstack Developer** roles while going deeper into web application security.',
    },
  ],
  workLabel: { id: '// cara bekerja', en: '// how I work' },
  softSkills: [
    ['grid', { id: 'Pemecahan Masalah', en: 'Problem Solving' }, { id: 'Memecah masalah besar menjadi langkah kecil yang bisa diselesaikan satu per satu.', en: 'Breaking big problems into small steps that can be solved one at a time.' }],
    ['chart', { id: 'Berpikir Analitis', en: 'Analytical Thinking' }, { id: 'Mengambil keputusan berdasarkan data dan pengukuran, bukan asumsi.', en: 'Making decisions based on data and measurement, not assumptions.' }],
    ['chat', { id: 'Komunikasi', en: 'Communication' }, { id: 'Menjelaskan hal teknis dengan bahasa yang mudah dipahami berbagai pihak.', en: 'Explaining technical matters in language everyone can follow.' }],
    ['team', { id: 'Kepemimpinan & Kerja Tim', en: 'Leadership & Teamwork' }, { id: 'Nyaman mengoordinasikan orang dan bekerja bersama tim lintas peran.', en: 'Comfortable coordinating people and working in cross-functional teams.' }],
    ['cap', { id: 'Belajar Berkelanjutan', en: 'Continuous Learning' }, { id: 'Selalu ingin mempelajari teknologi dan praktik baru.', en: 'Always eager to pick up new technologies and practices.' }],
    ['check', { id: 'Teliti', en: 'Attention to Detail' }, { id: 'Mencatat dan merapikan pekerjaan agar mudah dipahami dan dilanjutkan orang lain.', en: 'Documenting and tidying work so others can understand and continue it.' }],
  ],
};

export const skills = {
  eyebrow: { id: '02 // KEAHLIAN', en: '02 // SKILLS' },
  title: { id: 'Kemampuan & Tech Stack', en: 'Skills & Tech Stack' },
  lead: { id: 'Teknologi yang saya gunakan dalam proyek, penelitian, dan pelatihan.', en: 'Technologies I use in projects, research, and training.' },
  groups: [
    ['terminal', { id: 'Bahasa Pemrograman', en: 'Programming Languages' }, ['Python', 'PHP', 'JavaScript', 'SQL']],
    ['devices', { id: 'Web & Mobile', en: 'Web & Mobile' }, ['Django', 'Django REST Framework', 'React Native', 'Expo', 'HTML5 / CSS3']],
    ['database', 'Database', ['PostgreSQL', 'MySQL / MariaDB', 'SQLite']],
    ['shield', { id: 'Arsitektur & Keamanan', en: 'Architecture & Security' }, ['REST API', 'JWT Auth', 'Email OTP', 'RBAC', 'Microservices']],
    ['gauge', { id: 'Infrastruktur & Performa', en: 'Infrastructure & Performance' }, ['Docker Compose', 'Redis', 'Celery', 'Locust', 'Prometheus', 'GitHub Actions', 'Linux']],
    ['network', { id: 'Jaringan & Keamanan', en: 'Networking & Security' }, ['IPv4 / IPv6', 'Routing & Switching', { id: 'Dasar SIEM', en: 'SIEM Basics' }, { id: 'Dasar IDS', en: 'IDS Basics' }]],
  ],
};

export const projectsSection = {
  eyebrow: { id: '03 // PROYEK', en: '03 // PROJECTS' },
  title: { id: 'Proyek Pilihan', en: 'Selected Projects' },
  lead: {
    id: 'Setiap proyek punya halaman studi kasus berisi peran saya, apa yang saya kerjakan, tur halaman lengkap dengan screenshot, dan cara kerjanya.',
    en: 'Each project has a case study covering my role, what I built, a full page-by-page tour with screenshots, and how it works.',
  },
  caseStudy: { id: 'Baca studi kasus', en: 'Read case study' },
  screens: { id: 'halaman', en: 'screens' },
};

export const experience = {
  eyebrow: { id: '04 // PENGALAMAN', en: '04 // EXPERIENCE' },
  title: { id: 'Pengalaman Organisasi & Komunitas', en: 'Organization & Community Experience' },
  lead: { id: 'Aktivitas kepemimpinan, pengabdian masyarakat, dan keterlibatan komunitas akademik.', en: 'Leadership, community service, and academic community involvement.' },
  items: [
    {
      icon: 'team',
      title: { id: 'Koordinator Kelompok KKN', en: 'Community Service (KKN) Group Coordinator' },
      meta: { id: 'Universitas Diponegoro • Pedurungan Lor, Semarang • Jun – Agu 2025', en: 'Diponegoro University • Pedurungan Lor, Semarang • Jun – Aug 2025' },
      points: [
        { id: 'Berkoordinasi dengan ketua kelompok serta perwakilan RT, RW, dan pemerintah setempat selama program tiga bulan.', en: 'Coordinated with the group leader and neighborhood (RT/RW) and local government representatives throughout the three-month program.' },
        { id: 'Memberi edukasi pendaftaran bisnis di Google Maps dan affiliate marketing toko online untuk usaha tanaman obat.', en: 'Taught a medicinal-plant business how to list on Google Maps and use online-store affiliate marketing.' },
        { id: 'Menjadi produser dan editor video untuk proyek wawancara interdisipliner tentang tokoh wayang orang Ngesti Pandowo.', en: 'Produced and edited an interdisciplinary interview video about a Ngesti Pandowo wayang orang performer.' },
      ],
      tag: { id: 'Pengabdian Masyarakat', en: 'Community Service' },
      place: 'Semarang',
    },
    {
      icon: 'calendar',
      title: { id: 'Anggota Panitia The Ace 2024', en: 'The Ace 2024 Committee Member' },
      meta: { id: 'Tim Pengembangan Materi • Teknik Komputer UNDIP • 2024', en: 'Content Development Team • Computer Engineering, Diponegoro University • 2024' },
      points: [
        { id: 'Menyusun buku panduan dan ketentuan lomba esai tahunan bertema peran IoT dalam mencapai SDGs.', en: 'Wrote the guidebook and rules for an annual essay competition on the role of IoT in achieving the SDGs.' },
        { id: 'Menyiapkan materi acara selama empat bulan kepanitiaan.', en: 'Prepared event materials over four months on the committee.' },
      ],
      tag: { id: 'Kepanitiaan Akademik', en: 'Academic Committee' },
      place: { id: 'Teknik Komputer UNDIP', en: 'Computer Engineering, UNDIP' },
    },
  ],
};

export const education = {
  eyebrow: { id: '05 // PENDIDIKAN', en: '05 // EDUCATION' },
  title: { id: 'Pendidikan & Sertifikasi', en: 'Education & Certifications' },
  degree: { id: 'S1 Teknik Komputer', en: "Bachelor's in Computer Engineering" },
  school: { id: 'Universitas Diponegoro (UNDIP) • 2022 – 2026', en: 'Diponegoro University (UNDIP) • 2022 – 2026' },
  gpa: { id: 'IPK 3.87', en: 'GPA 3.87' },
  toefl: {
    eyebrow: { id: '// kemampuan bahasa Inggris', en: '// English proficiency' },
    date: { id: '30 Oktober 2026 · Unofficial Student Score Report', en: '30 October 2026 · Unofficial Student Score Report' },
    detail: 'Listening 56 · Structure 56 · Reading 60',
    link: { id: 'Lihat hasil tes', en: 'View score report' },
  },
  certs: {
    eyebrow: { id: '// belajar, terdokumentasi', en: '// learning, documented' },
    title: { id: 'Sertifikat & Pelatihan', en: 'Certificates & Training' },
    lead: { id: 'Pengembangan web, jaringan, keamanan siber, data, dan pembelajaran lainnya.', en: 'Web development, networking, cybersecurity, data, and more.' },
    total: { id: (e, d) => `${e} entri · ${d} dokumen`, en: (e, d) => `${e} entries · ${d} documents` },
    filterLabel: { id: 'Filter bidang sertifikat', en: 'Filter certificates by field' },
    searchLabel: { id: 'Cari sertifikat atau penerbit', en: 'Search certificates or issuers' },
    searchPlaceholder: { id: 'Cari sertifikat…', en: 'Search certificates…' },
    empty: { id: 'Tidak ada sertifikat yang cocok. Coba kata kunci atau bidang lainnya.', en: 'No matching certificates. Try another keyword or field.' },
    showAll: { id: 'Lihat semua sertifikat', en: 'Show all certificates' },
    showLess: { id: 'Tampilkan lebih sedikit', en: 'Show fewer' },
    results: { id: '{v} dari {m} sertifikat ditampilkan.', en: '{v} of {m} certificates shown.' },
    view: { id: 'Lihat dokumen', en: 'View document' },
    footnote: { id: 'Sertifikat ditampilkan sesuai jenis dokumennya: pelatihan, penyelesaian kursus, partisipasi, atau hasil tes.', en: 'Certificates are labeled by document type: training, course completion, participation, or test result.' },
    categories: [
      ['all', { id: 'Semua', en: 'All' }, '◇'],
      ['web', { id: 'Web & Database', en: 'Web & Database' }, '</>'],
      ['security', { id: 'Keamanan Siber', en: 'Cybersecurity' }, '⌘'],
      ['network', { id: 'Jaringan', en: 'Networking' }, '⌁'],
      ['data', { id: 'Data & AI', en: 'Data & AI' }, '▥'],
      ['event', { id: 'Seminar', en: 'Seminars' }, '◎'],
      ['language', { id: 'Bahasa', en: 'Language' }, 'Aa'],
    ],
    kinds: {
      'Professional Certificate': { id: 'Professional Certificate', en: 'Professional Certificate' },
      Pelatihan: { id: 'Pelatihan', en: 'Training' },
      'Penyelesaian kursus': { id: 'Penyelesaian kursus', en: 'Course completion' },
      'Peserta seminar': { id: 'Peserta seminar', en: 'Seminar participant' },
      'Hasil tes bahasa': { id: 'Hasil tes bahasa', en: 'Language test result' },
      'Laporan hasil tes': { id: 'Laporan hasil tes', en: 'Score report' },
    },
  },
};

export const contact = {
  eyebrow: { id: '06 // KONTAK', en: '06 // CONTACT' },
  title: { id: 'Terbuka untuk peluang.', en: 'Open to opportunities.' },
  lead: { id: 'Jangan ragu menghubungi saya melalui saluran berikut:', en: 'Feel free to reach me through any of these channels:' },
  channels: {
    email: { id: 'Surel langsung', en: 'Direct email' },
    github: { id: 'Repositori', en: 'Repositories' },
    linkedin: { id: 'Profil profesional', en: 'Professional profile' },
  },
  copy: { id: 'Salin email', en: 'Copy email' },
  copied: { id: 'Email disalin', en: 'Email copied' },
  timezone: { id: 'Purwokerto, Jawa Tengah, Indonesia (UTC+7)', en: 'Purwokerto, Central Java, Indonesia (UTC+7)' },
  form: {
    note: {
      id: 'Tulis pesan di sini, lalu kirim melalui aplikasi email Anda. Jika tidak ada aplikasi email yang terbuka, salin alamat email di samping.',
      en: "Write your message here, then send it from your email app. If no email app opens, copy the address on the left.",
    },
    name: { id: 'Nama lengkap', en: 'Full name' },
    namePh: { id: 'Contoh: Budi Santoso', en: 'e.g. Jane Doe' },
    nameErr: { id: 'Silakan isi nama Anda.', en: 'Please enter your name.' },
    email: { id: 'Alamat email', en: 'Email address' },
    emailPh: { id: 'nama@perusahaan.com', en: 'name@company.com' },
    message: { id: 'Pesan', en: 'Message' },
    messagePh: { id: 'Tuliskan pesan…', en: 'Write your message…' },
    messageErr: { id: 'Silakan tulis pesan Anda.', en: 'Please write your message.' },
    submit: { id: 'Buka aplikasi email', en: 'Open email app' },
    subject: { id: 'Pesan portofolio dari', en: 'Portfolio message from' },
    bodyName: { id: 'Nama', en: 'Name' },
    done: { id: 'Draf email sudah disiapkan. Jika aplikasi email tidak terbuka, salin alamat email lalu kirim dari layanan email Anda.', en: "Your email draft is ready. If no email app opened, copy the address and send it from your email service." },
  },
};
