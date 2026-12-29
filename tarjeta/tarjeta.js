/* =====================================================================
   TARJETA DIGITAL SMALLCLICK · lógica de la página de venta
   - Idioma (EN/ES) y moneda (USD/MXN), recordados igual que en el resto del sitio.
   - Precio mensual y anual desde config.js → agenda.tarjeta (y "gratis en Premium").
   - Botones "Quiero mi tarjeta": al registro autónomo (o WhatsApp si registro está apagado).
     El número nunca se muestra como texto en la página.
   - Barra fija en celular que aparece al pasar la portada.
   ===================================================================== */
(() => {
  const C = window.SC_CONFIG || {}
  const TJ = (C.agenda || {}).tarjeta || {}
  const root = document.documentElement
  const $ = (s, r = document) => r.querySelector(s)
  const $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const store = { get: (k) => { try { return localStorage.getItem(k) } catch (e) { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} } }
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
  const L = () => root.dataset.lang
  const waNum = String(C.whatsapp || '').replace(/\D/g, '')
  const money = (n, c) => '$' + n.toLocaleString(c === 'MXN' ? 'es-MX' : 'en-US')
  let cur = window.SC_MONEDA ? window.SC_MONEDA.inicial() : 'MXN'
  if (TJ[cur] == null) cur = 'MXN'
  const waLink = () => 'https://wa.me/' + waNum + '?text=' + encodeURIComponent(L() === 'es'
    ? 'Hola SmallClick, quiero mi Tarjeta digital.' : 'Hi SmallClick, I want my digital business card.')

  // Tres formas de tenerla: al mes, al año o incluida en Premium. Todos los precios salen de config.js.
  function pintarPlanes(es, precio, anual) {
    const AG = C.agenda || {}, premium = ((AG.prices || {})[cur] || {}).premium
    const link = (q) => AG.registro ? `${AG.appUrl}/registro/?${q}` : (waNum ? waLink() : '#faq')
    const enPesos = (n, per) => cur !== 'MXN' && n ? `<p class="anual">${es ? 'Se cobra en pesos mexicanos' : 'Charged in Mexican pesos'}: ${esc(money(n, 'MXN'))} MXN ${per}</p>` : ''
    const mes = es ? '/ mes' : '/ month', ano = es ? '/ año' : '/ year'
    const trae = es ? ['8 estilos, con tu logo y colores', 'WhatsApp, redes, ubicación y código QR', 'Servicios con precios y hasta 12 fotos']
                    : ['8 styles, with your logo and colors', 'WhatsApp, social media, location and QR code', 'Services with prices and up to 12 photos']
    const planes = [
      { n: es ? 'Mensual' : 'Monthly', why: es ? 'Pagas mes a mes y cancelas cuando quieras.' : 'Pay month to month, cancel anytime.', p: precio, per: mes, mx: TJ.MXN, li: trae, q: 'producto=tarjeta', btn: es ? 'Quiero mi tarjeta' : 'I want my card' },
      { n: es ? 'Anual' : 'Yearly', why: es ? 'La misma tarjeta, con un solo pago al año.' : 'The same card, one payment a year.', p: anual, per: ano, mx: (TJ.anual || {}).MXN, li: trae, q: 'producto=tarjeta&ciclo=anio', btn: es ? 'Quiero la anual' : 'Get the yearly plan', hot: true,
        tag: es ? '2 meses gratis' : '2 months free', dia: anual && precio * 12 > anual ? (es ? `Ahorras ${money(precio * 12 - anual, cur)} al año` : `Save ${money(precio * 12 - anual, cur)} a year`) : '' },
      { n: es ? 'Tarjeta + agenda' : 'Card + booking page', why: es ? 'Plan Premium: tus clientes también apartan citas solos.' : 'Premium plan: customers also book appointments by themselves.', p: premium, per: mes, mx: ((AG.prices || {}).MXN || {}).premium,
        li: es ? ['Tarjeta digital incluida', 'Agenda de citas las 24 horas', 'Personas que atienden: sin límite'] : ['Digital card included', '24/7 booking page', 'Unlimited staff schedules'], q: 'plan=premium', btn: es ? 'Quiero las dos' : 'I want both' },
    ].filter((x) => x.p != null)
    $('#tjPlanes').innerHTML = planes.map((x, i) => `<article class="plan ${x.hot ? 'hot' : ''}" aria-labelledby="tj-pl-${i}">
      ${x.tag ? `<span class="tag">${esc(x.tag)}</span>` : ''}
      <h3 id="tj-pl-${i}">${esc(x.n)}</h3><p class="why">${esc(x.why)}</p>
      <div class="price">${esc(money(x.p, cur))} <small>${cur} ${x.per}</small></div>
      ${x.dia ? `<p class="dia">${esc(x.dia)}</p>` : ''}${enPesos(x.mx, x.per)}
      <ul>${x.li.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <a class="btn ${x.hot ? 'primary' : ''}" href="${esc(link(x.q))}">${esc(x.btn)}</a></article>`).join('')
    $$('.cur button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cur === cur)))
    $$('[data-duda]').forEach((a) => {
      a.hidden = !waNum
      if (waNum) a.href = 'https://wa.me/' + waNum + '?text=' + encodeURIComponent(es ? 'Hola SmallClick, tengo una duda sobre la Tarjeta digital.' : 'Hi SmallClick, I have a question about the digital card.')
    })
  }

  function render() {
    const es = L() === 'es', precio = TJ[cur], anual = (TJ.anual || {})[cur], mes = es ? '/ mes' : '/ month'
    if (precio != null) {
      const html = `<b>${esc(money(precio, cur))}</b> <small>${cur} ${mes}</small>
        ${anual ? `<span class="anual">${es ? 'o' : 'or'} ${esc(money(anual, cur))} ${es ? 'al año · 2 meses gratis' : 'a year · 2 months free'}</span>` : ''}
        ${cur !== 'MXN' && TJ.MXN ? `<span class="anual">${es ? 'Se cobra en pesos mexicanos' : 'Charged in Mexican pesos'}: ${esc(money(TJ.MXN, 'MXN'))} MXN ${mes}</span>` : ''}
        <span class="regalo">${es ? 'Gratis en el plan Premium de la agenda' : 'Free with the Premium booking plan'}</span>`
      $('#tarjetaPrecio').innerHTML = html
      $('#barraPrecio').innerHTML = `<b>${esc(money(precio, cur))}</b> <small>${cur} ${mes}</small>`
    }
    // Quiero mi tarjeta → WhatsApp con mensaje listo (sin número: baja al precio)
    $$('#tarjetaQuiero, #tjQuiero3, [data-wa=tarjeta]').forEach((a) => {
      // Registro autónomo: elige y paga en la app, su tarjeta se crea sola.
      if ((C.agenda || {}).registro) { a.href = `${C.agenda.appUrl}/registro/?producto=tarjeta`; a.removeAttribute('target'); return }
      if (waNum) { a.href = waLink(); a.target = '_blank'; a.rel = 'noopener' } else { a.href = '#precio'; a.removeAttribute('target') }
    })
    pintarPlanes(es, precio, anual)
    const m = $('#tarjetaMuestras'); if (m) m.href = TJ.muestras || '#estilos'
  }

  const setLang = (l) => {
    root.dataset.lang = l; root.lang = l; store.set('sc-lang', l)
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.set === l)))
    render()
  }
  $$('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.set)))
  $$('.cur button').forEach((b) => b.addEventListener('click', () => { cur = b.dataset.cur; if (window.SC_MONEDA) window.SC_MONEDA.guardar(cur); render() }))

  // Barra fija del celular: aparece al pasar la portada y se esconde en el precio y el cierre
  const barra = $('#barraMovil')
  if ('IntersectionObserver' in window && barra) {
    const vistos = new Set()
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? vistos.add(e.target) : vistos.delete(e.target)))
      barra.classList.toggle('ver', vistos.size === 0)
    }, { threshold: 0 })
    $$('.hero-band, #precio, .final').forEach((x) => io.observe(x))
  }

  // Pestañas de productos: en celular, centra la de la página actual para que siempre se vea.
  { const t = document.querySelector('.productos [aria-current="page"]'); if (t) { const c = t.parentElement; c.scrollLeft = t.offsetLeft - (c.clientWidth - t.offsetWidth) / 2 } }
  $('#year').textContent = new Date().getFullYear()
  setLang(root.dataset.lang || 'es')
})()
