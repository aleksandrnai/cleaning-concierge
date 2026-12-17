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
    const sendSelfBtn = document.getElementById('calc-send-self');
    const sendUsBtn = document.getElementById('calc-send-us');
    const modal = document.getElementById('calc-modal');
    const modalTitle = document.getElementById('calc-modal-title');
    const modalSub = document.getElementById('calc-modal-sub');
    const modalNote = document.getElementById('calc-modal-note');
    const modalBodyView = document.getElementById('calc-modal-body');
    const modalSuccessView = document.getElementById('calc-modal-success');
    const modalCloseEls = document.querySelectorAll('[data-modal-close]');
    const requestForm = document.getElementById('calc-request-block');
    const modalDivider = document.getElementById('calc-modal-divider');
    const nameInput = document.getElementById('calc-name');
    const commentInput = document.getElementById('calc-comment');
    const honeypotInput = document.getElementById('calc-honeypot');
    const submitBtn = document.getElementById('calc-submit');
    const formError = document.getElementById('calc-form-error');
    const waLink = document.getElementById('calc-send-wa');
    const tgLink = document.getElementById('calc-send-tg');
    const maxLink = document.getElementById('calc-send-max');
    const emailLink = document.getElementById('calc-send-email');
    const phoneInput = document.getElementById('calc-phone');
    const phoneError = document.getElementById('calc-phone-error');
    const toastEl = document.getElementById('calc-toast');

    const SITE_URL = 'https://cleaning-concierge.ru';
    const CONTACT_WA = '79242150035';
    const CONTACT_TG = 'https://t.me/+79242150035';   // чат по номеру телефона
    const CONTACT_MAX = 'https://max.ru/+79242095109';
    const CONTACT_EMAIL = 'cleaning.concierge@mail.ru';

    // Приём заявок: Google Apps Script + Google Таблица.
    // URL веб-приложения: Развернуть → Новое развёртывание → Веб-приложение → ссылка, заканчивающаяся на /exec
    const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzZdUYsuT7WemC_oUvK-FBzfOVslDCQqTLmUuKfVz3f75V9jJKVDLdjLgCccTvqr1Zw/exec';
    // Должен совпадать с константой TOKEN в google-apps-script.gs
    const REQUEST_TOKEN = 'cleanconcierge-2026';

    let phoneDigits = '';
    let sendMode = 'self'; // 'self' — отправить себе, 'us' — отправить нам
    let lastFocused = null;
    let toastTimer = null;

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

    function collect() {
      const allItems = Object.values(calcData).flat();
      const selected = [];
      let total = 0;
      allItems.forEach(item => {
        const qty = state[item.id] || 0;
        if (qty > 0) {
          const sum = qty * item.price;
          total += sum;
          selected.push({ ...item, qty, sum });
        }
      });
      return { selected, total };
    }

    function estimateLines(selected, total) {
      return selected.map(i => `- ${i.name} — ${i.qty} ${i.unit} × ${formatNum(i.price)} ₽ = ${formatNum(i.sum)} ₽`).join('\n')
        + `\n\nПредварительный итог: ОТ ${formatNum(total)} ₽`;
    }

    // Сообщение «себе» — только смета, без данных заказчика
    function buildSelfText(selected, total) {
      let text = 'Расчёт стоимости услуг — Клининг Консьерж\n\n';
      text += selected.length > 0 ? estimateLines(selected, total) : 'Услуги пока не выбраны.';
      text += '\n\nРасчёт предварительный: точную стоимость мастер называет после осмотра.';
      return text;
    }

    // Сообщение «нам» — смета + телефон заказчика в самом конце
    function buildUsText(selected, total, phone) {
      let text = 'Здравствуйте! Хочу заказать услуги по расчёту из калькулятора:\n\n';
      text += selected.length > 0 ? estimateLines(selected, total) : 'Услуги пока не выбраны — нужна консультация.';
      text += `\n\nМой телефон для обратной связи: ${phone || 'не указан'}`;
      return text;
    }

    function normalizePhone(raw) {
      let digits = (raw || '').replace(/\D/g, '');
      if (!digits) return '';
      if (digits[0] === '8') digits = '7' + digits.slice(1);
      if (digits[0] !== '7') digits = '7' + digits;
      return digits.slice(0, 11);
    }

    function formatPhone(digits) {
      if (!digits) return '';
      let out = '+7';
      if (digits.length > 1) out += ` (${digits.slice(1, 4)}`;
      if (digits.length >= 5) out += `) ${digits.slice(4, 7)}`;
      if (digits.length >= 8) out += `-${digits.slice(7, 9)}`;
      if (digits.length >= 10) out += `-${digits.slice(9, 11)}`;
      return out;
    }

    function buildSendTexts() {
      const { selected, total } = collect();
      return {
        selfText: buildSelfText(selected, total),
        usText: buildUsText(selected, total, formatPhone(phoneDigits))
      };
    }

    function refreshSendLinks() {
      const { selfText, usText } = buildSendTexts();

      if (sendMode === 'self') {
        if (waLink) waLink.href = `https://wa.me/?text=${encodeURIComponent(selfText + '\n\n' + SITE_URL)}`;
        if (tgLink) tgLink.href = `https://t.me/share/url?url=${encodeURIComponent(SITE_URL)}&text=${encodeURIComponent(selfText)}`;
        if (maxLink) maxLink.href = 'https://max.ru/';
        if (emailLink) emailLink.href = `mailto:?subject=${encodeURIComponent('Расчёт стоимости услуг — Клининг Консьерж')}&body=${encodeURIComponent(selfText)}`;
      } else {
        if (waLink) waLink.href = `https://wa.me/${CONTACT_WA}?text=${encodeURIComponent(usText)}`;
        if (tgLink) tgLink.href = CONTACT_TG;
        if (maxLink) maxLink.href = CONTACT_MAX;
        if (emailLink) emailLink.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Заявка с калькулятора — Клининг Консьерж')}&body=${encodeURIComponent(usText)}`;
      }
    }

    function updateSummary() {
      const { selected, total } = collect();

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
      refreshSendLinks();
    }

    function copyToClipboard(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
        return;
      }
      fallbackCopy(text);
    }

    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (err) {}
      ta.remove();
    }

    function showToast(message) {
      if (!toastEl) return;
      toastEl.textContent = message;
      toastEl.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 7000);
    }

    function showFormError(message) {
      if (!formError) return;
      formError.textContent = message || '';
      formError.hidden = !message;
    }

    // Синхронизация номера из поля (на случай автозаполнения браузера без события input)
    function syncPhoneFromInput() {
      if (!phoneInput) return;
      const digits = normalizePhone(phoneInput.value);
      if (digits !== phoneDigits) {
        phoneDigits = digits;
        phoneInput.value = formatPhone(phoneDigits);
      }
    }

    function resetModalViews() {
      showFormError('');
      if (phoneError) phoneError.hidden = true;
      if (modalBodyView) modalBodyView.hidden = false;
      if (modalSuccessView) modalSuccessView.hidden = true;
    }

    function openSendModal(mode) {
      if (!modal) return;
      sendMode = mode;
      lastFocused = document.activeElement;
      resetModalViews();

      const isUs = mode === 'us';
      if (modalTitle) modalTitle.textContent = isUs ? 'Отправить расчёт нам' : 'Отправить расчёт себе';
      if (modalSub) modalSub.textContent = isUs
        ? 'Заполните форму — заявка с расчётом попадёт к нам, и мы свяжемся с вами.'
        : 'Выберите мессенджер, в который отправить готовый расчёт.';
      if (modalNote) modalNote.textContent = isUs
        ? 'Заявка с расчётом и вашим телефоном уйдёт в нашу систему приёма заявок. Если удобнее — напишите в мессенджер: текст расчёта уже готов (для Telegram и MAX он копируется в буфер).'
        : 'Откроется выбранный мессенджер — выберите чат (например, «Избранное») и отправьте готовое сообщение. Для MAX текст копируется в буфер.';
      if (requestForm) requestForm.hidden = !isUs;
      if (modalDivider) modalDivider.hidden = !isUs;

      refreshSendLinks();
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('calc-modal-open');

      if (isUs && phoneInput && phoneDigits.length !== 11) phoneInput.focus();
      else if (waLink) waLink.focus();
    }

    function closeSendModal() {
      if (!modal || !modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('calc-modal-open');
      resetModalViews();
      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
      lastFocused = null;
    }

    if (sendSelfBtn) sendSelfBtn.addEventListener('click', () => openSendModal('self'));
    if (sendUsBtn) sendUsBtn.addEventListener('click', () => openSendModal('us'));

    modalCloseEls.forEach(el => el.addEventListener('click', closeSendModal));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeSendModal();
    });

    if (phoneInput) {
      phoneInput.addEventListener('input', () => {
        phoneDigits = normalizePhone(phoneInput.value);
        phoneInput.value = formatPhone(phoneDigits);
        if (phoneDigits.length === 11 && phoneError) phoneError.hidden = true;
        refreshSendLinks();
      });
    }

    [waLink, tgLink, maxLink, emailLink].forEach(link => {
      if (!link) return;
      link.addEventListener('click', (e) => {
        const messenger = link.dataset.messenger;
        syncPhoneFromInput();

        if (sendMode === 'us' && phoneDigits.length !== 11) {
          e.preventDefault();
          if (phoneError) phoneError.hidden = false;
          if (phoneInput) phoneInput.focus();
          return;
        }

        // Telegram (чат по номеру) и MAX не подставляют текст в чат автоматически:
        // открываем чат по ссылке и копируем сообщение в буфер, чтобы осталось только вставить
        if (messenger === 'max' || (messenger === 'tg' && sendMode === 'us')) {
          const { selfText, usText } = buildSendTexts();
          copyToClipboard(sendMode === 'self' ? selfText : usText);
          showToast(messenger === 'tg'
            ? 'Чат открыт в Telegram. Текст расчёта скопирован — вставьте его в чат и отправьте.'
            : 'Текст расчёта скопирован. Вставьте его в чат MAX и отправьте.');
        }
      });
    });

    // ===== ОТПРАВКА ЗАЯВКИ В GOOGLE ТАБЛИЦУ (Apps Script) =====
    function collectRequestPayload() {
      const { selected, total } = collect();
      return {
        token: REQUEST_TOKEN,
        phone: formatPhone(phoneDigits),
        name: (nameInput && nameInput.value.trim().slice(0, 80)) || '',
        comment: (commentInput && commentInput.value.trim().slice(0, 500)) || '',
        estimate: selected.length > 0 ? estimateLines(selected, total) : 'Услуги пока не выбраны — нужна консультация.',
        total: selected.length > 0 ? `ОТ ${formatNum(total)} ₽` : '',
        page: location.href,
        honeypot: (honeypotInput && honeypotInput.value) || ''
      };
    }

    function setSubmitting(flag) {
      if (!submitBtn) return;
      submitBtn.disabled = flag;
      submitBtn.textContent = flag ? 'Отправляем…' : 'Отправить заявку';
    }

    function openSendSuccess() {
      if (modalBodyView) modalBodyView.hidden = true;
      if (modalSuccessView) modalSuccessView.hidden = false;
      const closeBtn = modalSuccessView && modalSuccessView.querySelector('button');
      if (closeBtn) closeBtn.focus();
    }

    if (requestForm) {
      requestForm.addEventListener('submit', (e) => {
        e.preventDefault();
        syncPhoneFromInput();

        if (phoneDigits.length !== 11) {
          if (phoneError) phoneError.hidden = false;
          if (phoneInput) phoneInput.focus();
          return;
        }
        if (!APPS_SCRIPT_URL) {
          showFormError('Отправка формы пока не настроена. Напишите нам в мессенджер ниже — текст расчёта уже готов.');
          return;
        }

        showFormError('');
        setSubmitting(true);

        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), 15000) : null;

        fetch(APPS_SCRIPT_URL, {
          method: 'POST',
          // text/plain — «простой» запрос без CORS-preflight (Apps Script не обрабатывает OPTIONS)
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(collectRequestPayload()),
          signal: controller ? controller.signal : undefined
        })
          .then(res => res.json().catch(() => ({ ok: res.ok })))
          .then(data => {
            if (!data || data.ok !== true) throw new Error((data && data.error) || 'server');
            openSendSuccess();
          })
          .catch(() => {
            showFormError('Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз или напишите нам в мессенджер ниже.');
          })
          .finally(() => {
            if (timer) clearTimeout(timer);
            setSubmitting(false);
          });
      });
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

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    // Зимний снег: три плана — дальний (мелкий), средний и ближний (крупное боке)
    function createWinterParticle() {
      const r = Math.random();
      const layer = r < 0.45 ? 0 : (r < 0.8 ? 1 : 2);
      const p = {
        x: Math.random() * width, y: Math.random() * height,
        phase: Math.random() * Math.PI * 2, layer
      };
      if (layer === 0) {
        p.size = Math.random() * 0.8 + 0.8;
        p.speedY = Math.random() * 0.5 + 0.5;
        p.speedX = (Math.random() - 0.5) * 0.4;
        p.alpha = 0.35;
      } else if (layer === 1) {
        p.size = Math.random() * 1.2 + 1.6;
        p.speedY = Math.random() * 0.9 + 1.1;
        p.speedX = (Math.random() - 0.5) * 0.8;
        p.alpha = 0.6;
      } else {
        p.size = Math.random() * 2.2 + 3;
        p.speedY = Math.random() * 1 + 2.1;
        p.speedX = (Math.random() - 0.5) * 1.2;
        p.alpha = 0.8;
      }
      return p;
    }

    function initParticles() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from({ length: currentSeason === 'winter' ? 95 : 60 }, () => {
        if (currentSeason === 'winter') return createWinterParticle();
        return {
          x: Math.random() * width, y: Math.random() * height,
          size: Math.random() * 2 + 1,
          speedY: Math.random() * 0.5 + 0.2,
          speedX: (Math.random() - 0.5) * 0.5,
          phase: Math.random() * Math.PI * 2
        };
      });
    }

    function drawParticles(now) {
      const t = now || 0;
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.phase += 0.02;
        const twinkle = (Math.sin(p.phase) * 0.5 + 0.5) * 0.7;
        if (currentSeason === 'winter') {
          // порывы ветра + мягкое покачивание
          const gust = Math.sin(t / 900 + p.phase * 0.5) * 0.8;
          p.y += p.speedY;
          p.x += p.speedX + gust + Math.sin(p.phase) * 0.3;
          if (p.y > height + 12) { p.y = -12; p.x = Math.random() * width; }
          if (p.layer === 2) {
            // ближние крупные хлопья — мягкое боке через радиальный градиент
            const radius = p.size * 2;
            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
            g.addColorStop(0, `rgba(255,255,255,${p.alpha})`);
            g.addColorStop(0.5, `rgba(255,255,255,${p.alpha * 0.5})`);
            g.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(255,255,255,${(Math.sin(p.phase) * 0.35 + 0.65) * p.alpha})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (currentSeason === 'summer') {
          p.y -= p.speedY * 0.5;
          p.x += Math.sin(p.phase) * 1.5;
          if (p.y < -10) p.y = height + 10;
          ctx.fillStyle = `rgba(255,230,100,${twinkle})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          p.y -= p.speedY;
          p.x += p.speedX;
          if (p.y < -10) p.y = height + 10;
          ctx.fillStyle = `rgba(255,90,30,${twinkle})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;
      });
    }

    function animateParticles(now) {
      drawParticles(now);
      requestAnimationFrame(animateParticles);
    }

    window.addEventListener('resize', initParticles);
    initParticles();
    if (reducedMotion) drawParticles(0);
    else animateParticles();
  }
});