// Case-study content for each project. Screenshots live in
// public/projects/<slug>/<name>.webp (plus -sm.webp thumbnails); their sizes
// are listed in images.json. Texts are plain strings or { id, en } pairs.

export const caseStudyUi = {
  back: { id: 'Kembali ke semua proyek', en: 'Back to all projects' },
  role: { id: 'Peran', en: 'Role' },
  period: { id: 'Periode', en: 'Period' },
  context: { id: 'Konteks', en: 'Context' },
  stack: { id: 'Teknologi', en: 'Tech stack' },
  contribution: { id: 'Yang saya kerjakan', en: 'What I built' },
  tour: { id: 'Tur halaman', en: 'Page tour' },
  tourLead: { id: 'Klik gambar untuk memperbesar. Gunakan tombol panah untuk berpindah gambar.', en: 'Click an image to enlarge it. Use the arrow keys to move between images.' },
  jumpTo: { id: 'Lompat ke', en: 'Jump to' },
  flow: { id: 'Cara kerja', en: 'How it works' },
  architecture: { id: 'Arsitektur', en: 'Architecture' },
  next: { id: 'Proyek berikutnya', en: 'Next project' },
  enlarge: { id: 'Perbesar gambar', en: 'Enlarge image' },
};

export const projects = [
  {
    slug: 'dekstra',
    name: 'Dekstra',
    title: { id: 'Dekstra – Sistem Layanan Administrasi Desa', en: 'Dekstra – Village Administration Service System' },
    kicker: { id: 'Skripsi · Capstone', en: 'Thesis · Capstone' },
    period: { id: 'Nov 2025 – Apr 2026', en: 'Nov 2025 – Apr 2026' },
    status: { id: 'Backend selesai · menunggu implementasi di desa', en: 'Backend complete · awaiting village rollout' },
    role: { id: 'Backend & Database Developer', en: 'Backend & Database Developer' },
    context: { id: 'Skripsi dan capstone tim Teknik Komputer UNDIP', en: 'Thesis and team capstone, Computer Engineering, Diponegoro University' },
    summary: {
      id: 'Layanan surat desa secara daring untuk lima peran: warga, RT, RW, admin, dan kepala desa. Saya membangun backend-nya: REST API, database PostgreSQL, autentikasi JWT dan OTP email, persetujuan berjenjang, serta pembuatan dokumen otomatis di latar belakang.',
      en: 'An online village letter service for five roles: residents, neighborhood heads (RT and RW), admins, and the village head. I built the backend: the REST API, PostgreSQL database, JWT and email OTP authentication, multi-level approvals, and automatic document generation in the background.',
    },
    stack: ['Python', 'Django REST Framework', 'PostgreSQL', 'JWT', 'Email OTP', 'Redis', 'Celery', 'LibreOffice', 'Docker Compose', 'Nginx', 'Prometheus'],
    frontendStack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4'],
    cover: '01-dashboard-warga',
    links: [
      { label: { id: 'Backend monolith', en: 'Monolith backend' }, href: 'https://github.com/naufalizzuddin/dekstra-monolithic' },
      { label: { id: 'Backend microservice', en: 'Microservice backend' }, href: 'https://github.com/naufalizzuddin/dekstra-microservice-async' },
      { label: { id: 'Frontend (tim)', en: 'Frontend (team)' }, href: 'https://github.com/naufalizzuddin/dekstra-web' },
    ],
    contribution: [
      { id: 'Merancang model data PostgreSQL: wilayah RT/RW, kartu keluarga, penduduk, akun, jenis surat, pengajuan, dan riwayat persetujuan.', en: 'Designed the PostgreSQL data model: RT/RW areas, family cards, residents, accounts, letter types, requests, and approval history.' },
      { id: 'Membangun REST API dengan Django REST Framework untuk registrasi, verifikasi akun, pengajuan, unggah berkas, persetujuan, riwayat, profil, dashboard, dan notifikasi.', en: 'Built the REST API with Django REST Framework for registration, account verification, requests, file uploads, approvals, history, profiles, dashboards, and notifications.' },
      { id: 'Autentikasi JWT dengan OTP email untuk login dan reset kata sandi, serta izin per peran di setiap tahap persetujuan.', en: 'JWT authentication with email OTP for login and password reset, plus per-role permissions at every approval stage.' },
      { id: 'Pembuatan dokumen di latar belakang dengan Celery dan Redis dari 19 template DOCX/XLSX, lengkap dengan QR dan konversi PDF lewat LibreOffice.', en: 'Background document generation with Celery and Redis from 19 DOCX/XLSX templates, including QR codes and PDF conversion via LibreOffice.' },
      { id: 'Dua versi backend dengan fitur yang sama: monolith dan microservice di balik Nginx gateway, keduanya dijalankan dengan Docker Compose dan dipantau Prometheus.', en: 'Two backends with the same features: a monolith and microservices behind an Nginx gateway, both run with Docker Compose and monitored with Prometheus.' },
    ],
    teamNote: {
      id: 'Antarmuka web (Next.js) dikembangkan oleh rekan tim capstone dan memakai API yang saya bangun. Screenshot di bawah berasal dari antarmuka tersebut.',
      en: 'The web interface (Next.js) was built by my capstone teammate and runs on the API I built. The screenshots below come from that interface.',
    },
    gallery: [
      {
        id: 'warga',
        title: { id: 'Warga', en: 'Residents' },
        shots: [
          ['01-dashboard-warga', { id: 'Dashboard warga', en: 'Resident dashboard' }, { id: 'Daftar pengajuan aktif dengan nomor permohonan dan status setiap tahap (menunggu verifikasi RT, RW, atau admin). Status ini berasal dari alur persetujuan di backend.', en: 'Active requests with their request number and the status of each stage (waiting for RT, RW, or admin verification). These statuses come from the approval workflow in the backend.' }],
          ['02-pengajuan-baru', { id: 'Pengajuan surat baru', en: 'New letter request' }, { id: 'Warga memilih jenis surat dari layanan umum atau kependudukan. Daftar jenis surat, deskripsi, dan persyaratannya disediakan oleh API.', en: 'Residents pick a letter type from general or civil-registry services. The letter types, descriptions, and requirements are served by the API.' }],
        ],
      },
      {
        id: 'petugas',
        title: { id: 'Petugas RT', en: 'RT officers' },
        shots: [
          ['03-verifikasi-surat', { id: 'Surat perlu verifikasi', en: 'Letters awaiting verification' }, { id: 'RT hanya melihat pengajuan dari wilayahnya yang sedang menunggu keputusannya. Penyaringan per wilayah dan per tahap dilakukan di backend.', en: 'An RT officer only sees requests from their own area that are waiting for their decision. Filtering by area and stage happens in the backend.' }],
          ['04-dashboard-rt', { id: 'Dashboard RT', en: 'RT dashboard' }, { id: 'Jumlah warga, pengajuan yang menunggu, progres surat di setiap tahap, dan grafik pengajuan tujuh hari terakhir, dihitung oleh endpoint dashboard.', en: 'Resident count, pending requests, progress at each stage, and a seven-day request chart, all computed by the dashboard endpoint.' }],
        ],
      },
    ],
    flow: [
      { id: 'Warga mendaftar dengan NIK, lalu akunnya diverifikasi petugas. Login memakai kata sandi dan OTP email.', en: 'Residents register with their national ID number (NIK), and staff verify the account. Login uses a password plus an email OTP.' },
      { id: 'Warga memilih jenis surat, mengisi formulir, dan mengunggah persyaratan.', en: 'Residents choose a letter type, fill in the form, and upload the requirements.' },
      { id: 'Pengajuan disetujui berurutan: RT → RW → admin → kepala desa. Setiap keputusan tercatat di riwayat.', en: 'The request is approved in order: RT → RW → admin → village head. Every decision is recorded in the history.' },
      { id: 'Setelah disetujui, worker Celery membuat dokumen dari template, menambahkan QR, dan mengubahnya ke PDF.', en: 'Once approved, a Celery worker generates the document from its template, adds a QR code, and converts it to PDF.' },
      { id: 'Warga menerima notifikasi dan mengunduh surat lewat tautan bertoken.', en: 'The resident gets a notification and downloads the letter through a tokenized link.' },
    ],
    architecture: [
      {
        title: 'Monolith',
        text: { id: 'Satu aplikasi Django dengan Celery worker dan beat. PostgreSQL menyimpan data, Redis menjadi broker antrean.', en: 'A single Django app with a Celery worker and beat. PostgreSQL stores the data and Redis is the queue broker.' },
        nodes: ['Django REST API', 'Celery worker + beat', 'PostgreSQL', 'Redis'],
      },
      {
        title: 'Microservice',
        text: { id: 'Nginx gateway meneruskan request ke layanan User, Document, Approval, dan Reporting. Worker terpisah menangani OTP, dokumen, notifikasi, dan pembaruan dashboard lewat event.', en: 'An Nginx gateway routes requests to the User, Document, Approval, and Reporting services. Separate workers handle OTP, documents, notifications, and dashboard updates through events.' },
        nodes: ['Nginx gateway', 'User · Document · Approval · Reporting', { id: '3 database PostgreSQL', en: '3 PostgreSQL databases' }, { id: '4 antrean Celery', en: '4 Celery queues' }],
      },
    ],
  },

  {
    slug: 'arsipal',
    name: 'Arsipal',
    title: { id: 'Arsipal – Arsip Surat Dinas', en: 'Arsipal – Official Letter Archive' },
    kicker: { id: 'Magang', en: 'Internship' },
    period: { id: 'Jan – Mar 2025', en: 'Jan – Mar 2025' },
    role: { id: 'Software Developer Intern (fullstack)', en: 'Software Developer Intern (fullstack)' },
    context: { id: 'Kantor Kecamatan Banyumanik, Semarang', en: 'Banyumanik District Office, Semarang' },
    summary: {
      id: 'Aplikasi pengarsipan surat dinas PDF. Saat PDF diunggah, nomor, sifat, perihal, klasifikasi, dan tanggal surat dibaca otomatis dari kepala surat, dan seluruh teksnya bisa dicari.',
      en: 'An archive for official letters in PDF. When a PDF is uploaded, the letter number, urgency, subject, classification, and date are read automatically from the letterhead, and the full text becomes searchable.',
    },
    stack: ['Python 3.12', 'Django 5.2 LTS', 'SQLite (WAL)', 'pypdf', 'openpyxl', 'Gunicorn', 'WhiteNoise', 'Docker Compose', 'GitHub Actions'],
    cover: '02-dashboard',
    links: [{ label: { id: 'Lihat kode', en: 'View code' }, href: 'https://github.com/naufalizzuddin/arsipal' }],
    contribution: [
      { id: 'Membangun seluruh aplikasi: model data, halaman, pencarian, ekspor Excel/CSV, dan dasbor.', en: 'Built the whole application: data model, pages, search, Excel/CSV export, and dashboard.' },
      { id: 'Pembacaan metadata PDF dengan pypdf dan pola kepala surat dinas Indonesia.', en: 'PDF metadata extraction with pypdf based on Indonesian official-letter headers.' },
      { id: 'Antarmuka tanpa framework frontend, dengan mode gelap dan tampilan ponsel.', en: 'A framework-free interface with dark mode and a mobile layout.' },
      { id: '43 test otomatis dan GitHub Actions (ruff, test, build Docker).', en: '43 automated tests and GitHub Actions (ruff, tests, Docker build).' },
    ],
    gallery: [
      {
        id: 'ringkasan',
        title: { id: 'Masuk & ringkasan', en: 'Sign-in & overview' },
        shots: [
          ['01-login', { id: 'Halaman masuk', en: 'Sign-in page' }, { id: 'Foto latar adalah kantor Kecamatan Banyumanik. Login dikunci 15 menit setelah 5 kali gagal. Jika mode demo aktif, akun demo tampil di bawah formulir.', en: 'The background photo shows the Banyumanik district office. Sign-in locks for 15 minutes after 5 failed attempts. In demo mode, the demo account is shown below the form.' }],
          ['02-dashboard', { id: 'Dashboard', en: 'Dashboard' }, { id: 'Jumlah arsip, unggahan hari ini dan bulan ini, isi sampah, grafik surat per bulan, dan proporsi sifat surat. Klik salah satu sifat untuk langsung memfilter daftar dokumen.', en: 'Archive totals, uploads today and this month, trash count, letters per month, and the share of each urgency level. Clicking a level filters the document list.' }],
        ],
      },
      {
        id: 'arsip',
        title: { id: 'Mengelola arsip', en: 'Managing the archive' },
        shots: [
          ['03-dokumen', { id: 'Pencarian dokumen', en: 'Document search' }, { id: 'Satu kotak pencarian untuk nomor, perihal, klasifikasi, dan isi surat. Jika kata hanya ada di isi PDF, potongan kalimatnya ditampilkan dengan kata tersebut ditandai.', en: 'One search box covers number, subject, classification, and letter text. If a word appears only inside the PDF, the matching snippet is shown with the word highlighted.' }],
          ['07-unggah-kosong', { id: 'Unggah dokumen', en: 'Upload a document' }, { id: 'Petugas memilih atau menyeret file PDF. Ukuran maksimal 20 MB dan isi file diperiksa, bukan hanya ekstensinya.', en: 'Staff pick or drag in a PDF. Files are limited to 20 MB and the content is checked, not just the extension.' }],
          ['08-unggah-terisi', { id: 'Metadata terisi otomatis', en: 'Metadata filled in automatically' }, { id: 'PDF tampil di kiri, dan kolom di kanan terisi dari kepala surat. Kolom yang terisi otomatis diberi warna supaya mudah diperiksa, dan isian yang sudah diketik petugas tidak ditimpa.', en: 'The PDF is shown on the left and the fields on the right are filled from the letterhead. Auto-filled fields are highlighted so they are easy to check, and anything staff already typed is never overwritten.' }],
          ['09-ubah-dokumen', { id: 'Ubah dokumen', en: 'Edit a document' }, { id: 'Metadata bisa diperbaiki dan file PDF bisa diganti tanpa membuat arsip baru. Tombol pindah ke sampah ada di bawah halaman.', en: 'Metadata can be corrected and the PDF replaced without creating a new record. The move-to-trash button sits at the bottom of the page.' }],
          ['10-sampah', { id: 'Sampah', en: 'Trash' }, { id: 'Dokumen yang dihapus masuk ke sampah lebih dulu dan masih bisa dipulihkan. Hapus permanen hanya bisa dilakukan admin.', en: 'Deleted documents go to the trash first and can still be restored. Only admins can delete permanently.' }],
        ],
      },
      {
        id: 'jejak',
        title: { id: 'Jejak & keamanan', en: 'Audit trail & security' },
        shots: [
          ['06-aktivitas', { id: 'Log aktivitas', en: 'Activity log' }, { id: 'Setiap unggah, ubah, pindah ke sampah, pulihkan, dan hapus permanen dicatat beserta pelakunya. Catatan tetap ada walaupun dokumennya sudah dihapus.', en: 'Every upload, edit, move to trash, restore, and permanent delete is logged with who did it. Entries remain even after the document is deleted.' }],
          ['11-riwayat-masuk', { id: 'Riwayat masuk', en: 'Sign-in history' }, { id: 'Waktu login, alamat IP, dan perangkat. Petugas melihat riwayatnya sendiri, admin bisa melihat semua akun.', en: 'Sign-in time, IP address, and device. Staff see their own history; admins can see every account.' }],
        ],
      },
      {
        id: 'tampilan',
        title: { id: 'Mode gelap & ponsel', en: 'Dark mode & mobile' },
        shots: [
          ['04-dashboard-gelap', { id: 'Mode gelap', en: 'Dark mode' }, { id: 'Tema mengikuti pengaturan perangkat dan bisa diganti lewat tombol Tema.', en: 'The theme follows the device setting and can be switched with the Theme button.' }],
          ['05-ponsel', { id: 'Tampilan ponsel', en: 'Mobile layout' }, { id: 'Di layar kecil, tabel berubah menjadi kartu agar tetap terbaca.', en: 'On small screens, tables turn into cards so they stay readable.' }],
        ],
      },
    ],
    flow: [
      { id: 'Petugas membuka Unggah dokumen lalu memilih atau menyeret file PDF.', en: 'Staff open Upload document and pick or drag in a PDF.' },
      { id: 'PDF langsung tampil, sementara server membaca teks dua halaman pertama.', en: 'The PDF is shown right away while the server reads the text of the first two pages.' },
      { id: 'Kolom yang masih kosong terisi otomatis dan diberi warna untuk diperiksa.', en: 'Empty fields are filled automatically and highlighted for review.' },
      { id: 'Setelah disimpan, seluruh teks PDF disimpan untuk pencarian dan aktivitasnya tercatat di log.', en: 'On save, the full PDF text is stored for search and the action is logged.' },
    ],
  },

  {
    slug: 'perpusku',
    name: 'Perpusku',
    title: { id: 'Perpusku – Sistem Perpustakaan Sekolah', en: 'Perpusku – School Library System' },
    kicker: { id: 'Proyek pribadi', en: 'Personal project' },
    period: { id: '2024', en: '2024' },
    role: { id: 'Fullstack Developer', en: 'Fullstack Developer' },
    context: { id: 'Aplikasi perpustakaan sekolah yang dibangun dengan fokus pada keamanan', en: 'A school library app built with a focus on security' },
    summary: {
      id: 'Aplikasi perpustakaan sekolah. Petugas mengelola koleksi, anggota, dan sirkulasi (pinjam, kembali, denda). Siswa mencari buku, mengajukan pinjaman, dan memantau tanggal kembali.',
      en: 'A school library application. Librarians manage the collection, members, and circulation (loans, returns, fines). Students search the catalog, request loans, and track due dates.',
    },
    stack: ['PHP 8.2', 'MariaDB 10.11', 'PDO', 'GD / WebP', 'Apache', 'Docker Compose', 'GitHub Actions'],
    cover: '02-dashboard',
    links: [{ label: { id: 'Lihat kode', en: 'View code' }, href: 'https://github.com/naufalizzuddin/library-management-system' }],
    contribution: [
      { id: 'Skema MariaDB dengan foreign key, UNIQUE, CHECK, dan index untuk setiap daftar.', en: 'A MariaDB schema with foreign keys, UNIQUE and CHECK constraints, and indexes for every list.' },
      { id: 'Aturan peminjaman: maksimal 3 buku aktif, siswa terlambat tidak bisa meminjam lagi, dan denda per hari.', en: 'Loan rules: at most 3 active books, students with overdue books cannot borrow, and daily fines.' },
      { id: 'CSS dan JavaScript buatan sendiri tanpa framework, hanya ±9 KB dan ±2 KB setelah kompresi.', en: 'Hand-written CSS and JavaScript with no framework, only ~9 KB and ~2 KB compressed.' },
      { id: '41 test otomatis, termasuk percobaan SQL injection, XSS, dan upload file berbahaya, dijalankan di GitHub Actions.', en: '41 automated tests, including SQL injection, XSS, and malicious-upload attempts, run on GitHub Actions.' },
    ],
    gallery: [
      {
        id: 'umum',
        title: { id: 'Halaman umum', en: 'Shared pages' },
        shots: [
          ['01-masuk', { id: 'Masuk', en: 'Sign in' }, { id: 'Satu halaman untuk petugas dan siswa. Jika mode demo aktif, tombol akun demo muncul di bawah formulir.', en: 'One page for librarians and students. In demo mode, demo-account buttons appear below the form.' }],
          ['08-daftar', { id: 'Daftar', en: 'Register' }, { id: 'Siswa membuat akun sendiri. Akun baru berstatus menunggu sampai disetujui petugas, jadi orang luar tidak bisa langsung meminjam.', en: 'Students create their own accounts. New accounts stay pending until a librarian approves them, so outsiders cannot borrow right away.' }],
          ['16-akun', { id: 'Akun', en: 'Account' }, { id: 'Petugas dan siswa bisa mengganti kata sandi. Kata sandi lama wajib diisi dan kata sandi baru minimal 8 karakter.', en: 'Librarians and students can change their password. The current password is required and the new one needs at least 8 characters.' }],
        ],
      },
      {
        id: 'petugas',
        title: { id: 'Petugas', en: 'Librarians' },
        shots: [
          ['02-dashboard', { id: 'Dashboard', en: 'Dashboard' }, { id: 'Jumlah koleksi, pinjaman aktif, keterlambatan, dan anggota. Grafik 12 bulan digambar sebagai punggung buku di rak, disertai buku terlambat dengan tombol Ingatkan, buku terpopuler, dan aktivitas terbaru.', en: 'Collection size, active loans, overdue loans, and members. The 12-month chart is drawn as book spines on a shelf, alongside overdue books with a Remind button, popular titles, and recent activity.' }],
          ['09-koleksi', { id: 'Koleksi buku', en: 'Book collection' }, { id: 'Cari berdasarkan judul, penulis, penerbit, atau ISBN, lalu saring per kategori. Kolom Tersedia menunjukkan stok yang bisa dipinjam (merah jika habis), dan tombol Pinjamkan langsung membuka slip peminjaman.', en: 'Search by title, author, publisher, or ISBN, then filter by category. The Available column shows lendable stock (red when none is left), and Lend opens a loan slip for that book.' }],
          ['10-detail-buku', { id: 'Detail buku', en: 'Book details' }, { id: 'Data buku, ketersediaan, dan riwayat peminjaman per buku lengkap dengan statusnya.', en: 'Book details, availability, and the full loan history of that book with statuses.' }],
          ['11-tambah-buku', { id: 'Tambah buku', en: 'Add a book' }, { id: 'Sampul opsional. Gambar diunggah dipotong 2:3 dan disimpan ulang sebagai WebP di luar folder publik. Tanpa gambar, sampul dibuat dari judul dan penulis.', en: 'Covers are optional. Uploaded images are cropped to 2:3 and re-encoded as WebP outside the public folder. Without an image, a cover is generated from the title and author.' }],
          ['12-anggota', { id: 'Anggota', en: 'Members' }, { id: 'Tab Semua, Menunggu, Aktif, dan Nonaktif. Pendaftar baru disetujui atau ditolak di sini, dan jumlah pinjaman aktif serta keterlambatan tiap siswa terlihat.', en: 'All, Pending, Active, and Inactive tabs. New sign-ups are approved or rejected here, and each student’s active and overdue loans are visible.' }],
          ['03-peminjaman', { id: 'Peminjaman', en: 'Loans' }, { id: 'Tab per status seperti laci katalog. Baris terlambat diberi garis merah dan perkiraan dendanya langsung terlihat. Pengembalian dikonfirmasi lewat dialog yang menyebutkan dendanya.', en: 'Status tabs like catalog drawers. Overdue rows get a red rule with the estimated fine. Returns are confirmed in a dialog that states the fine.' }],
          ['13-catat-peminjaman', { id: 'Catat peminjaman', en: 'Record a loan' }, { id: 'Untuk siswa yang datang langsung. Jatuh tempo otomatis 7 hari, dan aturan pinjam ditampilkan di samping slip.', en: 'For walk-in students. The due date defaults to 7 days, and the loan rules are shown next to the slip.' }],
          ['14-pesan', { id: 'Pesan', en: 'Messages' }, { id: 'Petugas mengirim pesan ke siswa tertentu dan bisa melihat apakah pesan sudah dibaca. Pengingat jatuh tempo ikut masuk ke daftar ini.', en: 'Librarians message individual students and can see whether each message was read. Due-date reminders appear here too.' }],
          ['15-aktivitas', { id: 'Log aktivitas', en: 'Activity log' }, { id: 'Setiap peminjaman, pengembalian, perubahan buku, dan persetujuan akun dicatat bersama pelaku dan waktunya.', en: 'Every loan, return, book change, and account approval is logged with who did it and when.' }],
        ],
      },
      {
        id: 'siswa',
        title: { id: 'Siswa', en: 'Students' },
        shots: [
          ['04-katalog', { id: 'Katalog', en: 'Catalog' }, { id: 'Buku tanpa foto sampul mendapat sampul buatan. Tombol berubah sesuai keadaan: Ajukan, Sudah diajukan, Stok habis, atau Batas pinjam penuh.', en: 'Books without a cover photo get a generated cover. The button adapts: Request, Requested, Out of stock, or Loan limit reached.' }],
          ['05-pinjaman-saya', { id: 'Pinjaman saya', en: 'My loans' }, { id: 'Setiap pinjaman tampil sebagai slip tanggal kembali dengan hitung mundur, lalu berubah merah dan menampilkan denda jika terlambat.', en: 'Each loan appears as a due-date slip with a countdown, turning red with the fine once overdue.' }],
          ['17-kotak-masuk', { id: 'Kotak masuk', en: 'Inbox' }, { id: 'Pesan dan pengingat dari petugas. Pesan yang belum dibaca diberi tanda Baru.', en: 'Messages and reminders from librarians. Unread messages are marked New.' }],
        ],
      },
      {
        id: 'tampilan',
        title: { id: 'Mode gelap & ponsel', en: 'Dark mode & mobile' },
        shots: [
          ['06-dashboard-gelap', { id: 'Mode gelap', en: 'Dark mode' }, { id: 'Tema mengikuti pengaturan perangkat dan bisa diganti lewat tombol matahari/bulan.', en: 'The theme follows the device setting and can be switched with the sun/moon button.' }],
          ['07-ponsel', { id: 'Tampilan ponsel', en: 'Mobile layout' }, { id: 'Di layar kecil, tabel berubah menjadi kartu.', en: 'On small screens, tables turn into cards.' }],
        ],
      },
    ],
    flow: [
      { id: 'Siswa mendaftar, lalu akunnya disetujui petugas di menu Anggota.', en: 'A student registers and a librarian approves the account under Members.' },
      { id: 'Siswa menekan Ajukan di katalog. Satu eksemplar langsung disisihkan.', en: 'The student taps Request in the catalog, and one copy is set aside immediately.' },
      { id: 'Petugas menyerahkan buku dari tab Pengajuan. Jatuh tempo otomatis 7 hari.', en: 'The librarian hands over the book from the Requests tab. The due date defaults to 7 days.' },
      { id: 'Saat buku kembali, petugas menekan Kembalikan dan denda keterlambatan dicatat.', en: 'When the book comes back, the librarian taps Return and any late fine is recorded.' },
    ],
  },
];
