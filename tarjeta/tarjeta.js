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

  function render() {
    const es = L() === 'es', precio = TJ[cur], anual = (TJ.anual || {})[cur], mes = es ? '/ mes' : '/ month'
    if (precio != null) {
      const html = `<b>${esc(money(precio, cur))}</b> <small>${cur} ${mes}</small>
        ${anual ? `<span class="anual">${es ? 'o' : 'or'} ${esc(money(anual, cur))} ${es ? 'al año · 2 meses gratis' : 'a year · 2 months free'}</span>` : ''}
        ${cur !== 'MXN' && TJ.MXN ? `<span class="anual">${es ? 'Se cobra en pesos mexicanos' : 'Charged in Mexican pesos'}: ${esc(money(TJ.MXN, 'MXN'))} MXN ${mes}</span>` : ''}
        <span class="regalo">${es ? 'Gratis en el plan Premium de la agenda' : 'Free with the Premium booking plan'}</span>`
      $$('#tarjetaPrecio, #precioGrande').forEach((x) => { x.innerHTML = html })
      $('#barraPrecio').innerHTML = `<b>${esc(money(precio, cur))}</b> <small>${cur} ${mes}</small>`
    }
    // Quiero mi tarjeta → WhatsApp con mensaje listo (sin número: baja al precio)
    $$('#tarjetaQuiero, #tjQuiero2, #tjQuiero3, [data-wa=tarjeta]').forEach((a) => {
      // Registro autónomo: elige y paga en la app, su tarjeta se crea sola.
      if ((C.agenda || {}).registro) { a.href = `${C.agenda.appUrl}/registro/?producto=tarjeta`; a.removeAttribute('target'); return }
      if (waNum) { a.href = waLink(); a.target = '_blank'; a.rel = 'noopener' } else { a.href = '#precio'; a.removeAttribute('target') }
    })
    const m = $('#tarjetaMuestras'); if (m) m.href = TJ.muestras || '#estilos'
  }

  const setLang = (l) => {
    root.dataset.lang = l; root.lang = l; store.set('sc-lang', l)
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.set === l)))
    render()
  }
  $$('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.set)))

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
