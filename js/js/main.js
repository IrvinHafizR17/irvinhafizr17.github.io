'use strict';

/**
 * Data detail proyek untuk modal interaktif.
 */
const PROJECTS_DATA = {
  satudata: {
    category: 'Web App · Magang Diskominfo Banten',
    title: 'Validator Metadata — Satu Data Banten',
    summary: 'Aplikasi web internal untuk memvalidasi penulisan judul dataset dan menstandarkan format URL pada portal Satu Data Provinsi Banten.',
    solution: 'Mengatasi inkonsistensi kapitalisasi pada ratusan judul dataset menggunakan validasi berbasis Regular Expression (Regex) serta menghasilkan slug URL otomatis sesuai standar CKAN.',
    tags: ['Laravel', 'PHP', 'JavaScript', 'MySQL', 'Regex', 'CKAN'],
    repo: 'https://github.com/irvinhafizr17'   
  },
  siakad: {
    category: 'Web App · Full-Stack',
    title: 'SIAKAD Mini — Manajemen Akademik',
    summary: 'Aplikasi berbasis web untuk mengelola data mahasiswa, dosen, pengisian Kartu Rencana Studi (KRS), dan penilaian semester.',
    solution: 'Merancang skema relasi basis data MySQL yang ternormalisasi untuk mencegah bentrok jadwal kuliah serta menerapkan autentikasi multi-role untuk admin, dosen, dan mahasiswa.',
    tags: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Blade'],
    repo: 'https://github.com/irvinhafizr17'
  },
  bantenhub: {
    category: 'Backend & API',
    title: 'BantenHub — Layanan REST API',
    summary: 'Layanan backend RESTful API untuk menyediakan dan menyinkronkan data fasilitas publik antar sistem klien.',
    solution: 'Membangun endpoint terstandar dengan pagination, rate limiting, validasi input ketat, dan autentikasi berbasis token agar integrasi sistem berjalan aman dan cepat.',
    tags: ['Laravel', 'REST API', 'PHP', 'MySQL', 'JSON'],
    repo: 'https://github.com/irvinhafizr17'
  },
  pydata: {
    category: 'Python · Data Processing',
    title: 'PyData Cleaner — Otomasi Dataset',
    summary: 'Alat bantu berbasis Python untuk mempercepat pembersihan dan pengecekan kualitas data mentah sebelum diunggah ke database.',
    solution: 'Mengotomatiskan deteksi baris kosong, duplikasi entri, serta penyeragaman format huruf dan tanggal pada ratusan baris file CSV/Excel dalam hitungan detik.',
    tags: ['Python', 'Pandas', 'Regex', 'CSV'],
    repo: 'https://github.com/irvinhafizr17'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initYear();
  initThemeToggle();
  initAccentSwitcher();
  initLiveClock();
  initTiltCard();
  initMobileDrawer();
  initProjectFilters();
  initModals();
  initCommandPalette();
  initContactActions();
  initScrollReveal();
  initActiveNavTracking();
  initScrollProgress();
  initSpotlightCards();
  initMetricCounters();
  initCursorAura();
  initRotatingRole();
  initHeroCanvas();
});

function initYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
}

function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) toggleBtn.addEventListener('click', toggleTheme);
}

function initAccentSwitcher() {
  const swatches = document.querySelectorAll('[data-set-accent]');
  if (!swatches.length) return;

  const currentAccent = document.documentElement.getAttribute('data-accent') || 'indigo';
  swatches.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.setAccent === currentAccent);
    btn.addEventListener('click', () => {
      const next = btn.dataset.setAccent;
      document.documentElement.setAttribute('data-accent', next);
      localStorage.setItem('portfolio-accent', next);
      swatches.forEach((item) => item.classList.toggle('active', item === btn));
    });
  });
}

function initLiveClock() {
  const clockEl = document.getElementById('live-clock');
  if (!clockEl) return;

  const updateClock = () => {
    const now = new Date();
    const formatted = new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(now);
    clockEl.textContent = `WIB ${formatted}`;
  };

  updateClock();
  setInterval(updateClock, 30000);
}

