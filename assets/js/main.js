'use strict';
document.documentElement.classList.add('js');
const navigation = document.querySelector('#navigation');
const menuButton = document.querySelector('.menu-toggle');
function closeNavigation() {
  navigation?.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Buka navigasi');
}
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  navigation.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Tutup navigasi' : 'Buka navigasi');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation?.classList.contains('open')) {
    closeNavigation();
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.header')) closeNavigation();
});
const mobileQuery = window.matchMedia('(max-width: 820px)');
mobileQuery.addEventListener('change', closeNavigation);
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  if (new URL(link.href).pathname === location.pathname) link.setAttribute('aria-current', 'page');
});
window.Beska = {
  // Only explicit, supported destinations can become outgoing links.
  safeUrl(value, type) {
    if (typeof value !== 'string' || !value) return null;
    try {
      const u = new URL(value);
      if (u.protocol !== 'https:' || u.username || u.password || u.port) return null;
      const allowed = {
        maps: ['www.google.com', 'maps.google.com', 'maps.app.goo.gl', 'goo.gl'],
        review: ['search.google.com', 'www.google.com', 'g.page'],
        whatsapp: ['wa.me', 'api.whatsapp.com'],
        shop: ['shopee.co.id', 'id.shp.ee', 'shope.ee', 'tokopedia.com', 'www.tokopedia.com', 'tk.tokopedia.com'],
      };
      if (!allowed[type]?.includes(u.hostname)) return null;
      if (type === 'review') {
        const direct = u.hostname === 'search.google.com' && u.pathname === '/local/writereview' && /^[A-Za-z0-9_-]+$/.test(u.searchParams.get('placeid') || '');
        const googleReview = u.hostname === 'www.google.com' && /^\/maps\/.*review/.test(u.pathname);
        const shortReview = u.hostname === 'g.page' && u.pathname.endsWith('/review');
        if (!direct && !googleReview && !shortReview) return null;
      }
      return u.href;
    } catch { return null; }
  },
  element(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  },
  external(label, url, className = 'text-link') {
    const a = this.element('a', className, label);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  }
};
async function loadBranches() {
  try {
    const response = await fetch('/data/branches.json');
    if (!response.ok) throw new Error('Branch data unavailable');
    const raw = await response.json();
    if (!Array.isArray(raw)) throw new Error('Invalid branch data');
    const branches = raw.filter(b => b && b.publicationStatus === 'published' && /^[a-z0-9-]+$/.test(b.id) && typeof b.name === 'string' && b.name.trim() && typeof b.address === 'string' && b.address.trim() && b.verifiedAt && Beska.safeUrl(b.mapsUrl, 'maps'));
    const reviews = branches.filter(b => Beska.safeUrl(b.reviewUrl, 'review'));
    // One verified branch: bypass the selector. Multiple branches: keep the selector.
    if (reviews.length === 1) {
      document.querySelectorAll('[data-review-link]').forEach(a => {
        a.href = Beska.safeUrl(reviews[0].reviewUrl, 'review');
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.setAttribute('aria-label', `${a.textContent.trim()} — ${reviews[0].name}`);
      });
    }
    for (const [id, items, isReview] of [['branch-directory', branches, false], ['branch-reviews', reviews, true]]) {
      const container = document.getElementById(id);
      if (!container || !items.length) continue;
      const fragment = document.createDocumentFragment();
      const selected = new URLSearchParams(location.search).get('cabang');
      for (const branch of items) {
        const card = Beska.element('article', 'branch-card');
        if (selected === branch.id) card.classList.add('highlight');
        card.id = `cabang-${branch.id}`;
        card.append(Beska.element('p', 'eyebrow', 'BESKABEAN · JAKARTA'), Beska.element('h2', '', branch.name), Beska.element('p', '', branch.address));
        if (Array.isArray(branch.openingHours) && branch.openingHours.length) card.append(Beska.element('p', '', branch.openingHours.join(' · ')));
        if (branch.accessNotes) card.append(Beska.element('p', '', branch.accessNotes));
        const review = Beska.safeUrl(branch.reviewUrl, 'review');
        if (review) card.append(Beska.external('Tulis ulasan Google', review, 'button primary'));
        const actions = Beska.element('div', 'branch-actions');
        const maps = Beska.safeUrl(branch.mapsUrl, 'maps');
        if (maps) actions.append(Beska.external('Buka Google Maps', maps));
        const whatsapp = Beska.safeUrl(branch.whatsappUrl, 'whatsapp');
        if (whatsapp) actions.append(Beska.external('Hubungi cabang', whatsapp));
        card.append(actions);
        if (isReview && branch.qrReady === true) {
          const img = Beska.element('img', 'qr-image');
          img.src = `/deliverables/qr/${branch.id}.svg`;
          img.width = 190; img.height = 190;
          img.alt = `QR untuk menulis ulasan ${branch.name}`;
          const label = Beska.element('p', 'qr-label', 'Pindai untuk menulis ulasan Google.');
          card.append(img, label);
          const downloads = Beska.element('div', 'qr-downloads');
          for (const ext of ['png', 'svg']) {
            const a = Beska.element('a', 'text-link', `Unduh QR ${ext.toUpperCase()}`);
            a.href = `/deliverables/qr/${branch.id}.${ext}`;
            a.download = `Beskabean-${branch.id}-ulasan.${ext}`;
            downloads.append(a);
          }
          const pdf = Beska.element('a', 'text-link', 'Unduh PDF A5');
          pdf.href = `/deliverables/qr/${branch.id}-poster.pdf`;
          pdf.download = `Beskabean-${branch.id}-QR-A5.pdf`;
          downloads.append(pdf);
          const poster = Beska.element('a', 'text-link', 'Lembar cetak');
          poster.href = `/deliverables/qr/${branch.id}-poster.html`;
          downloads.append(poster);
          card.append(downloads);
        }
        fragment.append(card);
      }
      container.replaceChildren(fragment);
    }
  } catch {
    // Keep the maintained HTML links visible if JSON or JavaScript fails.
    console.info('Data tambahan cabang belum tersedia. Tautan di halaman tetap bisa digunakan.');
  }
}
loadBranches();
async function loadShopLinks() {
  const container = document.getElementById('official-shop-links');
  if (!container) return;
  try {
    const response = await fetch('/data/site.json');
    if (!response.ok) return;
    const site = await response.json();
    const links = [];
    for (const [key,label,hosts] of [
      ['shopeeUrl','Belanja di Shopee',['shopee.co.id','id.shp.ee','shope.ee']],
      ['tokopediaUrl','Belanja di Tokopedia',['tokopedia.com','www.tokopedia.com','tk.tokopedia.com']]
    ]) {
      const url = Beska.safeUrl(site[key], 'shop');
      if (url && hosts.includes(new URL(url).hostname)) links.push(Beska.external(label,url,'button primary'));
    }
    if (links.length) {
      container.replaceChildren(...links);
      const note = document.querySelector('.shop-pending');
      if (note) note.textContent = links.length === 2 ? 'Pembelian dan pembayaran dilakukan langsung di marketplace resmi.' : 'Pembelian dan pembayaran dilakukan langsung di Shopee.';
    }
  } catch { /* The Instagram contact remains available in HTML. */ }
}
loadShopLinks();
