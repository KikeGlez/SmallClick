/* =====================================================================
   AGENDA DIGITAL SMALLCLICK · lógica de la página de venta
   - Idioma (EN/ES) y moneda (USD/MXN), recordados igual que en el inicio.
   - Planes, "por día", prueba gratis y extras con los datos de config.js → agenda.
   - Botones de cada plan: al registro con pago (o WhatsApp si registro está apagado).
     El número nunca se muestra como texto en la página.
   - Barra fija en celular que aparece al pasar la portada.
   ===================================================================== */
(() => {
  const C = window.SC_CONFIG || {}
  const AG = C.agenda || {}
  const root = document.documentElement
  const $ = (s, r = document) => r.querySelector(s)
  const $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const store = { get: (k) => { try { return localStorage.getItem(k) } catch (e) { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} } }
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
  const L = () => root.dataset.lang
  const waNum = String(C.whatsapp || '').replace(/\D/g, '')
  const money = (n, c, dec = 0) => '$' + n.toLocaleString(c === 'MXN' ? 'es-MX' : 'en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec })
  const TRIAL = Number(AG.trialDays) || 0
  // Misma regla que todo el sitio (ver SC_MONEDA en config.js).
  let cur = window.SC_MONEDA ? window.SC_MONEDA.inicial() : 'MXN'

  // Giros: [español, inglés, color de su plantilla]
  const GIROS = [
    ['Barberías', 'Barbershops', '#d7263d'], ['Estéticas', 'Hair salons', '#b0306a'], ['Uñas', 'Nail salons', '#e04e72'],
    ['Spas', 'Spas', '#5d7a5a'], ['Consultorios', 'Clinics', '#0e7c86'], ['Dentistas', 'Dentists', '#1b8be0'],
    ['Psicólogos', 'Therapists', '#6b4fbb'], ['Nutriólogos', 'Nutritionists', '#e2662a'], ['Veterinarias', 'Vets', '#ea7a1c'],
    ['Reparación de celulares', 'Phone repair', '#2346d6'], ['Talleres mecánicos', 'Auto repair', '#f08c00'],
    ['Tatuajes', 'Tattoo studios', '#c62f2f'], ['Entrenadores', 'Personal trainers', '#ff5a1f'],
    ['Fotógrafos', 'Photographers', '#3d5afe'], ['Tutorías', 'Tutoring', '#ff7a59'], ['Y más', 'And more', '#FF5A36'],
  ]

  const PLANES = [
    { k: 'basico', en: 'Basic', es: 'Básico', why_en: 'For one person running their own schedule.', why_es: 'Para quien trabaja solo y quiere su agenda en orden.' },
    { k: 'pro', en: 'Pro', es: 'Pro', hot: true, why_en: 'For a team with front desk and staff.', why_es: 'Para un equipo con recepción y empleados.' },
    { k: 'premium', en: 'Premium', es: 'Premium', why_en: 'For big teams with several chairs or rooms.', why_es: 'Para equipos grandes con varias sillas o consultorios.' },
  ]

  // Registro autónomo en la app: /registro/?plan=pro (&ciclo=anio)
  const registro = (plan, ciclo) => `${AG.appUrl}/registro/?plan=${plan}${ciclo ? '&ciclo=' + ciclo : ''}`
  const waLink = (msgEs, msgEn) => 'https://wa.me/' + waNum + '?text=' + encodeURIComponent(L() === 'es' ? msgEs : msgEn)

  function render() {
    const es = L() === 'es', p = (AG.prices || {})[cur] || {}, anual = (AG.annual || {})[cur] || {}
    // Precios en los ejemplos de "¿Qué plan me conviene?" (misma moneda que los planes)
    $$('[data-precio-plan]').forEach((el) => { const v = p[el.dataset.precioPlan]; el.textContent = v ? `${money(v, cur)} ${cur} ${es ? 'al mes' : 'a month'}` : '' })
    const lim = AG.limits || {}
    const mes = es ? '/ mes' : '/ month'
    const dia = (n) => money(n / 30, cur, 2) + (es ? ' al día' : ' a day')
    const prueba = TRIAL ? (es ? `${TRIAL} días gratis, cancela cuando quieras` : `${TRIAL} days free, cancel anytime`) : ''

    // Giros
    $('#giros').innerHTML = GIROS.map(([gEs, gEn, col]) => `<li><i style="background:${col}" aria-hidden="true"></i>${esc(es ? gEs : gEn)}</li>`).join('')

    // Precio en la portada: ancla de precio + equivalencia diaria + prueba
    if (p.basico) {
      $('#precioHero').innerHTML = `<b>${es ? 'Desde' : 'From'} ${esc(money(p.basico, cur))}</b> <span>${cur} ${mes}</span>
        <small>${es ? 'Equivale a' : 'That is'} ${esc(dia(p.basico))}${prueba ? ' · ' + esc(prueba) : ''}</small>`
      $('#precioHero').hidden = false
      $('#barraPrecio').innerHTML = `<small>${es ? 'Desde' : 'From'}</small> <b>${esc(money(p.basico, cur))}</b> <small>${cur} ${mes}</small>`
    }
    $('#pruebaTxt').textContent = prueba ? (es ? `Prueba ${TRIAL} días gratis en cualquier plan` : `Try any plan free for ${TRIAL} days`) : (es ? 'Planes mensuales' : 'Monthly plans')
    $('#finalTxt').textContent = prueba ? (es ? `Tu agenda contesta por ti las 24 horas. Pruébala ${TRIAL} días gratis.` : `Your booking page answers for you 24/7. Try it free for ${TRIAL} days.`) : (es ? 'Tu agenda contesta por ti, las 24 horas.' : 'Your booking page answers for you, 24/7.')

    // Planes
    $('#plans').innerHTML = PLANES.map((pl) => {
      const l = lim[pl.k] || {}
      const personas = l.staff == null ? (es ? 'Personas que atienden: sin límite' : 'Unlimited staff schedules') : es ? `${l.staff} ${l.staff === 1 ? 'persona que atiende' : 'personas que atienden'}` : `${l.staff} staff ${l.staff === 1 ? 'schedule' : 'schedules'}`
      const cuentas = l.users == null ? (es ? 'Cuentas con acceso: sin límite' : 'Unlimited panel accounts') : es ? `${l.users} cuentas con acceso al panel` : `${l.users} panel accounts`
      const extra = { basico: es ? 'Soporte por WhatsApp' : 'WhatsApp support', pro: es ? 'Roles: recepción y empleados' : 'Roles: front desk and staff', premium: es ? 'Tarjeta digital incluida · soporte prioritario' : 'Digital card included · priority support' }[pl.k]
      const precio = p[pl.k]
      return `<article class="plan ${pl.hot ? 'hot' : ''}" aria-labelledby="pl-${pl.k}">
        ${pl.hot ? `<span class="tag">${es ? 'Ideal para equipos' : 'Best for teams'}</span>` : ''}
        <h3 id="pl-${pl.k}">${esc(es ? pl.es : pl.en)}</h3>
        <p class="why">${esc(es ? pl.why_es : pl.why_en)}</p>
        <div class="price">${precio != null ? esc(money(precio, cur)) : '—'} <small>${cur} ${mes}</small></div>
        ${precio ? `<p class="dia">${es ? 'Equivale a' : 'That is'} ${esc(dia(precio))}</p>` : ''}
        ${cur !== 'MXN' && AG.prices?.MXN?.[pl.k] ? `<p class="anual">${es ? 'Se cobra en pesos mexicanos' : 'Charged in Mexican pesos'}: ${esc(money(AG.prices.MXN[pl.k], 'MXN'))} MXN ${mes}</p>` : ''}
        ${anual[pl.k] ? `<p class="anual">${es ? 'o' : 'or'} ${AG.registro ? `<a href="${esc(registro(pl.k, 'anio'))}">` : ''}<b>${esc(money(anual[pl.k], cur))}</b> ${es ? 'al año · 2 meses gratis' : 'a year · 2 months free'}${AG.registro ? '</a>' : ''}</p>` : ''}
        <ul>${[personas, cuentas, extra].map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        ${AG.registro
          ? `<a class="btn ${pl.hot ? 'primary' : ''}" href="${esc(registro(pl.k))}">`
          : `<a class="btn ${pl.hot ? 'primary' : ''}" target="_blank" rel="noopener" href="${esc(waLink(`Hola SmallClick, quiero probar la Agenda digital, plan ${pl.es}.`, `Hi SmallClick, I want to try the booking page, ${pl.en} plan.`))}">`}${prueba ? (AG.registro ? (es ? 'Empezar gratis' : 'Start free') : (es ? 'Probar gratis' : 'Try it free')) : (es ? `Quiero ${esc(pl.es)}` : `Get ${esc(pl.en)}`)}</a>
      </article>`
    }).join('')

    // Lo que traen TODOS los planes
    const todos = es
      ? ['Página con tu logo y tu link', 'Apartados 24/7 con confirmación por WhatsApp', 'Cero citas encimadas', 'Ubicación exacta en Google Maps', 'Calendario en tu celular', 'Accesible: letra grande y modo oscuro']
      : ['Page with your logo and link', '24/7 holds confirmed on WhatsApp', 'No double bookings', 'Exact Google Maps location', 'Calendar on your phone', 'Accessible: large text and dark mode']
    $('#todos').innerHTML = `<li class="tit">${es ? 'Todos los planes incluyen' : 'Every plan includes'}</li>` + todos.map((t) => `<li>${esc(t)}</li>`).join('')

    // Paquete Arranque: pago único = te la dejamos lista + los primeros meses del plan
    const AR = AG.arranque || {}, ar = AR[cur], meses = AR.months || 3
    const caja = $('#arranque')
    if (ar && caja) {
      caja.innerHTML = `<div class="ar-txt">
          <p class="ar-tag">${es ? 'Paquete Arranque · pago único' : 'Starter Pack · one-time payment'}</p>
          <h3>${es ? `Te la dejamos lista + ${meses} meses de tu plan` : `Done-for-you setup + ${meses} months of your plan`}</h3>
          <p>${es ? 'Cargamos tus servicios, precios, horario, logo y equipo. Tú solo compartes tu link y no piensas en pagos por ' + meses + ' meses.' : 'We load your services, prices, hours, logo and team. You just share your link and forget about payments for ' + meses + ' months.'}</p>
        </div>
        <ul class="ar-op">${PLANES.map((pl) => ar[pl.k] == null ? '' : `<li>
          <span>${esc(es ? pl.es : pl.en)}</span><b>${esc(money(ar[pl.k], cur))} <small>${cur}</small></b>
          <a class="btn ${pl.hot ? 'primary' : ''}" target="_blank" rel="noopener" href="${esc(waLink(`Hola SmallClick, quiero el Paquete Arranque, plan ${pl.es}.`, `Hi SmallClick, I want the Starter Pack, ${pl.en} plan.`))}">${es ? 'Lo quiero' : 'I want it'}</a></li>`).join('')}</ul>`
      caja.hidden = false
    }

    // Extra: diseño de logo
    const logo = (AG.logo || {})[cur]
    $('#extras').innerHTML = logo ? `<div class="extra"><div><b>${es ? '¿No tienes logo? Te lo diseñamos' : 'No logo? We design it'}</b><p>${es ? 'Listo para tu agenda y tus redes.' : 'Ready for your booking page and social media.'} ${esc(money(logo, cur))} ${cur} ${es ? 'pago único' : 'one time'}.</p></div>
        <a class="btn" target="_blank" rel="noopener" href="${esc(waLink('Hola SmallClick, quiero que me diseñen un logo.', 'Hi SmallClick, I want you to design my logo.'))}">${es ? 'Quiero mi logo' : 'Get my logo'}</a></div>` : ''

    // Botones "Prueba gratis" → WhatsApp con mensaje listo (si no hay número, bajan a los planes)
    $$('[data-wa=agenda]').forEach((a) => {
      if (AG.registro || !waNum) return   // con registro: bajan a los planes para elegir
      a.href = waLink('Hola SmallClick, quiero probar la Agenda digital para mi negocio.', 'Hi SmallClick, I want to try the booking page for my business.')
      a.target = '_blank'; a.rel = 'noopener'
    })
    // Botones "¿Dudas?" → WhatsApp con mensaje listo (sin número configurado, se esconden)
    $$('[data-duda]').forEach((a) => {
      a.hidden = !waNum
      if (waNum) a.href = waLink('Hola SmallClick, tengo una duda sobre la Agenda digital.', 'Hi SmallClick, I have a question about the booking page.')
    })

    // Reseñas reales de config.js. Hablan de páginas web y diseño, y así se dice en la página.
    const rs = (C.reviews || []).filter((r) => r && (r.headline_es || r.headline_en))
    $('#opiniones').hidden = !rs.length
    $('#opLista').innerHTML = rs.map((r) => `<li><blockquote>“${esc(es ? r.headline_es : r.headline_en)}”</blockquote>
      <p><b>${esc(r.business)}</b><small>${esc(es ? r.about_es : r.about_en)}</small></p></li>`).join('')

    $$('.cur button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cur === cur)))
  }

  const setLang = (l) => {
    root.dataset.lang = l; root.lang = l; store.set('sc-lang', l)
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.set === l)))
    render()
  }
  $$('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.set)))
  $$('.cur button').forEach((b) => b.addEventListener('click', () => { cur = b.dataset.cur; if (window.SC_MONEDA) window.SC_MONEDA.guardar(cur); render() }))

  // Barra fija del celular: aparece al pasar la portada y se esconde en los planes y el cierre
  const barra = $('#barraMovil')
  if ('IntersectionObserver' in window && barra) {
    const vistos = new Set()
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? vistos.add(e.target) : vistos.delete(e.target)))
      barra.classList.toggle('ver', vistos.size === 0)
    }, { threshold: 0 })
    $$('.hero-band, #planes, .final').forEach((x) => io.observe(x))
  }

  // Pestañas de productos: en celular, centra la de la página actual para que siempre se vea.
  { const t = document.querySelector('.productos [aria-current="page"]'); if (t) { const c = t.parentElement; c.scrollLeft = t.offsetLeft - (c.clientWidth - t.offsetWidth) / 2 } }
  // Demo y panel
  if (AG.demoUrl) { const d = $('#demo'); d.href = AG.demoUrl; d.hidden = false }
  $('#panelLink').href = (AG.appUrl || 'https://agenda.smallclick.com.mx') + '/entrar/'
  $('#year').textContent = new Date().getFullYear()

  setLang(L() === 'es' ? 'es' : 'en')
})()
