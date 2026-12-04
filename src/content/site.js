// Site-wide settings. SITE_URL is the production domain;
// it is used for canonical links, hreflang, Open Graph, and the sitemap.
export const SITE_URL = 'https://naufalizzuddin.vercel.app';

export const person = {
  name: 'Naufal Izzuddin Taufik',
  email: 'naufalizzuddin134@gmail.com',
  github: 'https://github.com/naufalizzuddin',
  linkedin: 'https://www.linkedin.com/in/naufal-izzuddin-taufik-b5b931225/',
  cv: '/CV_Naufal_Izzuddin_Taufik.pdf',
  photo: '/images/naufal.jpg',
  location: { id: 'Purwokerto, Jawa Tengah', en: 'Purwokerto, Central Java' },
  university: { id: 'Universitas Diponegoro', en: 'Diponegoro University' },
};

export const languages = ['id', 'en'];

/** URL paths for every page in both languages. */
export const paths = {
  home: { id: '/', en: '/en/' },
  project: (slug) => ({ id: `/proyek/${slug}/`, en: `/en/projects/${slug}/` }),
};

/** Interface text that is not part of a specific section. */
export const ui = {
  skip: { id: 'Lewati ke konten utama', en: 'Skip to main content' },
  navLabel: { id: 'Navigasi utama', en: 'Main navigation' },
  mobileNavLabel: { id: 'Navigasi seluler', en: 'Mobile navigation' },
  openMenu: { id: 'Buka navigasi', en: 'Open navigation' },
  closeMenu: { id: 'Tutup navigasi', en: 'Close navigation' },
  toLight: { id: 'Aktifkan tema terang', en: 'Switch to light theme' },
  toDark: { id: 'Aktifkan tema gelap', en: 'Switch to dark theme' },
  langLabel: { id: 'Pilih bahasa', en: 'Choose language' },
  newTab: { id: 'tab baru', en: 'new tab' },
  nav: [
    ['about', { id: 'Tentang', en: 'About' }],
    ['skills', { id: 'Keahlian', en: 'Skills' }],
    ['projects', { id: 'Proyek', en: 'Projects' }],
    ['experience', { id: 'Pengalaman', en: 'Experience' }],
    ['education', { id: 'Pendidikan', en: 'Education' }],
    ['contact', { id: 'Kontak', en: 'Contact' }],
  ],
  footerNote: { id: 'Dibuat dengan Vite dan Tailwind CSS.', en: 'Built with Vite and Tailwind CSS.' },
  lightbox: {
    close: { id: 'Tutup', en: 'Close' },
    prev: { id: 'Gambar sebelumnya', en: 'Previous image' },
    next: { id: 'Gambar berikutnya', en: 'Next image' },
    of: { id: 'dari', en: 'of' },
  },
};

export const meta = {
  home: {
    title: { id: 'Naufal Izzuddin Taufik | Security-minded Fullstack Developer', en: 'Naufal Izzuddin Taufik | Security-minded Fullstack Developer' },
    description: {
      id: 'Portofolio Naufal Izzuddin Taufik, lulusan Teknik Komputer UNDIP. Proyek Dekstra, Arsipal, dan Perpusku lengkap dengan tampilan halamannya, serta sertifikat web, jaringan, keamanan siber, dan data.',
      en: 'Portfolio of Naufal Izzuddin Taufik, a Computer Engineering graduate from Diponegoro University. Case studies of Dekstra, Arsipal, and Perpusku with page-by-page screenshots, plus certificates in web, networking, cybersecurity, and data.',
    },
  },
};
