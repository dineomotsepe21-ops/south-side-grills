document.addEventListener('DOMContentLoaded', () => {

  /* ============ YEAR ============ */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ============ LOADER ============ */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 500);
  });
  // Fallback in case load event is slow to fire
  setTimeout(() => loader.classList.add('hidden'), 2200);

  /* ============ SCROLL PROGRESS ============ */
  const scrollProgress = document.getElementById('scrollProgress');
  function updateScrollProgress(){
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
  }
  document.addEventListener('scroll', updateScrollProgress, { passive:true });

  /* ============ NAV SCROLL STATE ============ */
  const nav = document.getElementById('mainNav');
  function updateNav(){
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  document.addEventListener('scroll', updateNav, { passive:true });
  updateNav();

  /* ============ MOBILE MENU ============ */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.classList.toggle('active');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* ============ CURSOR GLOW (desktop only) ============ */
  const cursorGlow = document.getElementById('cursorGlow');
  if (matchMedia('(hover:hover)').matches){
    document.addEventListener('mousemove', (e) => {
      cursorGlow.style.left = e.clientX + 'px';
      cursorGlow.style.top = e.clientY + 'px';
      cursorGlow.classList.add('active');
    });
    document.addEventListener('mouseleave', () => cursorGlow.classList.remove('active'));
  }

  /* ============ HERO LINE REVEAL ============ */
  const heroLines = document.querySelectorAll('.hero-title .line');
  heroLines.forEach((line, i) => {
    line.style.opacity = '0';
    line.style.transform = 'translateY(100%)';
    line.style.transition = `opacity .8s cubic-bezier(.22,1,.36,1) ${0.15 * i}s, transform .8s cubic-bezier(.22,1,.36,1) ${0.15 * i}s`;
    requestAnimationFrame(() => {
      setTimeout(() => {
        line.style.opacity = '1';
        line.style.transform = 'translateY(0)';
      }, 300);
    });
  });
  document.querySelectorAll('.hero .reveal-up').forEach((el, i) => {
    setTimeout(() => el.classList.add('in'), 900 + i * 150);
  });

  /* ============ SCROLL REVEAL (Intersection Observer) ============ */
  const revealEls = document.querySelectorAll('.reveal, .reveal-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => {
    if (!el.closest('.hero')) observer.observe(el);
  });

  /* ============ FLOATING SHAPES (hero) ============ */
  const floatingShapes = document.getElementById('floatingShapes');
  const shapeEmojis = ['🍔','🧀','🥬','🍅','🌭'];
  const shapeCount = window.innerWidth < 700 ? 4 : 8;
  for (let i = 0; i < shapeCount; i++){
    const s = document.createElement('span');
    s.className = 'f-shape';
    s.textContent = shapeEmojis[i % shapeEmojis.length];
    s.style.left = Math.random() * 90 + '%';
    s.style.top = Math.random() * 80 + 10 + '%';
    s.style.fontSize = (1.2 + Math.random() * 1.6) + 'rem';
    s.style.animationDuration = (6 + Math.random() * 6) + 's';
    s.style.animationDelay = (Math.random() * 4) + 's';
    floatingShapes.appendChild(s);
  }

  /* ============ SMOKE PARTICLES (hero) ============ */
  const smokeLayer = document.getElementById('smokeLayer');
  const smokeCount = window.innerWidth < 700 ? 4 : 8;
  for (let i = 0; i < smokeCount; i++){
    const s = document.createElement('span');
    s.className = 'smoke';
    s.style.left = Math.random() * 100 + '%';
    s.style.animationDuration = (7 + Math.random() * 6) + 's';
    s.style.animationDelay = (Math.random() * 8) + 's';
    s.style.width = s.style.height = (100 + Math.random() * 100) + 'px';
    smokeLayer.appendChild(s);
  }

  /* ============ RIPPLE BUTTON EFFECT ============ */
  document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function(e){
      const rect = this.getBoundingClientRect();
      this.style.setProperty('--rx', (e.clientX - rect.left) + 'px');
      this.style.setProperty('--ry', (e.clientY - rect.top) + 'px');
      this.classList.remove('rippling');
      void this.offsetWidth;
      this.classList.add('rippling');
    });
  });

  /* ============ TILT ON MOUSE MOVE ============ */
  if (matchMedia('(hover:hover)').matches){
    document.querySelectorAll('.tilt').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.02)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ============ MENU DATA ============ */
  const menuData = {
    burgers: {
      eyebrow: 'Burgers',
      title: 'Stacked, smashed, sauced.',
      desc: 'Beef patties grilled to order and stacked high, finished with our signature sauces. Comes with chips unless noted.',
      icon: '🍔',
      items: [
        { name: 'King Single', price: 'R75' },
        { name: 'King Double', price: 'R100' },
        { name: 'South Side Rib Burger', price: 'R120' },
        { name: 'South Side Exclusive', price: 'R150' },
        { name: 'King Double Burger, Chips, Ribs & Wings', price: 'R200' },
        { name: 'Rib Burger, Chips, Ribs & Wings', price: 'R220' },
        { name: 'Exclusive Burger, Chips, Ribs & Wings', price: 'R250' },
      ]
    },
    wraps: {
      eyebrow: 'Wraps',
      title: 'Loaded chicken or beef wraps.',
      desc: 'Soft wraps folded around chips, ribs and wings, built as light or as loaded as you like.',
      icon: '🌯',
      items: [
        { name: 'Chicken Wrap & Chips', price: 'R80' },
        { name: 'Chicken Wrap & Ribs', price: 'R90' },
        { name: 'Chicken Wrap, Chips & Ribs', price: 'R120' },
        { name: 'Chicken Wrap, Chips, Ribs & Wings', price: 'R150' },
        { name: 'Chicken Wrap, Chips & Six Wings', price: 'R150' },
        { name: 'Beef Wrap & Chips', price: 'R80' },
        { name: 'Beef Wrap & Ribs', price: 'R100' },
        { name: 'Beef Wrap, Chips & Ribs', price: 'R120' },
        { name: 'Beef Wrap, Chips, Ribs & Wings', price: 'R150' },
        { name: 'Beef Wrap, Chips & Six Wings', price: 'R150' },
      ]
    },
    ribs: {
      eyebrow: 'Ribs',
      title: 'Slow-grilled, sauced heavy.',
      desc: 'Sticky ribs by weight, paired with chips and wings for the table. Wings & chips and chicken strips also available on request.',
      icon: '🥩',
      items: [
        { name: '250g Rib & Chips', price: 'R80' },
        { name: 'Four Wings, 250g Ribs & Chips', price: 'R150' },
        { name: '500g Rib & Chips', price: 'R120' },
        { name: 'Six Wings, 500g Rib & Chips', price: 'R180' },
        { name: '1kg Ribs & Chips', price: 'R250' },
        { name: 'Eight Wings, 1kg Rib Rack & Chips', price: 'R400' },
      ]
    },
    kota: {
      eyebrow: 'Kota',
      title: 'The block\'s classic.',
      desc: 'Hollowed bread loaded chips-up with cheese, egg, lettuce and our signature sauces — sized from a quick bite to the legendary Bazooka.',
      icon: '🍞',
      items: [
        { name: 'Gonzalo Bite', price: 'R30', d: 'Chips, cheese, egg, lettuce & signature sauces' },
        { name: 'Early Bird', price: 'R40', d: 'Chips, cheese, egg, lettuce, special, vienna & sauces' },
        { name: 'After Skul', price: 'R45', d: 'Chips, cheese, egg, lettuce, Russian & sauces' },
        { name: 'Chicken O Nice', price: 'R50', d: 'Chips, cheese, egg, lettuce, chicken fillet & sauces' },
        { name: 'Griselda Blanco', price: 'R55', d: 'Chips, cheese, egg, lettuce, rump steak & sauces' },
        { name: 'Guzman Bite', price: 'R60', d: 'Chips, cheese, egg, lettuce, rib patty & sauces' },
        { name: 'El Chapo', price: 'R70', d: 'Chips, cheese, egg, lettuce, Russian, beef patty & sauces' },
        { name: 'South Side King Double', price: 'R70', d: 'Chips, cheese, egg, lettuce, double beef patty & sauces' },
        { name: 'Pablo Escobar', price: 'R75', d: 'Chips, cheese, egg, lettuce, steak, beef patty & sauces' },
        { name: 'Last Digit', price: 'R100', d: 'Chips, cheese, egg, lettuce, beef patty, Russian, steak & sauces' },
        { name: 'South Side Rib Bite', price: 'R120', d: 'Chips, cheese, egg, lettuce, steak, Russian, rib & beef patty' },
        { name: 'Bazooka', price: 'R200', d: 'Double everything — chips, lettuce, cheese x2, egg x2, Russian x2, rib patty x2, beef patty x2, steak x2' },
      ]
    },
    platters: {
      eyebrow: 'Cartel Platters',
      title: 'Built for the whole table.',
      desc: 'Sharing platters of rib rack, wings, wraps and burgers — order the size that matches your crew.',
      icon: '🥘',
      items: [
        { name: 'Medellin Cartel', price: 'R350', d: '500g rib rack, chips, four wings & two King Single burgers' },
        { name: 'Carli Cartel', price: 'R350', d: '500g rib rack, chips, four wings & two wraps' },
        { name: 'Sinaloa Cartel', price: 'R500', d: '750g rib rack, chips, eight wings, two wraps & two burgers' },
        { name: 'Culican Cartel', price: 'R600', d: '1kg rib rack, chips, eight wings, four chicken strips, four King Single burgers & four wraps' },
        { name: 'South Side Cartel', price: 'R750', d: '1kg rib rack, chips, twelve wings, eight chicken strips, four double burgers/rib burgers & four wraps' },
      ]
    }
  };

  /* ============ MODAL LOGIC ============ */
  const overlay = document.getElementById('modalOverlay');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalList = document.getElementById('modalList');
  const modalMedia = document.getElementById('modalMedia');
  const modalClose = document.getElementById('modalClose');

  function openModal(key){
    const data = menuData[key];
    if (!data) return;
    modalEyebrow.textContent = data.eyebrow;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalMedia.setAttribute('data-label', data.eyebrow);
    modalMedia.innerHTML = `<div class="ph-icon">${data.icon}</div><span>Insert ${data.eyebrow.toLowerCase()} photo</span>`;
    modalList.innerHTML = data.items.map(it => `
      <li>
        <span>${it.name}${it.d ? `<span class="item-desc">${it.d}</span>` : ''}</span>
        <strong>${it.price}</strong>
      </li>
    `).join('');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(){
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
  document.querySelectorAll('[data-cat]').forEach(card => {
    card.addEventListener('click', () => openModal(card.getAttribute('data-cat')));
  });
  modalClose.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  /* ============ REVIEWS MARQUEE DUPLICATE ============ */
  const track = document.getElementById('reviewTrack');
  track.innerHTML += track.innerHTML; // seamless loop

  /* ============ BACK TO TOP ============ */
  document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

});
