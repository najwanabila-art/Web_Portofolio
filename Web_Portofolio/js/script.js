/* =====================================================
   script.js  -  Interaksi & logika halaman portofolio
   ===================================================== */

/* ===== DATA ===== */
const skills = [
  { name: 'Python',              icon: 'bi-filetype-py',   desc: 'Pemrograman untuk pengolahan data dan otomasi tugas' },
  { name: 'MySQL',               icon: 'bi-database',      desc: 'Membuat query untuk mengelola dan menganalisis data' },
  { name: 'HTML & CSS',          icon: 'bi-code-slash',    desc: 'Membangun halaman web yang rapi dan responsif' },
  { name: 'Microsoft Excel',     icon: 'bi-filetype-xlsx', desc: 'Pengolahan data, rumus, dan penyajian laporan' },
  { name: 'Database Management', icon: 'bi-hdd-stack',     desc: 'Merancang dan mengelola struktur basis data' },
  { name: 'Problem Solving',     icon: 'bi-puzzle',        desc: 'Menganalisis masalah dan mencari solusi yang efektif' }
];

const projects = [
  {
    title: 'Perpustakaan Digital',
    desc: 'Aplikasi mobile berbasis Flutter untuk melihat katalog buku dan mengelola peminjaman secara digital.',
    cat: 'app',
    icon: 'bi-book',
    color: 'linear-gradient(135deg,#561229,#8f2a4a)',
    tech: ['Flutter', 'Dart'],
    links: { demo: 'https://najwanabila-art.github.io/perpustakaan_digital/' }
  },
  {
    title: 'Pusat Informasi Pariwisata Daerah',
    desc: 'Website informasi destinasi wisata daerah, dibuat sebagai tugas UTS Pemrograman Web 1.',
    cat: 'web',
    icon: 'bi-geo-alt',
    color: 'linear-gradient(135deg,#3b0d1c,#6e2236)',
    tech: ['HTML', 'CSS', 'JavaScript'],
    links: { demo: 'projects/Folder_UTS/index.html' }
  },
  {
    title: 'Portofolio WordPress',
    desc: 'Portofolio pribadi yang dibuat dengan WordPress dan sudah online menggunakan hosting.',
    cat: 'wordpress',
    icon: 'bi-wordpress',
    color: 'linear-gradient(135deg,#7a1f3d,#b04565)',
    tech: ['WordPress', 'Hosting'],
    preview: false, // WordPress.com melarang ditampilkan di iframe
    links: { wordpress: 'https://najwanabilablog.wordpress.com/portfolio/' }
  },
  {
    title: 'Website Pendaftaran Mahasiswa',
    desc: 'Website pendaftaran mahasiswa baru dengan formulir yang tervalidasi, tugas Pertemuan 8 Pemrograman Web 1.',
    cat: 'web',
    icon: 'bi-person-plus',
    color: 'linear-gradient(135deg,#8a3b2e,#c2674f)',
    tech: ['HTML', 'CSS', 'JavaScript'],
    links: { demo: 'projects/Pertemuan8_bikinblog/index.html' }
  },
  {
    title: 'Informasi dan Pendaftaran Kegiatan Mahasiswa',
    desc: 'Website informasi kegiatan kampus beserta pendaftarannya, tugas Pertemuan 9 Pemrograman Web 1.',
    cat: 'web',
    icon: 'bi-calendar-event',
    color: 'linear-gradient(135deg,#4a2a33,#8a5a66)',
    tech: ['HTML', 'CSS', 'Bootstrap'],
    links: { demo: 'projects/Pertemuan9_profil/profil.html' }
  },
  {
    title: 'E-commerce Shopshop',
    desc: 'Toko online dengan katalog pakaian, dibuat sebagai tugas Pertemuan 11 Pemrograman Web 1.',
    cat: 'web',
    icon: 'bi-bag',
    color: 'linear-gradient(135deg,#6e2236,#a8475e)',
    tech: ['HTML', 'CSS', 'JavaScript'],
    links: { demo: 'projects/Pertemuan11_/index.html' }
  }
];

/* ===== RENDER SKILLS ===== */
document.getElementById('skillList').innerHTML = skills.map(s => `
  <div class="col-12 col-sm-6 col-lg-4">
    <div class="card-custom skill-card">
      <div class="icon-box"><i class="bi ${s.icon}"></i></div>
      <h3 class="h5 mt-3 mb-1">${s.name}</h3>
      <p class="text-muted-custom small mb-0">${s.desc}</p>
    </div>
  </div>`).join('');