function initTiltCard() {
  const card = document.getElementById('tilt-card');
  if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  card.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg)`;
  });

  card.addEventListener('pointerleave', () => {
    card.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });
}

function initMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const openBtn = document.getElementById('menu-toggle');
  const closeBtn = document.getElementById('menu-close');
  if (!drawer || !openBtn || !closeBtn) return;

  const setOpen = (isOpen) => {
    drawer.classList.toggle('open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));
    openBtn.setAttribute('aria-expanded', String(isOpen));
  };

  openBtn.addEventListener('click', () => setOpen(true));
  closeBtn.addEventListener('click', () => setOpen(false));

  drawer.addEventListener('click', (event) => {
    if (event.target === drawer || event.target.closest('.mobile-nav-link, [data-open-cv]')) {
      setOpen(false);
    }
  });
}

function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter || 'all';
      filterBtns.forEach((item) => {
        const isActive = item === btn;
        item.classList.toggle('active', isActive);
        item.setAttribute('aria-selected', String(isActive));
      });
      cards.forEach((card) => {
        card.classList.toggle('is-hidden', selected !== 'all' && card.dataset.category !== selected);
      });
    });
  });
}

function openModal(modalEl) {
  if (!modalEl) return;
  modalEl.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal(modalEl) {
  if (!modalEl) return;
  modalEl.hidden = true;
  document.body.style.overflow = '';
}

function initModals() {
  const projectModal = document.getElementById('project-modal');
  const cvModal = document.getElementById('cv-modal');
  const cmdModal = document.getElementById('cmd-modal');
  const printBtn = document.getElementById('print-cv-btn');

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = PROJECTS_DATA[btn.dataset.openProject];
      if (!data || !projectModal) return;

      document.getElementById('modal-project-category').textContent = data.category;
      document.getElementById('modal-project-title').textContent = data.title;
      document.getElementById('modal-project-summary').textContent = data.summary;
      document.getElementById('modal-project-solution').textContent = data.solution;
      document.getElementById('modal-project-repo').href = data.repo;

      const tagsList = document.getElementById('modal-project-tags');
      tagsList.innerHTML = '';
      data.tags.forEach((tag) => {
        const li = document.createElement('li');
        li.textContent = tag;
        tagsList.appendChild(li);
      });

      openModal(projectModal);
    });
  });

  document.querySelectorAll('[data-open-cv]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(cvModal));
  });

  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeModal(document.getElementById(btn.dataset.closeModal));
    });
  });

  [projectModal, cvModal, cmdModal].forEach((modalEl) => {
    if (!modalEl) return;
    modalEl.addEventListener('click', (event) => {
      if (event.target === modalEl) closeModal(modalEl);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal(projectModal);
      closeModal(cvModal);
      closeModal(cmdModal);
    }
  });
}

function initCommandPalette() {
  const cmdModal = document.getElementById('cmd-modal');
  const trigger = document.getElementById('cmd-trigger');
  const cvModal = document.getElementById('cv-modal');
  if (!cmdModal) return;

  if (trigger) {
    trigger.addEventListener('click', () => openModal(cmdModal));
  }

  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (cmdModal.hidden) openModal(cmdModal);
      else closeModal(cmdModal);
    }
  });

  cmdModal.querySelectorAll('[data-cmd-scroll]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.querySelector(btn.dataset.cmdScroll);
      closeModal(cmdModal);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  cmdModal.querySelectorAll('[data-cmd-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.cmdAction;
      closeModal(cmdModal);
      if (action === 'cv') openModal(cvModal);
      if (action === 'theme') toggleTheme();
      if (action === 'copy-email') copyEmailAddress();
    });
  });
}

async function copyEmailAddress() {
  const emailText = document.getElementById('email-text');
  if (!emailText) return;
  const address = emailText.textContent.trim();
  try {
    await navigator.clipboard.writeText(address);
    showToast('Email berhasil disalin ke clipboard!');
  } catch {
    showToast('Salin manual: ' + address);
  }
}

function initContactActions() {
  const copyBtn = document.getElementById('copy-email-btn');
  const form = document.getElementById('contact-form');

  if (copyBtn) {
    copyBtn.addEventListener('click', copyEmailAddress);
  }
  
  if (form) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        showToast('Mohon lengkapi nama, email, dan pesan terlebih dahulu.');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Format alamat email belum valid.');
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.textContent : 'Kirim Pesan';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Mengirim...';
      }

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: '7c68bb78-0d1f-4cbb-a0a5-5f5d7678dca9',
            subject: `Pesan Baru dari Portofolio: ${name}`,
            from_name: 'Website Portofolio Irvin',
            name: name,
            email: email,
            message: message
          })
        });

        const result = await response.json();
        if (result.success) {
          showToast(`Terima kasih, ${name}! Pesan Anda berhasil terkirim.`);
          form.reset();
        } else {
          showToast('Gagal mengirim pesan. Silakan coba lagi.');
        }
      } catch (error) {
        showToast('Terjadi kesalahan jaringan. Periksa koneksi Anda.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  }
}

function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!targets.length || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  targets.forEach((el) => observer.observe(el));
}

function initActiveNavTracking() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  const update = () => {
    const doc = document.documentElement;
    const scrollMax = doc.scrollHeight - window.innerHeight;
    const ratio = scrollMax > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollMax)) : 0;
    bar.style.width = `${(ratio * 100).toFixed(2)}%`;
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

function initSpotlightCards() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    });
  });
}

function initMetricCounters() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length || !('IntersectionObserver' in window)) return;

  const animateCounter = (el) => {
    const target = Number(el.dataset.count) || 0;
    const suffix = el.dataset.suffix || '';
    const duration = 900;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));
}

function initCursorAura() {
  const aura = document.getElementById('cursor-aura');
  if (!aura || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  window.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType === 'touch') return;
      aura.classList.add('active');
      aura.style.transform = `translate3d(${event.clientX - 180}px, ${event.clientY - 180}px, 0)`;
    },
    { passive: true }
  );
}

function initRotatingRole() {
  const roleEl = document.getElementById('rotating-role');
  if (!roleEl) return;

  const roles = [
    'Web Developer',
    'Software Engineer',
  ];
  let idx = 0;

  setInterval(() => {
    roleEl.classList.add('is-fading');
    setTimeout(() => {
      idx = (idx + 1) % roles.length;
      roleEl.textContent = roles[idx];
      roleEl.classList.remove('is-fading');
    }, 240);
  }, 3200);
}

function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  const mouse = { x: -999, y: -999 };

  const getAccentRgb = () => {
    const accent = document.documentElement.getAttribute('data-accent') || 'indigo';
    if (accent === 'emerald') return '16, 185, 129';
    if (accent === 'amber') return '245, 158, 11';
    return '99, 102, 241';
  };

  const resize = () => {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = canvas.width = rect.width;
    height = canvas.height = rect.height;
    const count = Math.min(42, Math.max(18, Math.floor(width / 32)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.6 + 1
    }));
  };

  const heroSection = canvas.parentElement;
  heroSection.addEventListener(
    'pointermove',
    (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    },
    { passive: true }
  );
  heroSection.addEventListener('pointerleave', () => {
    mouse.x = -999;
    mouse.y = -999;
  });

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    const rgb = getAccentRgb();

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, 0.45)`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 115) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${rgb}, ${(1 - dist / 115) * 0.16})`;
          ctx.stroke();
        }
      }

      const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (mDist < 140) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(${rgb}, ${(1 - mDist / 140) * 0.3})`;
        ctx.stroke();
      }
    }

    requestAnimationFrame(draw);
  };

  window.addEventListener('resize', resize);
  resize();
  draw();
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}
