// Donation page (/wsparcie/): one-time or monthly gift of any amount through
// Stripe Checkout, created by the newhope-donate Cloudflare Worker.
(() => {
  // Filled in once Stripe is connected. Empty = online payment not live yet.
  const CONFIG = {
    api: 'https://newhope-donate.pashastelmah1234.workers.dev',
    portal: 'https://billing.stripe.com/p/login/14AcN6fi5crX4QD1hn4c800',  // Stripe customer portal login link
  };
  // local testing only: ?api=http://localhost:8790
  const params = new URLSearchParams(location.search);
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && params.get('api')) CONFIG.api = params.get('api');

  const PRESETS = { pln: [500, 200, 100, 50, 20, 10], eur: [100, 50, 25, 10, 5, 2] };
  const DEFAULTS = { pln: 50, eur: 10 };
  const LIMITS = { pln: [5, 25000], eur: [2, 6000] };
  const SYMBOL = { pln: 'zł', eur: '€' };

  const T = {
    uk: {
      pageTitle: 'Підтримати церкву — New Hope Church Bielsko-Biała',
      back: 'На головну', backShort: '← На головну', backLong: 'New Hope Church — головна сторінка',
      kicker: 'Пожертва', title: 'Пожертва',
      lead: 'Ваша щедрість допомагає церкві служити людям у Бельсько-Бялій: недільні служіння, недільна школа, молодь і домашні групи. Кожна пожертва — велика чи мала — має значення.',
      photoAlt: 'Недільне служіння в церкві New Hope',
      freqLabel: 'Як часто', once: 'Разово', monthly: 'Щомісяця', hint: 'Оберіть суму', currency: 'Валюта', amountLabel: 'Сума', own: 'Вписати свою суму', monthlyNote: 'Можна скасувати будь-коли',
      submitOnce: 'Підтримати', submitMonthly: 'Підтримувати щомісяця', perMonth: '/міс', loading: 'Відкриваємо оплату…',
      manageQ: 'Вже підтримуєте щомісяця?', manageLink: 'Керувати пожертвою',
      secure: 'Безпечна оплата через Stripe: Apple Pay, Google Pay або картка',
      errAmount: (min, max, sym) => `Введіть суму від ${min} до ${max} ${sym}.`,
      errSoon: 'Онлайн-оплата запрацює найближчим часом. Поки що можна зробити переказ або BLIK — дані нижче.',
      errNet: 'Не вдалося відкрити оплату. Спробуйте ще раз або скористайтеся переказом нижче.',
      thanksTitle: 'Дякуємо за вашу пожертву!', thanksText: 'Квитанцію Stripe надішле на ваш e-mail. Нехай Бог благословить вас.',
      otherTitle: 'Інші способи', otherLead: 'Пожертву можна зробити також банківським переказом або через BLIK на номер телефону.',
      recipient: 'Отримувач', account: 'Рахунок (Польща)', iban: 'IBAN (з-за кордону)', blik: 'BLIK на номер',
      termsPre: 'Підтримуючи, ви погоджуєтесь із', termsLink: 'правилами пожертв і політикою приватності', termsShort: 'Правила пожертв і приватність',
      copy: 'Копіювати', copied: 'Скопійовано', toLight: 'Світла тема', toDark: 'Темна тема',
    },
    pl: {
      pageTitle: 'Wesprzyj kościół — New Hope Church Bielsko-Biała',
      back: 'Strona główna', backShort: '← Strona główna', backLong: 'New Hope Church — strona główna',
      kicker: 'Darowizna', title: 'Darowizna',
      lead: 'Twoja hojność pomaga kościołowi służyć ludziom w Bielsku-Białej: niedzielne nabożeństwa, szkółka niedzielna, młodzież i grupy domowe. Każda darowizna — duża czy mała — ma znaczenie.',
      photoAlt: 'Niedzielne nabożeństwo w kościele New Hope',
      freqLabel: 'Jak często', once: 'Jednorazowo', monthly: 'Co miesiąc', hint: 'Wybierz kwotę', currency: 'Waluta', amountLabel: 'Kwota', own: 'Wpisz własną kwotę', monthlyNote: 'Można anulować w każdej chwili',
      submitOnce: 'Wesprzyj', submitMonthly: 'Wspieraj co miesiąc', perMonth: '/mies.', loading: 'Otwieramy płatność…',
      manageQ: 'Wspierasz już co miesiąc?', manageLink: 'Zarządzaj darowizną',
      secure: 'Bezpieczna płatność przez Stripe: Apple Pay, Google Pay lub karta',
      errAmount: (min, max, sym) => `Wpisz kwotę od ${min} do ${max} ${sym}.`,
      errSoon: 'Płatność online zostanie wkrótce uruchomiona. Na razie można wpłacić przelewem lub BLIKIEM — dane poniżej.',
      errNet: 'Nie udało się otworzyć płatności. Spróbuj ponownie lub skorzystaj z przelewu poniżej.',
      thanksTitle: 'Dziękujemy za darowiznę!', thanksText: 'Potwierdzenie Stripe wyśle na Twój e-mail. Niech Bóg Ci błogosławi.',
      otherTitle: 'Inne sposoby', otherLead: 'Darowiznę można przekazać także przelewem bankowym lub BLIKIEM na numer telefonu.',
      recipient: 'Odbiorca', account: 'Numer konta (Polska)', iban: 'IBAN (z zagranicy)', blik: 'BLIK na numer',
      termsPre: 'Przekazując darowiznę, akceptujesz', termsLink: 'zasady darowizn i politykę prywatności', termsShort: 'Zasady darowizn i prywatność',
      copy: 'Kopiuj', copied: 'Skopiowano', toLight: 'Jasny motyw', toDark: 'Ciemny motyw',
    },
    en: {
      pageTitle: 'Support the church — New Hope Church Bielsko-Biała',
      back: 'Home page', backShort: '← Home page', backLong: 'New Hope Church — home page',
      kicker: 'Give', title: 'Donate',
      lead: 'Your generosity helps the church serve people in Bielsko-Biała: Sunday services, Sunday school, youth and home groups. Every gift — large or small — makes a difference.',
      photoAlt: 'Sunday service at New Hope Church',
      freqLabel: 'How often', once: 'One-time', monthly: 'Monthly', hint: 'Choose an amount', currency: 'Currency', amountLabel: 'Amount', own: 'Enter your own amount', monthlyNote: 'Cancel any time',
      submitOnce: 'Donate', submitMonthly: 'Give monthly', perMonth: '/mo', loading: 'Opening checkout…',
      manageQ: 'Already a monthly donor?', manageLink: 'Manage your donation',
      secure: 'Secure payment by Stripe: Apple Pay, Google Pay or card',
      errAmount: (min, max, sym) => `Enter an amount from ${min} to ${max} ${sym}.`,
      errSoon: 'Online giving is coming soon. For now you can give by bank transfer or BLIK — details below.',
      errNet: 'Could not open checkout. Please try again or use a bank transfer below.',
      thanksTitle: 'Thank you for your gift!', thanksText: 'Stripe will email you a receipt. God bless you.',
      otherTitle: 'Other ways to give', otherLead: 'You can also give by bank transfer or by BLIK to a phone number.',
      recipient: 'Recipient', account: 'Account number (Poland)', iban: 'IBAN (from abroad)', blik: 'BLIK to number',
      termsPre: 'By giving you accept the', termsLink: 'giving terms and privacy policy', termsShort: 'Giving terms and privacy',
      copy: 'Copy', copied: 'Copied', toLight: 'Light theme', toDark: 'Dark theme',
    },
  };

  const root = document.documentElement;
  const $ = s => document.querySelector(s);
  const form = $('#give-form');
  const amountsBox = $('.dn-amounts');
  const input = $('#amount');
  const select = $('#currency');
  const sym = $('.dn-amount__sym');
  const pre = $('.dn-amount__pre');
  const amt = $('.dn-submit__amt');
  const monthlyBtn = $('.dn-monthly');
  const monthlyNote = $('.dn-monthly-note');
  const submit = $('.dn-submit');
  const msg = $('#msg');

  let lang = 'uk', freq = 'once', currency = SYMBOL[select.value] ? select.value : 'pln';
  // € goes before the number, zł after it
  const setSymbols = () => { pre.textContent = currency === 'eur' ? SYMBOL.eur : ''; sym.textContent = currency === 'eur' ? '' : SYMBOL.pln; };
  setSymbols();
  [input.min, input.max] = LIMITS[currency];
  const t = k => T[lang][k] ?? T.uk[k];

  // logo
  const tpl = $('#logo-tpl').innerHTML;
  document.querySelectorAll('[data-logo]').forEach((el, i) => { el.innerHTML = tpl.replaceAll('-ID', '-d' + i); });

  // amounts
  const fmt = n => new Intl.NumberFormat(lang === 'en' ? 'en-GB' : lang === 'pl' ? 'pl-PL' : 'uk-UA').format(n);
  function renderAmounts() {
    // smallest first; the currency sits by the big amount, so the buttons show numbers only
    amountsBox.innerHTML = PRESETS[currency].slice().reverse().map(v =>
      `<button type="button" role="radio" aria-checked="false" data-v="${v}" aria-label="${money(v)}">${fmt(v)}</button>`).join('');
    markAmount();
  }
  function markAmount() {
    const v = Number(input.value);
    amountsBox.querySelectorAll('button').forEach(b => b.setAttribute('aria-checked', String(Number(b.dataset.v) === v)));
  }
  const money = v => currency === 'eur' ? SYMBOL.eur + fmt(v) : fmt(v) + ' ' + SYMBOL.pln;
  // the big number is an input: it grows with what is typed
  const mirror = document.createElement('span');
  mirror.className = 'dn-mirror'; mirror.setAttribute('aria-hidden', 'true'); document.body.append(mirror);
  function fit() {
    const cs = getComputedStyle(input);
    // copy the parts one by one: the `font` shorthand comes back empty when tabular numbers are on
    ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'letterSpacing', 'fontVariantNumeric'].forEach(k => { mirror.style[k] = cs[k]; });
    mirror.textContent = input.value || '0';
    input.style.width = (mirror.offsetWidth + 6) + 'px';
  }
  amountsBox.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    input.value = b.dataset.v; markAmount(); hideMsg(); updateSubmit(); fit();
  });
  input.addEventListener('input', () => { markAmount(); hideMsg(); updateSubmit(); fit(); });
  $('.dn-own').addEventListener('click', () => { input.focus(); input.select(); });
  if (document.fonts) document.fonts.ready.then(fit);

  // frequency
  monthlyBtn.addEventListener('click', () => {
    freq = freq === 'monthly' ? 'once' : 'monthly';
    monthlyBtn.setAttribute('aria-checked', String(freq === 'monthly'));
    monthlyNote.hidden = freq !== 'monthly';
    updateSubmit();
  });

  // currency
  select.addEventListener('change', () => {
    currency = select.value;
    setSymbols();
    const [min, max] = LIMITS[currency];
    input.min = min; input.max = max; input.value = DEFAULTS[currency];
    renderAmounts(); hideMsg(); updateSubmit(); fit();
  });

  function updateSubmit() {
    submit.firstElementChild.textContent = t(freq === 'monthly' ? 'submitMonthly' : 'submitOnce');
    const v = Number(String(input.value).replace(',', '.'));
    amt.textContent = v > 0 ? ' · ' + money(v) : '';
  }
  const showMsg = text => { msg.textContent = text; msg.hidden = false; };
  const hideMsg = () => { msg.hidden = true; };

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const amount = Number(String(input.value).replace(',', '.'));
    const [min, max] = LIMITS[currency];
    if (!Number.isFinite(amount) || amount < min || amount > max) {
      showMsg(t('errAmount')(min, fmt(max), SYMBOL[currency])); input.focus(); return;
    }
    if (!CONFIG.api) {
      showMsg(t('errSoon'));
      $('#other').scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    submit.disabled = true;
    submit.firstElementChild.textContent = t('loading'); amt.textContent = '';
    try {
      const res = await fetch(CONFIG.api.replace(/\/$/, '') + '/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, frequency: freq, currency, lang }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) throw new Error(data.error || res.status);
      location.href = data.url;
    } catch (err) {
      showMsg(data_err(err));
      submit.disabled = false; updateSubmit();
    }
  });
  const data_err = err => (String(err.message) === 'amount' ? t('errAmount')(...LIMITS[currency].map(fmt), SYMBOL[currency]) : t('errNet'));

  // copy bank details
  document.querySelectorAll('.dn-copy').forEach(btn => btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(btn.dataset.copy); }
    catch (e) {
      const ta = Object.assign(document.createElement('textarea'), { value: btn.dataset.copy });
      ta.style.cssText = 'position:fixed;opacity:0'; document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    btn.classList.add('is-done'); btn.textContent = t('copied');
    clearTimeout(btn._t); btn._t = setTimeout(() => { btn.classList.remove('is-done'); btn.textContent = t('copy'); }, 1800);
  }));

  // manage link
  if (CONFIG.portal) { $('#manage-link').href = CONFIG.portal; $('#manage').hidden = false; }

  // thank-you after Stripe
  if (params.get('thanks') === '1') $('#thanks').hidden = false;

  // language
  function applyLang(next) {
    lang = T[next] ? next : 'uk';
    root.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-attr]').forEach(el => el.dataset.i18nAttr.split(';').forEach(pair => {
      const [attr, k] = pair.split(':'); el.setAttribute(attr, t(k));
    }));
    document.title = t('pageTitle');
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    try { localStorage.setItem('nh-lang3', lang); } catch (e) {}
    renderAmounts(); updateSubmit(); updateTheme(); fit();
  }
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
    applyLang(b.dataset.lang);
    const url = new URL(location.href); url.searchParams.set('lang', lang); url.searchParams.delete('thanks');
    history.replaceState(null, '', url);
  }));

  // theme (shared with the main page)
  const themeBtn = $('.theme-toggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  function updateTheme() {
    const light = root.dataset.theme === 'light';
    const label = t(light ? 'toDark' : 'toLight');
    themeBtn.setAttribute('aria-label', label); themeBtn.title = label;
    themeBtn.setAttribute('aria-pressed', String(light));
    themeMeta.setAttribute('content', light ? '#f6f2ea' : '#000000');
  }
  themeBtn.addEventListener('click', () => {
    const light = root.dataset.theme !== 'light';
    if (light) root.dataset.theme = 'light'; else delete root.dataset.theme;
    try { localStorage.setItem('nh-theme2', light ? 'light' : 'dark'); } catch (e) {}
    updateTheme();
  });

  let start = params.get('lang');
  if (!start) { try { start = localStorage.getItem('nh-lang3'); } catch (e) {} }
  applyLang(start || 'uk');
})();