/* ===== RENDER PROJECTS ===== */
function linkButton(href, icon, label, style) {
  if (!href) return '';
  return `<a href="${href}" target="_blank" rel="noopener" class="btn btn-sm ${style}">
            <i class="bi ${icon}"></i> ${label}</a>`;
}

function renderProjects(filter = 'all') {
  const list = projects.filter(p => filter === 'all' || p.cat === filter);
  document.getElementById('projectList').innerHTML = list.map(p => {
    const main = p.links.demo || p.links.wordpress || p.links.github || '#';
    return `
    <div class="col-md-6 col-lg-4">
      <div class="card-custom project-card">
        <a href="${main}" target="_blank" rel="noopener" class="project-thumb"
           style="background:${p.color}" aria-label="Buka proyek ${p.title}">
          <i class="bi ${p.icon}"></i>
          ${p.image ? `<img src="${p.image}" alt="Tampilan ${p.title}" loading="lazy" onerror="this.remove()">` : ''}
          ${(!p.image && p.preview !== false && main !== '#')
            ? `<iframe class="thumb-frame" src="${main}" title="Cuplikan ${p.title}" loading="lazy"
                       tabindex="-1" scrolling="no" aria-hidden="true"
                       onload="this.classList.add('loaded')"></iframe>` : ''}
        </a>
        <div class="p-4">
          <h3 class="h5">${p.title}</h3>
          <p class="text-muted-custom">${p.desc}</p>
          <div class="mb-3 d-flex flex-wrap gap-1">
            ${p.tech.map(t => `<span class="badge badge-tech">${t}</span>`).join('')}
          </div>
          <div class="d-flex flex-wrap gap-2">
            ${linkButton(p.links.demo, 'bi-box-arrow-up-right', 'Buka Proyek', 'btn-primary-custom')}
            ${linkButton(p.links.wordpress, 'bi-wordpress', 'Kunjungi Website', 'btn-primary-custom')}
            ${linkButton(p.links.github, 'bi-github', 'GitHub', 'btn-outline-custom')}
          </div>
        </div>
      </div>
    </div>`;
  }).join('');
  fitPreviews();
}
/* Skala iframe: halaman dirender selebar 1280px lalu diperkecil agar muat di kartu */
const FRAME_W = 1280;
function fitPreviews() {
  document.querySelectorAll('.project-thumb').forEach(th => {
    const f = th.querySelector('.thumb-frame');
    if (!f) return;
    const k = th.clientWidth / FRAME_W;
    f.style.width = FRAME_W + 'px';
    f.style.height = (th.clientHeight / k) + 'px';
    f.style.transform = `scale(${k})`;
  });
}
window.addEventListener('resize', fitPreviews);

renderProjects();

document.getElementById('filterBtns').addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;
  document.querySelectorAll('#filterBtns button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProjects(btn.dataset.filter);
});

/* ===== EFEK MENGETIK ===== */
const roles = ['Web Portofolio', 'Mahasiswa IT', 'Data Analytics Enthusiast'];
let r = 0, c = 0, deleting = false;
const typingEl = document.getElementById('typing');
(function type() {
  const word = roles[r];
  typingEl.textContent = word.substring(0, c);
  if (!deleting && c < word.length) c++;
  else if (!deleting) { deleting = true; return setTimeout(type, 1200); }
  else if (c > 0) c--;
  else { deleting = false; r = (r + 1) % roles.length; }
  setTimeout(type, deleting ? 50 : 110);
})();

/* ===== NAVBAR AKTIF (SCROLL SPY) + TOMBOL KE ATAS ===== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  let current = 'home';
  sections.forEach(sec => { if (window.scrollY >= sec.offsetTop - 130) current = sec.id; });
  navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
  toTop.style.display = window.scrollY > 400 ? 'block' : 'none';
});
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Tutup menu mobile setelah klik link
navLinks.forEach(l => l.addEventListener('click', () => {
  const menu = document.getElementById('menu');
  if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));

/* ===== VALIDASI FORM KONTAK ===== */
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const form = e.target;
  const alertBox = document.getElementById('formAlert');
  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    alertBox.classList.add('d-none');
    return;
  }
  form.reset();
  form.classList.remove('was-validated');
  alertBox.classList.remove('d-none');
  setTimeout(() => alertBox.classList.add('d-none'), 4000);
});

/* ===== TAHUN FOOTER ===== */
document.getElementById('year').textContent = new Date().getFullYear();
