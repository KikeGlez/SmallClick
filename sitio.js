/* =====================================================================
   SmallClick — código compartido del inicio (/) y de Páginas web (/web/)
   Idioma, moneda, precios, portafolio, reseñas, contador, cupón, menú,
   servicios y pie. Cada página trae solo sus secciones: si una sección no
   existe en esa página, su código trabaja sobre un elemento vacío y no pasa
   nada (ver "$" abajo). Las rutas de imágenes se ajustan con data-raiz.
   ===================================================================== */
{
const CONFIG = window.SC_CONFIG || {

  leadEndpoint: "",

  stripe: {
    USD: { landing: "", site: "", care: "" },
    MXN: { landing: "", site: "", care: "" }
  },

  prices: {
    USD: { landing: 499, site: 980, care: 50 },
    MXN: { landing: 5490, site: 9290, care: 399 }
  },

  careBundle: { percent: 15, withCoupon: false },

  launch: {
    ends: "2026-12-31T23:59:00-06:00",
    afterPrices: {
      USD: { landing: 499, site: 980, care: 50 },
      MXN: { landing: 5990, site: 12990, care: 499 }
    }
  },

  spotsLeft: null,

  couponPercent: 8,

  whatsapp: "",

  email: "",

  portfolio: [
    {
      name: "Tacos El Vitor",
      featured: true,                       // tarjeta grande (solo una)
      type_en: "Taco catering · Hayward, CA",
      type_es: "Taquizas · Hayward, CA",
      plan: "",                              // opcional: "Landing" o "Site"
      image: "portfolio/tacos-el-vitor.jpg",
      phone: "portfolio/tacos-el-vitor-phone.jpg",
      url: "https://kikeglez.github.io/tacos-el-vitor/",
      built_en: ["Bilingual site, Spanish and English", "Instant quote calculator by guests and city", "Booking by WhatsApp, text, email or phone", "Real Yelp reviews and full menu"],
      built_es: ["Sitio bilingüe, español e inglés", "Cotizador instantáneo por invitados y ciudad", "Reservas por WhatsApp, mensaje, correo o teléfono", "Reseñas reales de Yelp y menú completo"],
      result_en: "",                        // ej. "40 quote requests in the first month" (solo datos reales)
      result_es: "",
      quote_en: "", quote_es: "", quote_by: "" // frase real del cliente; quote_by con su permiso, ej. "Dueño del negocio"
    },
    {
      name: "Enzymatic Games",
      type_en: "Indie game studio · Google Play",
      type_es: "Estudio de videojuegos · Google Play",
      plan: "",                              // opcional: "Landing" o "Site"
      image: "portfolio/enzymatic-games.jpg",
      phone: "portfolio/enzymatic-games-phone.jpg",
      url: "https://kikeglez.github.io/encymatic-games/",
      built_en: ["Game catalog with Google Play links", "Embedded trailer", "Team, news and app privacy policy"],
      built_es: ["Catálogo de juegos con enlaces a Google Play", "Tráiler integrado", "Equipo, noticias y política de privacidad de la app"],
      result_en: "", result_es: ""
    }
  ],

  quotePopupDelay: 25
};
const root = document.documentElement;
// Si una página no tiene cierta sección, "$" devuelve un elemento vacío (fuera de la página):
// así el mismo código sirve para el inicio y para /web/ sin romperse.
const VACIO = () => document.createElement('div');
const $ = (q, c = document) => c.querySelector(q) || VACIO(), $$ = (q, c = document) => [...c.querySelectorAll(q)];
const existe = (q) => !!document.querySelector(q);
// Rutas de imágenes y enlaces de config.js ("portfolio/x.jpg") desde cualquier carpeta.
const RAIZ = root.dataset.raiz || '';
const ruta = (p) => !p || /^(https?:|data:|mailto:|tel:|\/|#)/.test(p) ? p : RAIZ + p;
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
const sess = { get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const L = () => root.dataset.lang;

/* ---------- launch pricing (real deadline) ---------- */
const end = CONFIG.launch && CONFIG.launch.ends ? new Date(CONFIG.launch.ends) : null;
const launchTime = () => !!(end && !isNaN(end) && Date.now() < end);
// Solo hay "precio de lanzamiento" si de verdad algún precio sube después (en esa moneda).
// Si afterPrices es igual a prices, no se muestra contador ni aviso: así la urgencia siempre es real.
const rises = (c) => {
  const a = CONFIG.launch && CONFIG.launch.afterPrices && CONFIG.launch.afterPrices[c], now = CONFIG.prices[c];
  return !!(a && now) && ['landing', 'site', 'care'].some((k) => a[k] > now[k]);
};
const launchOn = (c = cur) => launchTime() && rises(c);
// after the deadline the higher prices switch on by themselves, so the countdown is always true
const priceTable = () => (end && !isNaN(end) && !launchTime() && CONFIG.launch.afterPrices) ? CONFIG.launch.afterPrices : CONFIG.prices;
const afterDay = () => new Date(end.getTime() + 60000);
const fmtDate = (d, l) => d.toLocaleDateString(l === 'es' ? 'es-MX' : 'en-US', { month: 'long', day: 'numeric' });

/* ---------- currency ---------- */
/* Promo Care: si agregan Care, Landing o Site bajan careBundle.percent % (ver config.js) */
const CB = CONFIG.careBundle || {};
const cbPct = () => Number(CB.percent) || 0;              // 0 = promo apagada
const bundle = { landing: false, site: false };           // interruptores encendidos
const withCare = (n) => Math.round(n * (1 - cbPct() / 100)); // precio con la promo, redondeado

let cur = window.SC_MONEDA ? window.SC_MONEDA.inicial() : 'MXN';
const money = (n, c) => '$' + n.toLocaleString(c === 'MXN' ? 'es-MX' : 'en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const setCur = (c) => {
  cur = c;
  const p = priceTable()[c], off = 1 - CONFIG.couponPercent / 100, l = L();
  const after = CONFIG.launch && CONFIG.launch.afterPrices && CONFIG.launch.afterPrices[c];
  $$('[data-after]').forEach((e) => {
    if (!launchOn() || !after) { e.hidden = true; return; }
    const k = e.dataset.after, per = k === 'care' ? (l === 'es' ? '/mes' : '/mo') : '';
    e.innerHTML = l === 'es' ? `Precio de lanzamiento · <b>${esc(money(after[k], c))}${per}</b> a partir del ${esc(fmtDate(afterDay(), 'es'))}`
                             : `Launch price · <b>${esc(money(after[k], c))}${per}</b> from ${esc(fmtDate(afterDay(), 'en'))}`;
    e.hidden = false;
  });
  // Precio que se ve en cada tarjeta (con la promo Care si el interruptor está encendido)
  const shown = (k) => (bundle[k] && cbPct() ? withCare(p[k]) : p[k]);
  $$('[data-amt]').forEach((e) => e.textContent = money(shown(e.dataset.amt), c));
  $$('[data-amt8]').forEach((e) => e.textContent = money(Math.round(shown(e.dataset.amt8) * off * 100) / 100, c) + ' ' + c);
  renderCarePromo(p, c, l);
  $$('[data-cc]').forEach((e) => e.textContent = c);
  $$('option[data-p]').forEach((o) => o.textContent = 'SmallClick ' + (o.dataset.p === 'site' ? 'Site' : 'Landing') + ' — ' + money(p[o.dataset.p], c) + ' ' + c);
  $$('.cur button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cur === c)));
};
$$('.cur button').forEach((b) => b.addEventListener('click', () => { if (window.SC_MONEDA) window.SC_MONEDA.guardar(b.dataset.cur); setCur(b.dataset.cur); tick(); renderServices(); renderAgenda(); }));

// Textos de la promo Care: aviso arriba de los precios, interruptores, nota en Care y casilla del formulario
function renderCarePromo(p, c, l) {
  const pct = cbPct(), on = pct > 0, es = l === 'es', care = `${money(p.care, c)} ${c}${es ? '/mes' : '/mo'}`;
  $('#carePromo').hidden = !on;
  $('#careCheck').hidden = !on;
  $$('[data-bundle-box]').forEach((b) => { b.hidden = !on; });
  $$('[data-care-note]').forEach((e) => { e.hidden = !on; e.textContent = es ? `Ahorra ${pct}% en Landing o Site al agregarlo.` : `Save ${pct}% on Landing or Site when you add it.`; });
  if (!on) return;
  $('#carePromo').innerHTML = es
    ? `<b>Promo</b><span>Agrega <strong>Care</strong> a tu página y te descontamos <strong>${pct}%</strong> del pago único.</span>`
    : `<b>Promo</b><span>Add <strong>Care</strong> to your website and get <strong>${pct}% off</strong> the one-time price.</span>`;
  $('[data-care-check]').textContent = es
    ? `Quiero agregar Care (${care}) y obtener ${pct}% de descuento en mi página.`
    : `Add Care (${care}) and get ${pct}% off my website.`;
  ['landing', 'site'].forEach((k) => {
    const save = p[k] - withCare(p[k]), was = $(`[data-was="${k}"]`), sv = $(`[data-save="${k}"]`);
    $(`[data-bundle-txt="${k}"]`).innerHTML = es
      ? `<b>Agrega Care y ahorra ${pct}%</b><small>+ ${esc(care)}</small>`
      : `<b>Add Care and save ${pct}%</b><small>+ ${esc(care)}</small>`;
    was.hidden = !bundle[k];
    was.innerHTML = `<s>${esc(money(p[k], c))}</s><b>${es ? 'Ahorras' : 'You save'} ${esc(money(save, c))}</b>`;
    // ¿Se acumula con el cupón? (config.js → careBundle.withCoupon)
    if (bundle[k] && !CB.withCoupon) sv.textContent = es ? 'Promo Care aplicada · no se acumula con el cupón' : 'Care promo applied · not combinable with the coupon';
    else sv.innerHTML = `<span>${es ? 'Con tu cupón:' : 'With your coupon:'}</span> <span data-amt8="${k}">${esc(money(Math.round((bundle[k] ? withCare(p[k]) : p[k]) * (1 - CONFIG.couponPercent / 100) * 100) / 100, c))} ${c}</span>`;
  });
}
// Interruptores: cambian el precio con una pequeña animación y marcan la casilla del formulario
$$('[data-bundle]').forEach((t) => t.addEventListener('change', () => {
  const k = t.dataset.bundle;
  bundle[k] = t.checked;
  setCur(cur);
  const pr = $(`[data-price="${k}"]`);
  if (!reduce) { pr.classList.remove('bump'); void pr.offsetWidth; pr.classList.add('bump'); }
}));

/* ---------- language ---------- */
const BIZ = [
  { k: 'restaurant', en: 'Restaurants', es: 'Restaurantes', i: 'M7 3v8a2 2 0 0 0 4 0V3M9 11v10M17 3c-2 0-3 2-3 5s1 4 3 4v9' },
  { k: 'bakery', en: 'Bakeries & cafés', es: 'Panaderías y cafés', i: 'M4 11h16v2a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4' },
  { k: 'barber', en: 'Barbers & salons', es: 'Barberías y salones', i: 'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.1 7.9 20 20M8.1 16.1 20 4' },
  { k: 'trades', en: 'Plumbers & contractors', es: 'Plomeros y contratistas', i: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z' },
  { k: 'clinic', en: 'Clinics & dentists', es: 'Consultorios y dentistas', i: 'M12 21s-8-4.5-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 6.5-8 11-8 11zM12 9v5M9.5 11.5h5' },
  { k: 'retail', en: 'Shops & boutiques', es: 'Tiendas y boutiques', i: 'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2' },
  { k: 'services', en: 'Pro services', es: 'Servicios profesionales', i: 'M4 7h16v12H4zM9 7V5h6v2M4 12h16' },
  { k: 'other', en: 'Other business', es: 'Otro negocio', i: 'M12 5v14M5 12h14' }
];
const icon = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const renderBiz = () => {
  const l = L();
  $('#bizStrip').innerHTML = BIZ.map((b) => `<li><button type="button" data-biz="${b.k}">${esc(b[l])}</button></li>`).join('');
  $('#chips').innerHTML = BIZ.map((b) => `<button type="button" data-biz="${b.k}">${icon(b.i)}<span>${esc(b[l])}</span></button>`).join('');
  if (qBiz) $('#qFor').textContent = BIZ.find((b) => b.k === qBiz)[l];
};
const setLang = (l) => {
  root.dataset.lang = l; root.lang = l; store.set('sc-lang', l);
  $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.set === l)));
  if ($('#menuBtn')) $('#menuBtn').setAttribute('aria-label', $('#menuBtn').getAttribute('aria-expanded') === 'true' ? (l === 'es' ? 'Cerrar menú' : 'Close menu') : (l === 'es' ? 'Abrir menú' : 'Open menu'));
  $$('[data-ph-en]').forEach((i) => i.placeholder = i.dataset[l === 'es' ? 'phEs' : 'phEn']);
  $$('option[data-en]').forEach((o) => o.textContent = o.dataset[l]);
  renderBiz(); renderServices(); renderTrust(); renderPortfolio(); renderReviews(); setCur(cur); tick(); renderAgenda();
};
$$('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.set)));

/* ---------- portfolio ---------- */
function renderPortfolio() {
  const list = CONFIG.portfolio || [], box = $('#portfolio');
  if (!list.length) return;
  const l = L(), es = l === 'es';
  const shots = (p) => `<div class="pf-shots">${p.image ? `<div class="desk"><img src="${esc(ruta(p.image))}" alt="${esc(p.name)} — ${es ? 'vista en computadora' : 'desktop view'}" loading="lazy"></div>` : ''}${p.phone ? `<div class="ph"><img src="${esc(ruta(p.phone))}" alt="${esc(p.name)} — ${es ? 'vista en celular' : 'mobile view'}" loading="lazy"></div>` : ''}</div>`;
  const body = (p) => {
    const built = p['built_' + l] || [], res = p['result_' + l], q = p['quote_' + l];
    return `<div class="pf-body"><span class="pf-kind">${esc(p['type_' + l] || '')}${p.plan ? ' · SmallClick ' + esc(p.plan) : ''}</span><h3>${esc(p.name)}</h3>
      ${built.length ? `<ul>${built.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      ${res ? `<p class="pf-res" style="padding:0">✓ ${esc(res)}</p>` : ''}
      ${q ? `<p class="pf-quote">“${esc(q)}”${p.quote_by ? ` — ${esc(p.quote_by)}` : ''}</p>` : ''}
      ${p.url ? `<a class="btn${p.featured ? ' primary' : ''}" href="${esc(p.url)}" target="_blank" rel="noopener">${es ? 'Ver sitio en vivo' : 'Visit live site'} →</a>` : ''}</div>`;
  };
  // Tarjetas: las destacadas se alternan (.flip); si el proyecto trae "brand", debajo va su caso de branding
  let featN = 0;
  const cards = list.map((p) => {
    const card = p.featured
      ? `<article class="pf-feat${featN++ % 2 ? ' flip' : ''}">${shots(p)}${body(p)}</article>`
      : `<article class="win pf-card">${shots(p)}${body(p)}</article>`;
    return card + (p.brand ? brandCase(p, l) : '');
  });
  cards.push(`<div class="pf-next"><h3>${es ? 'Tu negocio podría ser el siguiente.' : 'Your business could be next.'}</h3><p>${es ? 'Cuéntanos qué vendes y te mandamos una cotización gratis, más tu cupón de 8%.' : "Tell us what you sell and we'll send a free quote, plus your 8% coupon."}</p><button class="btn primary" type="button" data-quote>${es ? 'Cotizar mi página' : 'Quote my website'}</button></div>`);
  box.innerHTML = cards.join('');
  box.className = 'pf-grid'; box.hidden = false; $('#samples').hidden = true; $('#sampleNote').hidden = true;
  watchLogos();
}

/* ---------- caso de branding (Antes → Después) ----------
   Se dibuja debajo de un proyecto que tenga "brand" en config.js. */
const BR_TXT = {
  tag:      { en: 'Full service', es: 'Servicio completo' },
  before:   { en: 'Before', es: 'Antes' },
  after:    { en: 'After', es: 'Después' },
  incl:     { en: 'What we did', es: 'Lo que hicimos' },
  colors:   { en: 'Brand colors · tap to copy', es: 'Colores de marca · toca para copiar' },
  replay:   { en: 'Play again', es: 'Ver otra vez' },
  copied:   { en: 'Copied', es: 'Copiado' }
};
function brandCase(p, l) {
  const b = p.brand, inc = b['includes_' + l] || [], colors = b.colors || [];
  return `
    <article class="pf-case" aria-label="${esc(p.name)} — branding">
      <div class="pf-case-info">
        <span class="pf-case-tag">${BR_TXT.tag[l]}</span>
        <h3>${esc(b['title_' + l] || p.name)}</h3>
        ${b['text_' + l] ? `<p>${esc(b['text_' + l])}</p>` : ''}
        ${inc.length ? `<div><p class="pf-case-label">${BR_TXT.incl[l]}</p><ul class="pf-inc">${inc.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
        ${colors.length ? `<div><p class="pf-case-label">${BR_TXT.colors[l]}</p>
          <div class="pf-colors">${colors.map((c) => `<button type="button" class="pf-sw" data-hex="${esc(c.hex)}" aria-label="${esc(c['name_' + l] || c.hex)} ${esc(c.hex)}"><i style="background:${esc(c.hex)}"></i>${esc(c['name_' + l] || '')}<small>${esc(c.hex)}</small></button>`).join('')}</div>
          <p class="pf-copied" aria-live="polite"></p></div>` : ''}
      </div>
      <div class="pf-ba">
        <div class="pf-ba-row">
          ${b.before ? `<div class="pf-panel pf-before"><b>${BR_TXT.before[l]}</b><img src="${esc(ruta(b.before))}" alt="${esc(p.name)} — ${l === 'es' ? 'logo anterior' : 'previous logo'}" loading="lazy"></div>
          <span class="pf-arrow" aria-hidden="true">→</span>` : ''}
          <div class="pf-panel pf-after" style="background:${esc(b.afterBg || '#000')}"><b>${BR_TXT.after[l]}</b>
            <img data-logo="${esc(ruta(b.after))}" alt="${esc(p.name)} — ${l === 'es' ? 'logo nuevo animado' : 'new animated logo'}">
            <button class="pf-replay" type="button">↻ ${BR_TXT.replay[l]}</button>
          </div>
        </div>
      </div>
    </article>`;
}

// El logo animado se reproduce una vez; aquí lo arrancamos cuando aparece en pantalla y con "Ver otra vez".
// Se descarga una sola vez y se reinicia creando una URL nueva del mismo archivo (sin volver a bajarlo).
const logoBlobs = {};
async function playLogo(img) {
  const src = img.dataset.logo;
  try {
    if (!logoBlobs[src]) logoBlobs[src] = await fetch(src).then((r) => { if (!r.ok) throw 0; return r.blob(); });
    if (img.dataset.url) URL.revokeObjectURL(img.dataset.url);
    img.dataset.url = URL.createObjectURL(logoBlobs[src]);
    img.src = img.dataset.url;
  } catch (e) { img.src = src + (img.src ? '?r=' + Date.now() : ''); } // respaldo si no se puede descargar
}
let logoObserver = null;
function watchLogos() {
  const imgs = $$('img[data-logo]');
  if (!imgs.length) return;
  if (logoObserver) logoObserver.disconnect();
  if (!('IntersectionObserver' in window)) { imgs.forEach(playLogo); return; }
  logoObserver = new IntersectionObserver((entries) => entries.forEach((e) => {
    // Arranca cada vez que vuelve a entrar a la pantalla (si pidieron menos movimiento, solo la primera vez)
    if (e.isIntersecting && (!reduce || !e.target.src)) playLogo(e.target);
  }), { threshold: 0.5 });
  imgs.forEach((img) => logoObserver.observe(img));
}
document.addEventListener('click', async (e) => {
  const replay = e.target.closest('.pf-replay');
  if (replay) { playLogo(replay.parentElement.querySelector('img[data-logo]')); return; }
  const sw = e.target.closest('.pf-sw');
  if (!sw) return;
  const note = sw.closest('.pf-case').querySelector('.pf-copied');
  try { await navigator.clipboard.writeText(sw.dataset.hex); note.textContent = `${BR_TXT.copied[L()]}: ${sw.dataset.hex}`; }
  catch (x) { note.textContent = sw.dataset.hex; }
  clearTimeout(note._t); note._t = setTimeout(() => { note.textContent = ''; }, 2200);
});

/* ---------- reviews / reseñas ----------
   Dibuja la sección de reseñas, la calificación del hero y la animación.
   Los datos están en config.js → reviews. */

// Ícono de estrella (SVG) y fila de estrellas (de 0 a 5)
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" fill="currentColor" stroke="#15171C" stroke-width="1.4" stroke-linejoin="round"/></svg>';
const stars = (n) => `<span class="rv-stars" role="img" aria-label="${n}/5">${STAR.repeat(Math.max(0, Math.min(5, Math.round(n))))}</span>`;

// Iniciales para el avatar cuando no hay foto ("Tacos El Vitor" → "TV")
const initials = (text) => {
  const words = String(text).trim().split(/\s+/);
  return (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : '')).toUpperCase();
};

// Textos fijos de la sección en los dos idiomas
const RV_TXT = {
  count:     { en: (n) => `${n} client reviews`, es: (n) => `${n} reseñas de clientes` },
  heroProof: { en: 'what our clients say', es: 'lo que dicen nuestros clientes' },
  more:      { en: 'Read full review', es: 'Leer reseña completa' },
  less:      { en: 'Show less', es: 'Ver menos' },
  site:      { en: 'See their site', es: 'Ver su sitio' },
  prev:      { en: 'Previous reviews', es: 'Reseñas anteriores' },
  next:      { en: 'Next reviews', es: 'Siguientes reseñas' },
  dot:       { en: 'Go to review', es: 'Ir a la reseña' },
  translated: { en: { es: 'Translated from Spanish' }, es: { en: 'Traducido del inglés' } }
};

const rvSeen = new Set(); // tarjetas que ya se animaron (no se repite al cambiar de idioma)
let rvObserver = null;

// Arma el HTML de una tarjeta
function reviewCard(r, i, l) {
  const paragraphs = [].concat(r['text_' + l] || r.text_en || r.text_es);
  // Las reseñas largas se recortan con botón "Leer más", salvo que fullReviews sea true
  const isLong = !CONFIG.fullReviews && paragraphs.join(' ').length > 320;
  const who = r.name || r.business;
  const sub = r.name ? [r['role_' + l], r.business].filter(Boolean).join(' · ') : (r['about_' + l] || '');
  const note = r.lang && r.lang !== l ? (RV_TXT.translated[l][r.lang] || '') : '';
  const avatar = r.photo ? `<img src="${esc(ruta(r.photo))}" alt="" loading="lazy">` : esc(initials(who));
  const animate = !reduce && !rvSeen.has(i);

  return `
    <article class="rv${animate ? ' pre' : ''}" data-i="${i}">
      <span class="rv-mark" aria-hidden="true">“</span>
      ${stars(r.stars || 5)}
      ${r['headline_' + l] ? `<h3>“${esc(r['headline_' + l])}”</h3>` : ''}
      <div class="rv-text${isLong ? ' clamp' : ''}" id="rvt${i}">${paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
      ${isLong ? `<button class="rv-more" type="button" aria-expanded="false" aria-controls="rvt${i}">${RV_TXT.more[l]}</button>` : ''}
      ${note ? `<p class="rv-note">${note}</p>` : ''}
      <div class="rv-who">
        <span class="rv-av">${avatar}</span>
        <span><b>${esc(who)}</b><small>${esc(sub)}</small></span>
        ${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${RV_TXT.site[l]} →</a>` : ''}
      </div>
    </article>`;
}

function renderReviews() {
  const list = (CONFIG.reviews || []).filter((r) => r && (r.text_en || r.text_es));
  if (!list.length) return; // sin reseñas, la sección se queda oculta
  const l = L();

  // Calificación promedio (junto al título y debajo de los botones del hero)
  const avg = list.reduce((sum, r) => sum + (r.stars || 5), 0) / list.length;
  $('#rvScore').innerHTML = `<b>${avg.toFixed(1)}</b><span>${stars(avg)}<br>${RV_TXT.count[l](list.length)}</span>`;
  const proof = $('#heroProof');
  proof.innerHTML = `${stars(avg)}<span><b>${avg.toFixed(1)}</b> · ${RV_TXT.heroProof[l]} →</span>`;
  proof.hidden = false;

  // Tarjetas (con 3 o más se acomodan en fila deslizable)
  const grid = $('#rvGrid');
  grid.classList.toggle('row', list.length > 2);
  grid.innerHTML = list.map((r, i) => reviewCard(r, i, l)).join('');
  $('#reviews').hidden = false;
  setupCarousel(list.length > 2);

  // Animación: cada tarjeta aparece cuando llega a la pantalla
  if (!('IntersectionObserver' in window)) { $$('.rv.pre').forEach((c) => c.classList.remove('pre')); return; }
  if (rvObserver) rvObserver.disconnect();
  // En cuadrícula cada tarjeta aparece al llegar a la pantalla; en carrusel aparecen todas juntas
  // (si no, las que están a un lado se quedarían invisibles hasta deslizarlas).
  const reveal = (card) => {
    const i = +card.dataset.i;
    setTimeout(() => card.classList.remove('pre'), Math.min(i, 3) * 160); // una tras otra
    rvSeen.add(i);
  };
  rvObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    if (entry.target === grid) $$('.rv.pre').forEach(reveal); else reveal(entry.target);
    rvObserver.unobserve(entry.target);
  }), { threshold: 0.2 });
  if (grid.classList.contains('row')) rvObserver.observe(grid);
  else $$('.rv.pre').forEach((card) => rvObserver.observe(card));
}

/* ---------- carrusel de reseñas ----------
   Rota solo cada RV_DELAY ms. Se pausa si la persona pasa el mouse, toca o enfoca
   la sección, abre una reseña completa, cambia de pestaña o la sección no está en pantalla.
   Con "reducir movimiento" activado no rota solo (las flechas y puntitos sí funcionan). */
const RV_DELAY = 7000;
const rv = { on: false, pos: [], cur: 0, elapsed: 0, hover: false, focus: false, seen: false, timer: null };

// Posiciones donde se puede detener el carrusel (en computadora se ven 2, así que hay menos "páginas")
function rvPositions() {
  const grid = $('#rvGrid'), pad = parseFloat(getComputedStyle(grid).paddingLeft) || 0;
  const max = grid.scrollWidth - grid.clientWidth;
  return [...new Set([...grid.children].map((c) => Math.round(Math.min(c.offsetLeft - pad, max))))].sort((a, b) => a - b);
}
function rvDrawDots() {
  const l = L();
  rv.pos = rvPositions();
  $('#rvDots').innerHTML = rv.pos.map((_, i) =>
    `<button type="button" data-go="${i}" aria-label="${RV_TXT.dot[l]} ${i + 1}"${i === rv.cur ? ' aria-current="true"' : ''}></button>`).join('');
  $$('#rvNav .rv-arrow').forEach((b) => b.setAttribute('aria-label', +b.dataset.dir < 0 ? RV_TXT.prev[l] : RV_TXT.next[l]));
}
function rvMark(i) {
  rv.cur = i; rv.elapsed = 0;
  $$('#rvDots button').forEach((d, k) => {
    if (k === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    d.style.setProperty('--p', '0%');
  });
}
function rvGo(i) {
  if (!rv.pos.length) return;
  i = (i + rv.pos.length) % rv.pos.length; // al llegar al final regresa a la primera
  $('#rvGrid').scrollTo({ left: rv.pos[i], behavior: reduce ? 'auto' : 'smooth' });
  rvMark(i);
}
function setupCarousel(on) {
  rv.on = on;
  $('#rvNav').hidden = !on;
  if (!on) return;
  rv.cur = 0; rv.elapsed = 0;
  rvDrawDots();
  if (rv.timer) return; // los eventos y el reloj se instalan una sola vez

  const grid = $('#rvGrid'), sec = $('#reviews');
  // Reloj: suma tiempo solo cuando nada lo pausa, y llena el puntito actual
  rv.timer = setInterval(() => {
    const open = !!grid.querySelector('.rv-more[aria-expanded="true"]');
    if (!rv.on || reduce || document.hidden || rv.hover || rv.focus || open || !rv.seen) return;
    rv.elapsed += 100;
    const dot = $$('#rvDots button')[rv.cur];
    if (dot) dot.style.setProperty('--p', Math.min(100, rv.elapsed / RV_DELAY * 100) + '%');
    if (rv.elapsed >= RV_DELAY) rvGo(rv.cur + 1);
  }, 100);

  // Pausas: solo con el mouse encima de las tarjetas (no en celular, donde el toque no "sale"),
  // y solo con foco de teclado (un clic en las flechas no debe dejarlo pausado).
  grid.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') rv.hover = true; });
  grid.addEventListener('pointerleave', () => { rv.hover = false; });
  sec.addEventListener('focusin', (e) => { rv.focus = e.target.matches(':focus-visible') && !e.target.closest('.rv-nav'); });
  sec.addEventListener('focusout', (e) => { if (!sec.contains(e.relatedTarget)) rv.focus = false; });
  grid.addEventListener('pointerdown', () => { rv.elapsed = 0; }); // si lo tocan, el conteo vuelve a empezar
  new IntersectionObserver((es) => { rv.seen = es[0].isIntersecting; }, { threshold: 0.25 }).observe(grid);

  // Flechas y puntitos
  $('#rvNav').addEventListener('click', (e) => {
    const arrow = e.target.closest('.rv-arrow'), dot = e.target.closest('[data-go]');
    if (arrow) rvGo(rv.cur + +arrow.dataset.dir);
    if (dot) rvGo(+dot.dataset.go);
  });
  grid.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); rvGo(rv.cur + (e.key === 'ArrowRight' ? 1 : -1)); }
  });

  // Si la persona desliza con el dedo, el puntito sigue a la tarjeta que quedó
  let settle;
  grid.addEventListener('scroll', () => {
    clearTimeout(settle);
    settle = setTimeout(() => {
      if (!rv.on || !rv.pos.length) return;
      const x = grid.scrollLeft;
      const near = rv.pos.reduce((best, p, k) => Math.abs(p - x) < Math.abs(rv.pos[best] - x) ? k : best, 0);
      if (near !== rv.cur) rvMark(near);
    }, 120);
  });
  // Al cambiar el tamaño de la pantalla cambia cuántas se ven a la vez
  let rs;
  addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { if (rv.on) { rvDrawDots(); rvGo(Math.min(rv.cur, rv.pos.length - 1)); } }, 200); });
}

// Botón "Leer reseña completa" / "Ver menos"
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.rv-more');
  if (!btn) return;
  const text = $('#' + btn.getAttribute('aria-controls'));
  const open = !text.classList.toggle('clamp');
  btn.setAttribute('aria-expanded', String(open));
  btn.textContent = open ? RV_TXT.less[L()] : RV_TXT.more[L()];
});

/* ---------- urgency countdown ---------- */
let wasOn = launchOn();
function tick() {
  if (!end || isNaN(end)) return;
  const ms = end - Date.now();
  if (ms <= 0) { $('#promo').hidden = true; $('#deadline').hidden = true; if (wasOn) { wasOn = false; setCur(cur); } return; }
  if (!rises(cur)) { $('#promo').hidden = true; $('#deadline').hidden = true; return; } // en esta moneda no suben: sin contador
  const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
  const t = `${d}d ${h}h ${m}m ${String(s).padStart(2, '0')}s`;
  $$('[data-clock]').forEach((c) => c.textContent = t);
  $$('[data-enddate]').forEach((e) => e.textContent = fmtDate(end, L()));
  const sp = $('[data-spots]'), n = CONFIG.spotsLeft;
  if (typeof n === 'number' && n > 0) { sp.hidden = false; sp.textContent = L() === 'es' ? `Quedan ${n} lugares este mes.` : `Only ${n} spots left this month.`; } else sp.hidden = true;
  $('#promo').hidden = false; $('#deadline').hidden = false;
}
const timer = setInterval(tick, 1000);

/* ---------- lead sending ---------- */
// Los datos se revisan otra vez en el servidor (función nuevo_prospecto de Supabase),
// que además pone límites contra spam. Si algo falla, se lanza un error y el formulario avisa.
async function sendLead(fields) {
  const cfg = CONFIG.leads || {};
  if (!cfg.url) return 'demo';
  const r = await fetch(cfg.url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: cfg.llavePublica },
    body: JSON.stringify({ p: { ...fields, lang: L(), currency: cur, page: location.href.split('#')[0] } }),
  });
  if (!r.ok) throw new Error('lead ' + r.status);
  store.set('sc-lead', '1');
  return 'ok';
}
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const T = { req: { en: 'Please fill in your name, a valid email and your business type.', es: 'Escribe tu nombre, un correo válido y tu tipo de negocio.' },
  req2: { en: 'Please add your name and a valid email.', es: 'Escribe tu nombre y un correo válido.' },
  fail: { en: 'Could not send. Please try again.', es: 'No se pudo enviar. Intenta de nuevo.' } };

/* ---------- main coupon form ---------- */
const form = $('#leadForm'), err = $('#formErr'), plan = $('#f-plan');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = form.elements, l = L(), bad = [];
  if (!f.name.value.trim()) bad.push(f.name);
  if (!emailOk(f.email.value.trim())) bad.push(f.email);
  if (!f.business.value.trim()) bad.push(f.business);
  [f.name, f.email, f.business].forEach((i) => i.setAttribute('aria-invalid', String(bad.includes(i))));
  if (bad.length) { err.textContent = T.req[l]; bad[0].focus(); return; }
  err.textContent = '';
  const btn = form.querySelector('[type=submit]'); btn.disabled = true;
  try {
    const r = await sendLead({ name: f.name.value.trim(), email: f.email.value.trim().toLowerCase(), phone: f.phone.value.trim(),
      business: f.business.value.trim(), package: f.package.value, smsConsent: f.smsConsent.checked ? 'yes' : 'no',
      marketing: f.marketing.checked ? 'yes' : 'no', care: f.care.checked ? 'yes' : 'no', source: 'coupon-form' });
    if (r === 'demo') $('#demoNote').hidden = false;
    $('.deal').classList.add('sent'); $('#done').classList.add('on');
  } catch (x) { btn.disabled = false; err.textContent = T.fail[l]; }
});

/* ---------- buy buttons ---------- */
$$('[data-buy]').forEach((b) => b.addEventListener('click', () => {
  const k = b.dataset.buy, withC = k === 'care' || !!bundle[k];
  // Con la promo Care encendida se usa el enlace "landingCare" / "siteCare" de config.js
  const links = CONFIG.stripe[cur] || {}, link = bundle[k] ? links[k + 'Care'] : links[k];
  if (link) { location.href = link; return; }
  if (k !== 'care') plan.value = k;
  if (cbPct()) $('#f-care').checked = withC;
  $('#deal').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  setTimeout(() => $('#f-name').focus({ preventScroll: true }), 500);
}));

/* ---------- quote popup ---------- */
const dlg = $('#quote'); let qBiz = null;
const openQuote = (biz) => {
  if (dlg.open) return;
  dlg.classList.remove('done');
  if (biz) pickBiz(biz); else { qBiz = null; dlg.classList.remove('step2'); }
  if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  sess.set('sc-quote-seen', '1');
};
const closeQuote = () => { if (dlg.open) dlg.close(); else dlg.removeAttribute('open'); };
function pickBiz(k) {
  qBiz = k; $('#qFor').textContent = BIZ.find((b) => b.k === k)[L()];
  $$('#chips button').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.biz === k)));
  dlg.classList.add('step2'); setTimeout(() => $('#q-name').focus(), 50);
}
document.addEventListener('click', (e) => {
  const q = e.target.closest('[data-quote]')
  if (q && !String(q.href || '').startsWith('https://wa.me/')) { e.preventDefault(); openQuote(); return; }   // con WhatsApp, el enlace abre el chat
  const b = e.target.closest('[data-biz]'); if (!b) return;
  if (b.closest('#chips')) pickBiz(b.dataset.biz); else openQuote(b.dataset.biz);
});
$('#qBack').addEventListener('click', (e) => { e.preventDefault(); dlg.classList.remove('step2'); });
$('#qClose').addEventListener('click', closeQuote); $('#qOk').addEventListener('click', closeQuote);
dlg.addEventListener('click', (e) => { if (e.target === dlg) closeQuote(); });
$('#quoteForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target.elements, l = L(), qErr = $('#qErr');
  if (!f.name.value.trim() || !emailOk(f.email.value.trim())) { qErr.textContent = T.req2[l]; (f.name.value.trim() ? f.email : f.name).focus(); return; }
  qErr.textContent = '';
  try {
    const r = await sendLead({ name: f.name.value.trim(), email: f.email.value.trim().toLowerCase(), phone: f.phone.value.trim(),
      business: BIZ.find((b) => b.k === qBiz).en, package: 'quote', smsConsent: 'no', marketing: 'no', source: 'quote-popup' });
    if (r === 'demo') $('[data-demo]').hidden = false;
    dlg.classList.add('done');
  } catch (x) { qErr.textContent = T.fail[l]; }
});
// La ventana automática de cotización solo sale en Páginas web (la que tiene el cupón #deal).
const canAuto = () => existe('#deal') && CONFIG.quotePopupDelay > 0 && !sess.get('sc-quote-seen') && !store.get('sc-lead') && !$('.deal').classList.contains('sent');
if (CONFIG.quotePopupDelay > 0) setTimeout(() => { if (canAuto()) openQuote(); }, CONFIG.quotePopupDelay * 1000);
document.addEventListener('mouseout', (e) => { if (!e.relatedTarget && e.clientY <= 0 && canAuto()) openQuote(); });

/* ---------- WhatsApp + contact ---------- */
if (CONFIG.whatsapp) {
  const wa = $('#wa'); wa.hidden = false;
  const deWeb = root.dataset.pagina === 'web';
  const msgWa = () => encodeURIComponent(L() === 'es' ? (deWeb ? 'Hola SmallClick, quiero información para mi página web.' : 'Hola SmallClick, quiero información.')
    : (deWeb ? 'Hi SmallClick, I want info about a website.' : 'Hi SmallClick, I want some info.'));
  wa.addEventListener('click', (e) => { wa.href = 'https://wa.me/' + CONFIG.whatsapp.replace(/\D/g, '') + '?text=' + msgWa(); });
  wa.target = '_blank'; wa.rel = 'noopener';
}
/* Contacto: se muestra el correo y/o WhatsApp solo si están en config.js */
const waNum = (CONFIG.whatsapp || '').replace(/\D/g, '');
const waShow = waNum ? 'WhatsApp' : '';   // el número NO se muestra como texto; solo se usa dentro del enlace
const waLink = () => 'https://wa.me/' + waNum + '?text=' + encodeURIComponent(L() === 'es' ? 'Hola SmallClick, quiero información para mi página web.' : 'Hi SmallClick, I want info about a website.');
const setContact = (a, kind) => {
  if (!a) return;
  if (kind === 'mail') { a.hidden = !CONFIG.email; if (CONFIG.email) { a.href = 'mailto:' + CONFIG.email; a.textContent = CONFIG.email; } }
  else { a.hidden = !waNum; if (waNum) { a.textContent = waShow; a.addEventListener('click', () => { a.href = waLink(); }); a.href = waLink(); } }
};
setContact($('#mailLink'), 'mail'); setContact($('#finalWa'), 'wa');
if (waNum) { const sw = $('#stickyWa'); sw.hidden = false; sw.href = waLink(); sw.addEventListener('click', () => { sw.href = waLink(); }); }
$('#finalContact').hidden = !CONFIG.email && !waNum;

/* ---------- menú de celular ---------- */
const menu = $('#menu'), menuBtn = $('#menuBtn');
$('#menuNav').innerHTML = $('header .bar nav').innerHTML;                 // mismos enlaces que el menú de arriba
setContact($('#menuMail'), 'mail'); setContact($('#menuWa'), 'wa');
$('.menu-contact').hidden = !CONFIG.email && !waNum;
const setHeaderH = () => root.style.setProperty('--hh', $('header').getBoundingClientRect().bottom + 'px');
function openMenu() {
  setHeaderH();
  menu.hidden = false; root.classList.add('menu-open');
  menuBtn.setAttribute('aria-expanded', 'true');
  menuBtn.setAttribute('aria-label', L() === 'es' ? 'Cerrar menú' : 'Close menu');
  requestAnimationFrame(() => menu.classList.add('on'));             // entra con animación
  setTimeout(() => $('#menuNav a').focus({ preventScroll: true }), 60);
}
function closeMenu(focusBtn) {
  if (menu.hidden) return;
  menu.classList.remove('on'); root.classList.remove('menu-open');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.setAttribute('aria-label', L() === 'es' ? 'Abrir menú' : 'Open menu');
  setTimeout(() => { menu.hidden = true; }, reduce ? 0 : 250);
  if (focusBtn) menuBtn.focus({ preventScroll: true });   // sin brincar al inicio de la página
}
menuBtn.addEventListener('click', () => (menu.hidden ? openMenu() : closeMenu(true)));
menu.addEventListener('click', (e) => { if (e.target.closest('a, [data-quote]')) closeMenu(); }); // al elegir algo, se cierra
document.addEventListener('keydown', (e) => {
  if (menu.hidden) return;
  if (e.key === 'Escape') closeMenu(true);
  if (e.key === 'Tab') { // el foco no se sale del menú
    const items = [menuBtn, ...$$('a:not([hidden]), button', menu)], first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
addEventListener('resize', () => { if (innerWidth > 1100) closeMenu(); else if (!menu.hidden) setHeaderH(); });

/* ---------- servicios ---------- */
const SVC_ICONS = {
  web: 'M3 5h18v12H3zM8 21h8M12 17v4',
  calendar: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M8 14h3',
  card: 'M3 5h18v14H3zM7 10a2 2 0 1 0 4 0 2 2 0 0 0-4 0M6 16c.6-1.6 1.8-2.5 3-2.5s2.4.9 3 2.5M14 9h4M14 13h4',
  brand: 'M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z',
  motion: 'M5 4l14 8-14 8zM2 8h2M1 12h3M2 16h2',
  social: 'M4 4h16v16H4zM4 9h16M9 4v16',
  cube: 'M12 2l9 5v10l-9 5-9-5V7zM12 22V12M21 7l-9 5-9-5',
  megaphone: 'M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1zM17 8a5 5 0 0 1 0 8M20 5a9 9 0 0 1 0 14'
};
function renderServices() {
  // En el inicio, Agenda, Tarjeta y Páginas web ya salen arriba como productos: aquí solo los demás servicios.
  const productos = /^(agenda|tarjeta|web)\//;
  const list = (CONFIG.services || []).filter((x) => !(root.dataset.pagina === 'inicio' && productos.test(x.link || '')));
  if (!list.length) return;                                   // sin servicios, la sección se queda oculta
  const l = L(), es = l === 'es', p = priceTable()[cur] || {};
  $('#svcGrid').innerHTML = list.map((x) => {
    const ic = SVC_ICONS[x.icon] ? `<span class="svc-ic">${icon(SVC_ICONS[x.icon])}</span>` : '';
    const from = x.fromPrice && p[x.fromPrice] ? `<span class="svc-from">${es ? 'Desde' : 'From'} ${esc(money(p[x.fromPrice], cur))} ${cur}</span>` : '';
    // Sin página propia: "Hablar con SmallClick" abre el WhatsApp del asistente con el servicio ya escrito.
    const numWa = String(CONFIG.whatsapp || '').replace(/\D/g, '');
    const label = x['cta_' + l] || (numWa ? (es ? 'Hablar con SmallClick' : 'Talk to SmallClick') : (es ? 'Cotizar gratis' : 'Get a free quote'));
    const textoWa = es ? `Hola SmallClick, quiero información de: ${x.title_es || ''}.` : `Hi SmallClick, I want info about: ${x.title_en || ''}.`;
    const go = x.link ? `<a class="svc-go" href="${esc(ruta(x.link))}">${esc(label)} →</a>`
      : numWa ? `<a class="svc-go" href="${esc('https://wa.me/' + numWa + '?text=' + encodeURIComponent(textoWa))}" target="_blank" rel="noopener">${esc(label)} →</a>`
      : `<button class="svc-go" type="button" data-quote>${esc(label)} →</button>`;
    return `<article class="svc">${ic}<h3>${esc(x['title_' + l] || '')}</h3><p>${esc(x['text_' + l] || '')}</p>${from}${go}</article>`;
  }).join('');
  $('#services').hidden = false;
}

/* ---------- Agenda digital: precio "desde" y botón "Pide tu agenda" (config.js → agenda) ---------- */
function renderAgenda() {
  const ag = CONFIG.agenda; if (!ag) return;
  const es = L() === 'es', p = (ag.prices || {})[cur], trial = Number(ag.trialDays) || 0;
  const el = $('#agPrice');
  if (el && p && p.basico) {
    el.innerHTML = `${es ? 'Desde' : 'From'} ${esc(money(p.basico, cur))} ${cur} ${es ? 'al mes' : 'a month'}` +
      (trial ? `<small>${es ? `Pruébala ${trial} días gratis` : `Try it free for ${trial} days`}</small>` : '');
    el.hidden = false;
  }
  // Tarjetas de productos del inicio: precio de la agenda y de la tarjeta digital.
  const mes = es ? 'al mes' : 'a month';
  $$('[data-prod-precio="agenda"]').forEach((x) => { if (p && p.basico) x.textContent = `${es ? 'Desde' : 'From'} ${money(p.basico, cur)} ${cur} ${mes}${trial ? (es ? ` · ${trial} días gratis` : ` · ${trial} days free`) : ''}`; });
  // Botones "Crea mi agenda desde…": el precio sale de config.js, en la moneda del visitante.
  $$('[data-crea-agenda]').forEach((x) => { x.textContent = (es ? 'Crea mi agenda' : 'Create my booking page') + (p && p.basico ? ` ${es ? 'desde' : 'from'} ${money(p.basico, cur)} ${mes}` : ''); });
  const tj = (ag.tarjeta || {})[cur];
  $$('[data-prod-precio="tarjeta"]').forEach((x) => { if (tj != null) x.textContent = `${money(tj, cur)} ${cur} ${mes} · ${es ? 'gratis en Premium' : 'free with Premium'}`; });
  const wa = $('#agWa');
  if (wa && waNum) {
    wa.href = 'https://wa.me/' + waNum + '?text=' + encodeURIComponent(es ? 'Hola SmallClick, quiero saber más de la Agenda digital para mi negocio.' : 'Hi SmallClick, I want to know more about the booking page for my business.');
  }
}

/* ---------- franja "Ya confían en nosotros" ---------- */
function renderTrust() {
  const list = (CONFIG.portfolio || []).filter((x) => x.name);
  if (!list.length) return;
  const l = L();
  $('#trustList').innerHTML = list.map((x) => {
    // Logo del cliente si lo agregaste en config.js; si no, sus iniciales
    const pic = x.logo ? `<img src="${esc(ruta(x.logo))}" alt="" loading="lazy" width="38" height="38">` : `<i class="trust-av">${esc(initials(x.name))}</i>`;
    return `<li><a href="${existe('#work') ? '#work' : RAIZ + 'web/#work'}">${pic}<span><b>${esc(x.name)}</b><small>${esc((x['type_' + l] || '').split('·')[0].trim())}</small></span></a></li>`;
  }).join('');
  $('#trust').hidden = false;
}

/* ---------- menú: marca la sección donde estás ---------- */
function watchSections() {
  if (!('IntersectionObserver' in window)) return;
  const secs = [...new Set($$('header .bar nav a').map((a) => a.getAttribute('href')).filter((h) => /^#[\w-]+$/.test(h)))].map((h) => document.querySelector(h)).filter(Boolean);
  const visible = new Set();
  const mark = () => {
    const now = secs.find((x) => visible.has(x)), id = now ? '#' + now.id : null;
    $$('header .bar nav a, #menuNav a').forEach((a) => (a.getAttribute('href') === id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  };
  // Cuenta como "actual" la sección que cruza la franja central de la pantalla
  const io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target))); mark(); },
    { rootMargin: '-40% 0px -55% 0px' });
  secs.forEach((x) => io.observe(x));
}

/* ---------- botón fijo de abajo (celular) ---------- */
function watchSticky() {
  if (!existe('.sticky')) return;                       // el inicio no tiene barra fija de cupón
  const st = $('.sticky'), heroCta = $('.hero .ctas'), deal = $('#deal');
  if (!existe('.hero .ctas') || !('IntersectionObserver' in window)) { st.classList.add('show'); return; }
  let pastHero = false, inDeal = false;
  const upd = () => st.classList.toggle('show', pastHero && !inDeal);
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; upd(); }).observe(heroCta);
  new IntersectionObserver(([e]) => { inDeal = e.isIntersecting; upd(); }, { threshold: 0.15 }).observe(deal);
}

/* ---------- entrada suave de los bloques ---------- */
function armReveal() {
  if (reduce || !('IntersectionObserver' in window)) return;
  const items = $$('.head, .svc, .pf-feat, .pf-card, .pf-case, .pf-next, .step, .plan, .care-promo, .deal, .faq-list, #faq details, .final .wrap');
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;   // lo que ya se ve al cargar no se anima
    el.classList.add('reveal'); io.observe(el);
  });
}

/* ---------- pie de página ---------- */
const SOC_ICONS = {
  facebook: 'M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8z',
  instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM17.5 6.5h.01',
  tiktok: 'M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.5 2.3 4.3 5 4.6'
};
function renderFooter() {
  $('#footNav').innerHTML = $$('header .bar nav a, header .productos a:not([aria-current])').map((a) => `<li><a href="${a.getAttribute('href')}">${a.innerHTML}</a></li>`).join(''); // mismos enlaces que el menú
  setContact($('#footMail'), 'mail'); $('#footMail').parentElement.hidden = !CONFIG.email;
  setContact($('#footWa'), 'wa'); $('#footWaLi').hidden = !waNum;
  // Pie de página: "Hablar con SmallClick" va al WhatsApp del asistente (si no hay número, abre el formulario).
  const hablar = $('#footHablar')
  if (hablar && waNum) { hablar.href = waLink(); hablar.target = '_blank'; hablar.rel = 'noopener'; $('#footWaLi').hidden = true }
  const soc = CONFIG.social || {};
  $('#footSoc').innerHTML = Object.keys(SOC_ICONS).filter((k) => soc[k]).map((k) =>
    `<a href="${esc(soc[k])}" target="_blank" rel="noopener" aria-label="${k[0].toUpperCase() + k.slice(1)}">${icon(SOC_ICONS[k])}</a>`).join('');
  $('#year').textContent = new Date().getFullYear();
}

// Pestañas de productos: en celular, centra la de la página actual para que siempre se vea.
  { const t = document.querySelector('.productos [aria-current="page"]'); if (t) { const c = t.parentElement; c.scrollLeft = t.offsetLeft - (c.clientWidth - t.offsetWidth) / 2 } }
/* ---------- start ---------- */
let startLang = store.get('sc-lang') || ((navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en');
setCur(cur);
setLang(startLang);
renderFooter(); watchSections(); watchSticky(); armReveal();
}
