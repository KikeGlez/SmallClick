/* =====================================================================
   AGENDA DIGITAL SMALLCLICK · lógica de la página de venta
   - Idioma (EN/ES) y moneda (USD/MXN), recordados igual que en el inicio.
   - Planes, extras y "desde $..." con los precios de config.js → agenda.
   - Botones "Pide tu agenda" que abren WhatsApp con el mensaje listo.
     El número nunca se muestra como texto en la página.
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
  const money = (n, c) => '$' + n.toLocaleString(c === 'MXN' ? 'es-MX' : 'en-US', { maximumFractionDigits: 2 })
  // Misma regla que el inicio: moneda guardada, o pesos si el navegador está en español de México.
  let cur = store.get('sc-cur') || (/-mx$/i.test(navigator.language || '') ? 'MXN' : 'USD')

  // Giros: [clave, español, inglés, color de su plantilla]
  const GIROS = [
    ['barberia', 'Barberías', 'Barbershops', '#d7263d'], ['estetica', 'Estéticas', 'Hair salons', '#b0306a'], ['unas', 'Uñas', 'Nail salons', '#e04e72'],
    ['spa', 'Spas', 'Spas', '#5d7a5a'], ['medico', 'Consultorios', 'Clinics', '#0e7c86'], ['dentista', 'Dentistas', 'Dentists', '#1b8be0'],
    ['psicologo', 'Psicólogos', 'Therapists', '#6b4fbb'], ['nutriologo', 'Nutriólogos', 'Nutritionists', '#e2662a'], ['veterinaria', 'Veterinarias', 'Vets', '#ea7a1c'],
    ['reparaciones', 'Reparación de celulares', 'Phone repair', '#2346d6'], ['taller', 'Talleres mecánicos', 'Auto repair', '#f08c00'],
    ['tatuajes', 'Tatuajes', 'Tattoo studios', '#c62f2f'], ['entrenador', 'Entrenadores', 'Personal trainers', '#ff5a1f'],
    ['fotografo', 'Fotógrafos', 'Photographers', '#3d5afe'], ['tutorias', 'Tutorías', 'Tutoring', '#ff7a59'], ['otros', 'Y más', 'And more', '#FF5A36'],
  ]

  const PLANES = [
    { k: 'basico', en: 'Basic', es: 'Básico', why_en: 'For one person who runs their own schedule.', why_es: 'Para una persona que maneja su propia agenda.' },
    { k: 'pro', en: 'Pro', es: 'Pro', hot: true, why_en: 'For a team with front desk and staff.', why_es: 'Para un equipo con recepción y empleados.' },
    { k: 'premium', en: 'Premium', es: 'Premium', why_en: 'For big teams and several chairs or rooms.', why_es: 'Para equipos grandes y varias sillas o consultorios.' },
  ]

  const waLink = (msgEs, msgEn) => 'https://wa.me/' + waNum + '?text=' + encodeURIComponent(L() === 'es' ? msgEs : msgEn)

  function render() {
    const es = L() === 'es', p = (AG.prices || {})[cur] || {}
    const lim = AG.limits || {}

    // Giros
    $('#giros').innerHTML = GIROS.map(([, gEs, gEn, col]) => `<li><i style="background:${col}" aria-hidden="true"></i>${esc(es ? gEs : gEn)}</li>`).join('')

    // Planes
    $('#plans').innerHTML = PLANES.map((pl) => {
      const l = lim[pl.k] || {}
      const personas = l.staff == null ? (es ? 'Personas que atienden ilimitadas' : 'Unlimited staff schedules') : es ? `${l.staff} ${l.staff === 1 ? 'persona que atiende' : 'personas que atienden'}` : `${l.staff} staff ${l.staff === 1 ? 'schedule' : 'schedules'}`
      const cuentas = l.users == null ? (es ? 'Cuentas con acceso ilimitadas' : 'Unlimited panel accounts') : es ? `${l.users} cuentas con acceso al panel` : `${l.users} panel accounts`
      const items = es
        ? [personas, cuentas, 'Página con tu logo, colores y redes', 'Reservas 24/7 sin citas encimadas', 'Link de calendario para tu equipo', pl.k === 'basico' ? 'Soporte por WhatsApp' : 'Soporte prioritario por WhatsApp']
        : [personas, cuentas, 'Page with your logo, colors and social media', '24/7 booking with no double bookings', 'Calendar link for your team', pl.k === 'basico' ? 'WhatsApp support' : 'Priority WhatsApp support']
      return `<div class="plan ${pl.hot ? 'hot' : ''}">
        ${pl.hot ? `<span class="tag">${es ? 'El más pedido' : 'Most popular'}</span>` : ''}
        <h3>${esc(es ? pl.es : pl.en)}</h3>
        <div class="price">${p[pl.k] != null ? esc(money(p[pl.k], cur)) : '—'} <small>${cur} ${es ? '/ mes' : '/ month'}</small></div>
        <p style="color:var(--muted)">${esc(es ? pl.why_es : pl.why_en)}</p>
        <ul>${items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <a class="btn ${pl.hot ? 'primary' : ''}" target="_blank" rel="noopener" href="${esc(waLink(`Hola SmallClick, quiero la Agenda digital, plan ${pl.es}.`, `Hi SmallClick, I want the booking page, ${pl.en} plan.`))}">${es ? `Quiero ${esc(pl.es)}` : `Get ${esc(pl.en)}`}</a>
      </div>`
    }).join('')

    // Extras: instalación y diseño de logo
    const setup = (AG.setup || {})[cur], logo = (AG.logo || {})[cur]
    $('#extras').innerHTML = [
      setup ? `<div class="extra"><div><b>${es ? 'Te la dejamos lista' : 'Done-for-you setup'}</b><p>${es ? 'Cargamos tus servicios, horario, logo y equipo.' : 'We load your services, hours, logo and team.'} ${esc(money(setup, cur))} ${cur} ${es ? 'pago único' : 'one time'}.</p></div></div>` : '',
      logo ? `<div class="extra"><div><b>${es ? '¿No tienes logo? Te lo diseñamos' : 'No logo? We design it'}</b><p>${es ? 'Listo para tu agenda y tus redes.' : 'Ready for your booking page and social media.'} ${esc(money(logo, cur))} ${cur} ${es ? 'pago único' : 'one time'}.</p></div>
        <a class="btn" target="_blank" rel="noopener" href="${esc(waLink('Hola SmallClick, quiero que me diseñen un logo.', 'Hi SmallClick, I want you to design my logo.'))}">${es ? 'Quiero mi logo' : 'Get my logo'}</a></div>` : '',
    ].join('')

    // "Desde $... / mes" en la portada
    if (p.basico) { const d = $('#desde'); d.innerHTML = `${es ? 'Desde' : 'From'} ${esc(money(p.basico, cur))} ${cur} <small>${es ? '/ mes' : '/ month'}</small>`; d.hidden = false }

    // Botones "Pide tu agenda" → WhatsApp con mensaje listo (si no hay número, bajan a los planes)
    $$('[data-wa=agenda]').forEach((a) => {
      if (!waNum) return
      a.href = waLink('Hola SmallClick, quiero mi Agenda digital para mi negocio.', 'Hi SmallClick, I want a booking page for my business.')
      a.target = '_blank'; a.rel = 'noopener'
    })
    $$('.cur button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cur === cur)))
  }

  const setLang = (l) => {
    root.dataset.lang = l; root.lang = l; store.set('sc-lang', l)
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.set === l)))
    render()
  }
  $$('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.set)))
  $$('.cur button').forEach((b) => b.addEventListener('click', () => { cur = b.dataset.cur; store.set('sc-cur', cur); render() }))

  // Demo y panel
  if (AG.demoUrl) { const d = $('#demo'); d.href = AG.demoUrl; d.hidden = false }
  $('#panelLink').href = (AG.appUrl || 'https://agenda.smallclick.com.mx') + '/entrar/'
  $('#year').textContent = new Date().getFullYear()

  setLang(L() === 'es' ? 'es' : 'en')
})()
