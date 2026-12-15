document.addEventListener("DOMContentLoaded", function() {

  // Reveal
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('active');
    });
  }, { threshold: 0.1 });
  reveals.forEach(reveal => revealObserver.observe(reveal));

  // Shrink Header
  const header = document.getElementById('main-header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    });
  }

  // Mobile menu
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.header .nav');
  if (header && navToggle && nav) {
    const setMenu = (open) => {
      header.classList.toggle('menu-open', open);
      document.body.classList.toggle('menu-open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    };
    navToggle.addEventListener('click', () => {
      setMenu(!header.classList.contains('menu-open'));
    });
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setMenu(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setMenu(false);
    });
    document.addEventListener('click', (e) => {
      if (!header.classList.contains('menu-open')) return;
      if (e.target.closest('.nav') || e.target.closest('.nav-toggle')) return;
      setMenu(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 980) setMenu(false);
    });
  }

  // Spotlight
  const spotlightElements = document.querySelectorAll('.card, .price-block, .step, .calc-selector, .calc-summary-card');
  spotlightElements.forEach(el => {
    el.addEventListener('mousemove', e => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--x', `${e.clientX - rect.left}px`);
      el.style.setProperty('--y', `${e.clientY - rect.top}px`);
    });
  });

  // Ripple
  const rippleButtons = document.querySelectorAll('.btn');
  rippleButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      ripple.style.left = `${e.clientX - rect.left}px`;
      ripple.style.top = `${e.clientY - rect.top}px`;
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.marginLeft = ripple.style.marginTop = `-${size / 2}px`;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Accordion
  const detailsElements = document.querySelectorAll('.accordion details');
  detailsElements.forEach(details => {
    const summary = details.querySelector('summary');
    const content = details.querySelector('.acc-body');
    let animation;
    summary.addEventListener('click', (e) => {
      e.preventDefault();
      if (animation) animation.cancel();
      if (details.hasAttribute('open')) {
        animation = content.animate([{ height: content.scrollHeight + 'px' }, { height: '0px' }], { duration: 300, easing: 'ease-out' });
        animation.onfinish = () => { details.removeAttribute('open'); content.style.height = ''; };
      } else {
        details.setAttribute('open', '');
        const targetHeight = content.scrollHeight;
        content.style.height = '0px';
        requestAnimationFrame(() => {
          animation = content.animate([{ height: '0px' }, { height: targetHeight + 'px' }], { duration: 300, easing: 'ease-out' });
          animation.onfinish = () => { content.style.height = 'auto'; };
        });
      }
    });
  });

  // Active nav link
  const currentFile = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav a').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href === currentFile) a.classList.add('is-active');
  });

  // ===== КАЛЬКУЛЯТОР =====
  const calcRoot = document.getElementById('calculator');
  if (calcRoot) {
    const calcData = {
      soft: [
        { id: 's1', name: 'Диван', desc: 'Прямой, 2-х местный', price: 1500, unit: 'шт.' },
        { id: 's2', name: 'Диван', desc: '3-х и более мест', price: 2500, unit: 'шт.' },
        { id: 's3', name: 'Угловой диван', desc: 'Стандартный', price: 4500, unit: 'шт.' },
        { id: 's4', name: 'Кресло', desc: 'Обычное', price: 1500, unit: 'шт.' },
        { id: 's5', name: 'Пуф / оттоманка', desc: 'Маленькая', price: 800, unit: 'шт.' },
        { id: 's6', name: 'Стул с мягкой спинкой / сиденьем', desc: 'Ткань', price: 700, unit: 'шт.' },
        { id: 's7', name: 'Подушка декоративная', desc: 'Стандартная', price: 400, unit: 'шт.' },
        { id: 's8', name: 'Мягкий подоконник', desc: '', price: 4500, unit: 'шт.' },
        { id: 's9', name: 'Сухой бассейн', desc: 'Мягкий', price: 5500, unit: 'шт.' },
        { id: 's10', name: 'Химчистка мягких игрушек', desc: '', price: 300, unit: 'шт.' }
      ],
      leather: [
        { id: 'l1', name: 'Кожаный диван', desc: 'Прямой, 2-х местный', price: 3000, unit: 'шт.' },
        { id: 'l2', name: 'Кожаный угловой диван', desc: '3-х и более мест', price: 4000, unit: 'шт.' },
        { id: 'l3', name: 'Кожаное кресло', desc: '', price: 2500, unit: 'шт.' },
        { id: 'l4', name: 'Кожаный стул с мягкой спинкой / сиденьем', desc: '', price: 1500, unit: 'шт.' }
      ],
      floors: [
        { id: 'f1', name: 'До 150 м²', desc: 'Укажите площадь в м²', price: 150, unit: 'м²' },
        { id: 'f2', name: 'От 150 до 500 м²', desc: 'Укажите площадь в м²', price: 120, unit: 'м²' },
        { id: 'f3', name: 'Свыше 500 м²', desc: 'Укажите площадь в м²', price: 90, unit: 'м²' }
      ],
      windows: [
        { id: 'w1', name: 'Внутренние окна', desc: 'На высоту до 2,5 м', price: 1200, unit: 'шт.' }
      ]
    };

    const state = {};
    Object.values(calcData).flat().forEach(item => { state[item.id] = 0; });

    const tabs = document.querySelectorAll('.calc-tab');
    const panes = document.querySelectorAll('.calc-cat-pane');
    const sumList = document.getElementById('sum-list');
    const totalValue = document.getElementById('calc-total-value');
    const resetBtn = document.getElementById('calc-reset');
    const waBtn = document.getElementById('calc-wa');
    const tgBtn = document.getElementById('calc-tg');

    function formatNum(n) { return n.toLocaleString('ru-RU'); }

    function renderCategory(cat) {
      const pane = document.querySelector(`.calc-cat-pane[data-pane="${cat}"]`);
      if (!pane) return;
      pane.innerHTML = calcData[cat].map(item => `
        <div class="calc-item" data-id="${item.id}">
          <div class="ci-main">
            <div class="ci-name">${item.name}</div>
            ${item.desc ? `<div class="ci-desc">${item.desc}</div>` : ''}
          </div>
          <div class="ci-price">${formatNum(item.price)} ₽ <small>/ ${item.unit}</small></div>
          <div class="ci-qty">
            <button type="button" class="qty-btn" data-action="minus">−</button>
            <input type="number" class="qty-input" min="0" value="${state[item.id] || 0}">
            <button type="button" class="qty-btn" data-action="plus">+</button>
          </div>
        </div>
      `).join('');
    }

    renderCategory('soft');
    renderCategory('leather');
    renderCategory('floors');
    renderCategory('windows');

    function updateSummary() {
      const allItems = Object.values(calcData).flat();
      let total = 0;
      const selected = [];
      allItems.forEach(item => {
        const qty = state[item.id] || 0;
        if (qty > 0) {
          const sum = qty * item.price;
          total += sum;
          selected.push({ ...item, qty, sum });
        }
      });

      if (selected.length === 0) {
        sumList.innerHTML = `<div class="sum-empty">Пока ничего не выбрано. Нажмите «+» напротив нужной услуги слева.</div>`;
      } else {
        sumList.innerHTML = selected.map(item => `
          <div class="sum-item">
            <div class="si-name">${item.name} <span>× ${item.qty} ${item.unit}</span></div>
            <div class="si-val">${formatNum(item.sum)} ₽</div>
          </div>
        `).join('');
      }

      totalValue.textContent = formatNum(total);

      let text = 'Здравствуйте! Хочу уточнить расчёт по услугам:\n';
      if (selected.length > 0) {
        text += selected.map(i => `- ${i.name} — ${i.qty} ${i.unit} × ${formatNum(i.price)} ₽ = ${formatNum(i.sum)} ₽`).join('\n');
        text += `\n\nПредварительный итог: ОТ ${formatNum(total)} ₽`;
      } else {
        text = 'Здравствуйте! Хочу получить расчёт стоимости услуг.';
      }
      text += `\n\nСвязаться с нами в Telegram: https://t.me/+79242150035`;

      if (waBtn) waBtn.href = `https://wa.me/79242150035?text=${encodeURIComponent(text)}`;
      if (tgBtn) tgBtn.href = `https://t.me/share/url?url=${encodeURIComponent('https://cleaning-concierge.ru')}&text=${encodeURIComponent(text)}`;
    }

    calcRoot.addEventListener('click', (e) => {
      const btn = e.target.closest('.qty-btn');
      if (!btn) return;
      const itemEl = btn.closest('.calc-item');
      if (!itemEl) return;
      const id = itemEl.dataset.id;
      let val = state[id] || 0;
      if (btn.dataset.action === 'plus') val++;
      if (btn.dataset.action === 'minus') val = Math.max(0, val - 1);
      state[id] = val;
      itemEl.querySelector('.qty-input').value = val;
      updateSummary();
    });

    calcRoot.addEventListener('input', (e) => {
      if (e.target.classList.contains('qty-input')) {
        const itemEl = e.target.closest('.calc-item');
        if (!itemEl) return;
        const id = itemEl.dataset.id;
        let val = parseInt(e.target.value, 10);
        if (isNaN(val) || val < 0) val = 0;
        e.target.value = val;
        state[id] = val;
        updateSummary();
      }
    });

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const cat = tab.dataset.cat;
        panes.forEach(p => p.classList.toggle('active', p.dataset.pane === cat));
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        Object.keys(state).forEach(k => state[k] = 0);
        document.querySelectorAll('.qty-input').forEach(inp => inp.value = 0);
        updateSummary();
      });
    }

    updateSummary();
  }

  // ===== ЧАСТИЦЫ (сезон берём из класса body) =====
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height, particles;
    const body = document.body;

    function getSeason() {
      if (body.classList.contains('season-winter')) return 'winter';
      if (body.classList.contains('season-summer')) return 'summer';
      return 'default';
    }

    let currentSeason = getSeason();

    function initParticles() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      particles = Array.from({ length: 60 }, () => {
        let p = {
          x: Math.random() * width, y: Math.random() * height,
          size: Math.random() * 2 + 1,
          speedY: Math.random() * 0.5 + 0.2,
          speedX: (Math.random() - 0.5) * 0.5,
          phase: Math.random() * Math.PI * 2
        };
        if (currentSeason === 'winter') {
          p.size = Math.random() * 3 + 1.5;
          p.speedY = Math.random() * 2 + 1;
          p.speedX = Math.random() * 2 - 0.5;
        }
        return p;
      });
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.phase += 0.02;
        const twinkle = (Math.sin(p.phase) * 0.5 + 0.5) * 0.7;
        if (currentSeason === 'winter') {
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(p.phase) * 0.5;
          if (p.y > height + 10) { p.y = -10; p.x = Math.random() * width; }
          ctx.fillStyle = `rgba(255,255,255,${twinkle})`;
        } else if (currentSeason === 'summer') {
          p.y -= p.speedY * 0.5;
          p.x += Math.sin(p.phase) * 1.5;
          if (p.y < -10) p.y = height + 10;
          ctx.fillStyle = `rgba(255,230,100,${twinkle})`;
        } else {
          p.y -= p.speedY;
          p.x += p.speedX;
          if (p.y < -10) p.y = height + 10;
          ctx.fillStyle = `rgba(255,90,30,${twinkle})`;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(animateParticles);
    }

    window.addEventListener('resize', initParticles);
    initParticles();
    animateParticles();
  }
});