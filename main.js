(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* Toast */
  const toast = $('#toast');
  let toastTimer;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  };

  /* Mobile menu */
  const toggle = $('.menu-toggle');
  const nav = $('#site-nav');
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', open);
    nav.classList.toggle('open', open);
  });
  $$('a', nav).forEach(a => a.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  }));

  /* Bag (persists in localStorage) */
  const KEY = 'hiya-bag';
  const countEl = $('#bag-count');
  const readBag = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  let bag = readBag();
  const renderBag = () => { countEl.textContent = bag.length; };
  renderBag();

  $$('.add-to-bag').forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    bag.push(btn.dataset.name);
    localStorage.setItem(KEY, JSON.stringify(bag));
    renderBag();
    btn.classList.add('added');
    btn.textContent = 'Added';
    showToast(`${btn.dataset.name} added to your bag`);
    setTimeout(() => { btn.classList.remove('added'); btn.textContent = 'Add to bag'; }, 1600);
  }));

  $('#bag-btn').addEventListener('click', () => {
    if (!bag.length) return showToast('Your bag is empty');
    const counts = bag.reduce((m, n) => (m[n] = (m[n] || 0) + 1, m), {});
    showToast(Object.entries(counts).map(([n, c]) => c > 1 ? `${n} ×${c}` : n).join(' · '));
  });

  /* Copy colour hex */
  $$('#swatches button').forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.hex); showToast(`Copied ${b.dataset.hex}`); }
    catch { showToast(b.dataset.hex); }
  }));

  /* Newsletter */
  const form = $('#signup');
  const msg = $('#signup-msg');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      msg.textContent = 'Please enter a valid email address.';
      msg.classList.add('error');
      form.email.focus();
      return;
    }
    // TODO: connect to your mailing-list provider here.
    msg.classList.remove('error');
    msg.textContent = 'Thank you — welcome to the circle.';
    form.reset();
  });

  /* Reveal on scroll */
  const io = 'IntersectionObserver' in window && new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  $$('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));
})();
