/* =========================================
   PCARMALL GROUP — Main JS
   ========================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ─── HEADER SCROLL ─── */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
    document.getElementById('btnTop').classList.toggle('visible', window.scrollY > 400);
  });

  /* ─── TOP BUTTON ─── */
  document.getElementById('btnTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ─── SEARCH LAYER ─── */
  const searchLayer = document.getElementById('searchLayer');
  document.getElementById('btnSearch')?.addEventListener('click', () => {
    searchLayer.classList.add('open');
    searchLayer.querySelector('.search-input')?.focus();
  });
  document.getElementById('searchClose')?.addEventListener('click', () => {
    searchLayer.classList.remove('open');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') searchLayer.classList.remove('open');
  });

  /* ─── MAIN SLIDER ─── */
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const currentSlideEl = document.getElementById('currentSlide');
  let current = 0;
  let timer = null;
  let paused = false;

  function goTo(idx) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
    if (currentSlideEl) {
      currentSlideEl.textContent = String(current + 1).padStart(2, '0');
    }
  }

  function startAuto() {
    if (timer) clearInterval(timer);
    timer = setInterval(() => { if (!paused) goTo(current + 1); }, 5000);
  }

  document.getElementById('sliderPrev')?.addEventListener('click', () => goTo(current - 1));
  document.getElementById('sliderNext')?.addEventListener('click', () => goTo(current + 1));
  dots.forEach(dot => {
    dot.addEventListener('click', () => goTo(parseInt(dot.dataset.idx)));
  });

  const pauseBtn = document.getElementById('sliderPause');
  pauseBtn?.addEventListener('click', () => {
    paused = !paused;
    pauseBtn.innerHTML = paused ? '&#9654;' : '&#9646;&#9646;';
    pauseBtn.setAttribute('aria-label', paused ? '자동재생 시작' : '자동재생 정지');
  });

  if (slides.length > 0) startAuto();

  /* ─── BRAND TABS ─── */
  const btabs = document.querySelectorAll('.btab');
  const bpanels = document.querySelectorAll('.brand-panel');

  btabs.forEach(tab => {
    tab.addEventListener('click', () => {
      btabs.forEach(t => t.classList.remove('active'));
      bpanels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById('tab-' + tab.dataset.tab);
      if (target) target.classList.add('active');
    });
  });

  /* ─── GNB KEYBOARD ACCESSIBILITY ─── */
  document.querySelectorAll('.gnb-item').forEach(item => {
    const link = item.querySelector('.gnb-link');
    link?.addEventListener('focus', () => item.classList.add('focused'));
    item.addEventListener('focusout', (e) => {
      if (!item.contains(e.relatedTarget)) item.classList.remove('focused');
    });
  });

  /* ─── SMOOTH SCROLL FOR ANCHOR LINKS ─── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 100;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ─── INTERSECTION OBSERVER (fade-in) ─── */
  const fadeEls = document.querySelectorAll(
    '.product-card, .news-col, .know-card, .bp-stat, .quick-list li'
  );
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 60);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  fadeEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    io.observe(el);
  });

});
