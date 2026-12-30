/* =====================================================================
   SmallClick — CONFIGURACIÓN DE LA PÁGINA
   Este es el único archivo que necesitas editar (en GitHub: abre el
   archivo, toca el lápiz ✏️, cambia y "Commit changes").
   Regla: el texto va entre comillas "..." y los números sin comillas.
   ===================================================================== */
window.SC_CONFIG = {

  // 1) Dónde llegan las cotizaciones y cupones: a tu base de Supabase (los ves en tu
  //    panel de administrador, sección "Prospectos"). La llave es la PÚBLICA (publishable):
  //    puede estar aquí sin riesgo. La llave secreta NUNCA va en este archivo.
  leads: {
    url: "https://fjwokstmbfkfoxpqpvwg.supabase.co/rest/v1/rpc/nuevo_prospecto",
    llavePublica: "sb_publishable_l4Pd6kCdOIMQGiJ9cZGMQA_UeealkHc"
  },

  // 2) Enlaces de pago de Stripe (https://buy.stripe.com/...). Vacío = el botón lleva al formulario.
  //    landingCare / siteCare = enlace del paquete YA con el descuento de la promo Care (sección 3b).
  stripe: {
    USD: { landing: "", site: "", care: "", landingCare: "", siteCare: "" },
    MXN: { landing: "", site: "", care: "", landingCare: "", siteCare: "" }
  },

  // 3) Precios que se cobran HOY (care = mensual)
  prices: {
    USD: { landing: 499, site: 980, care: 50 },
    MXN: { landing: 5490, site: 9290, care: 399 }
  },

  // 3b) Promo Care: si el cliente agrega Care, Landing o Site bajan este porcentaje.
  //     percent: 0 = promo apagada (desaparece de la página).
  //     withCoupon: false = no se acumula con el cupón de registro; true = sí se acumula.
  careBundle: { percent: 15, withCoupon: false },

  // 4) Urgencia: fecha REAL en que terminan los precios de lanzamiento.
  //    Al llegar esa fecha, la página cambia sola a "afterPrices".
  //    El contador solo aparece si algún precio de afterPrices es MAYOR que el de hoy en esa moneda.
  //    Si son iguales (como USD ahora), no se muestra contador, para no prometer una subida que no existe.
  launch: {
    ends: "2026-12-31T23:59:00-06:00",
    afterPrices: {
      USD: { landing: 499, site: 980, care: 50 },
      MXN: { landing: 5990, site: 12990, care: 499 }
    }
  },

  // 5) Lugares disponibles este mes (solo si es verdad). null = no se muestra.
  spotsLeft: null,

  // 6) Cupón de registro (%)
  couponPercent: 8,

  // 7) WhatsApp con lada, solo dígitos (ej. "5215512345678"). Vacío = sin botón.
  //    Este es el número del chatbot (contesta la IA; lo que pide una persona se ve en el panel de la Agenda).
  //    Al llenarlo aparece: botón flotante verde, WhatsApp en el menú de celular y en el pie de página.
  whatsapp: "5213315995889",

  // 7b) Redes sociales (enlace completo). Vacío = no se muestra ese ícono en el pie de página.
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61597447765019",
    instagram: "",   // ej. "https://www.instagram.com/smallclick"
    tiktok: ""       // ej. "https://www.tiktok.com/@smallclick"
  },

  // 8) Correo de contacto que se muestra en la página. Vacío = no se muestra (queda solo WhatsApp).
  email: "",

  // 8b) Servicios: tarjetas de la sección "Todo lo que tu marca necesita".
  //     icon: web, calendar, card, brand, motion, social, cube, megaphone (o déjalo vacío).
  //     link: a dónde lleva el botón ("#pricing", "#work"…). Vacío = abre el formulario de cotización.
  //     fromPrice: "landing" muestra "Desde $499" con el precio de la sección 3.
  services: [
    { icon: "calendar", link: "agenda/",
      title_en: "Online booking", title_es: "Agenda digital",
      text_en: "Your own booking page: customers book 24/7, no double bookings, and you see it all from your phone. From $4 a month.",
      text_es: "Tu propia página de citas: tus clientes apartan 24/7, sin citas encimadas, y tú lo ves todo desde tu celular. Desde $59 al mes.",
      cta_en: "See SmallClick Booking", cta_es: "Ver Agenda digital" },
    { icon: "card", link: "tarjeta/",
      title_en: "Digital business card", title_es: "Tarjeta digital",
      text_en: "Your business in one link: contact, social media, services, photos and your QR code. 8 styles. $29 MXN a month, free with Premium.",
      text_es: "Tu negocio en un solo link: contacto, redes, servicios, fotos y tu código QR. 8 estilos. $29 al mes, gratis en Premium.",
      cta_en: "See the 8 styles", cta_es: "Ver los 8 estilos" },
    { icon: "web", fromPrice: "landing", link: "web/#pricing",
      title_en: "Websites and landing pages", title_es: "Páginas web y landing pages",
      text_en: "Ready in days, in English and Spanish, built so customers call you, book and buy.",
      text_es: "Listas en días, en inglés y español, hechas para que te llamen, te reserven y te compren.",
      cta_en: "See pricing", cta_es: "Ver precios" },
    { icon: "brand", link: "web/#work",
      title_en: "Branding and logo", title_es: "Branding y logo",
      text_en: "Logo, colors and personality so people recognize your business at first sight.",
      text_es: "Logo, colores y personalidad para que reconozcan tu negocio a la primera.",
      cta_en: "See the Rijcell case", cta_es: "Ver el caso Rijcell" },
    { icon: "motion",
      title_en: "Animated logo", title_es: "Logo animado",
      text_en: "Your logo in motion for your website, social media and screens.",
      text_es: "Tu logo en movimiento para tu página, tus redes y tus pantallas." },
    { icon: "social",
      title_en: "Social media design", title_es: "Diseño para redes sociales",
      text_en: "Profile logos, covers and posts for Facebook, Instagram and TikTok, all on brand.",
      text_es: "Logos de perfil, portadas y publicaciones para Facebook, Instagram y TikTok con tu marca." },
    { icon: "cube",
      title_en: "3D animations", title_es: "Animaciones 3D",
      text_en: "3D videos for the screens in your store and for your ads.",
      text_es: "Videos 3D para las pantallas de tu local y para tus anuncios." },
    { icon: "megaphone",
      title_en: "Marketing", title_es: "Marketing",
      text_en: "Google, social media and campaigns so more customers find you.",
      text_es: "Google, redes y campañas para que más clientes te encuentren." }
  ],

  // 8c) AGENDA DIGITAL SMALLCLICK · servicio principal (página agenda/ y sección "Agenda" del inicio)
  //     appUrl  = donde vive la app.  demoUrl = página de un negocio de ejemplo (vacío = sin botón de demo).
  //     ⚠️ Precios y límites deben coincidir con la tabla plan_limits de Supabase
  //        (precio_centavos: 5900 = $59). Ahí es donde se cobra de verdad.
  //     trialDays = días de prueba gratis de cada negocio nuevo (0 = no se anuncia).
  agenda: {
    appUrl: "https://agenda.smallclick.com.mx",
    // registro: true = los botones llevan al registro autónomo (elige plan → paga en Stripe → su página se crea sola).
    //           false = los botones abren WhatsApp como antes.
    registro: true,
    demoUrl: "https://agenda.smallclick.com.mx/muestra",   // las 16 páginas de muestra
    trialDays: 0,                                // hoy se paga desde el primer día (registro con pago en Stripe)
    prices: {                                    // mensual
      USD: { basico: 4, pro: 6, premium: 8 },
      MXN: { basico: 59, pro: 99, premium: 129 }
    },
    // Pago anual = 2 meses gratis (se cobra con los Enlaces de pago anuales de Stripe). null = no se muestra.
    annual: {
      USD: { basico: 40, pro: 60, premium: 80 },
      MXN: { basico: 590, pro: 990, premium: 1290 }
    },
    // Paquete Arranque (pago único): te la dejamos lista + los primeros meses del plan.
    // Se registra en tu panel de admin con "Registrar pago" (3 meses y el monto). null = no se muestra.
    arranque: {
      months: 3,
      USD: { basico: 21, pro: 27, premium: 33 },
      MXN: { basico: 379, pro: 499, premium: 599 }
    },
    logo:  { USD: 89, MXN: 1490 },               // diseño de logo (pago único)
    // Tarjeta digital (mensual). Gratis en Premium. muestras = página con los 8 estilos.
    // anual = 2 meses gratis.
    tarjeta: { USD: 2, MXN: 29, anual: { USD: 20, MXN: 290 }, muestras: "https://agenda.smallclick.com.mx/t" },
    limits: {
      basico:  { staff: 1, users: 2 },
      pro:     { staff: 5, users: 8 },
      premium: { staff: null, users: null }      // null = ilimitado
    }
  },

  // 9) Portafolio: agrega tus proyectos reales (la imagen súbela a la carpeta portfolio/)
  //    logo: (opcional) logo del cliente para la franja "Ya confían en nosotros". Vacío = usa su captura de celular.
  portfolio: [
    {
      name: "Tacos El Vitor",
      featured: true,                       // tarjeta grande a todo lo ancho (puedes tener varias; se alternan izquierda/derecha)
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
      quote_en: "They really listened to what I wanted and turned my vision into an awesome website.",
      quote_es: "De verdad escucharon lo que yo quería y convirtieron mi visión en una página increíble.",
      quote_by: "" // opcional: quién lo dijo (con su permiso), ej. "Dueño del negocio"
    },
    {
      name: "Rijcell",
      featured: true,
      type_en: "Phone store and repair · Tlaquepaque, Jalisco",
      type_es: "Venta y reparación de celulares · Tlaquepaque, Jalisco",
      plan: "",
      image: "portfolio/rijcell.jpg",
      phone: "portfolio/rijcell-phone.jpg",
      url: "https://rijcell.com.mx/",
      built_en: ["Showcase for new phones, refurbished phones and accessories", "Free repair quote that opens WhatsApp with the message ready", "Product catalog with search", "2 stores with hours, maps and dark mode"],
      built_es: ["Vitrina de celulares nuevos, seminuevos y accesorios", "Cotizador de reparaciones que abre WhatsApp con el mensaje listo", "Catálogo de productos con buscador", "2 tiendas con horarios, mapas y modo oscuro"],
      result_en: "", result_es: "",
      quote_en: "You've given my company a new face.",
      quote_es: "Le han dado una nueva cara a mi empresa.",
      quote_by: "",

      // Caso de branding (opcional). Aparece debajo de la tarjeta como "Antes → Después".
      // Para otro cliente: copia este bloque "brand" y cambia imágenes, textos y colores.
      brand: {
        before: "portfolio/rijcell-logo-antes.jpg",      // logo anterior
        after: "portfolio/rijcell-logo-animado.webp",    // logo nuevo (puede ser animado .webp o .gif)
        afterBg: "#000000",                              // fondo detrás del logo nuevo
        title_en: "A brand rebuilt from the ground up.",
        title_es: "Una marca nueva, de principio a fin.",
        text_en: "We redesigned their logo, chose their colors and gave the brand a personality. Then we took it everywhere: their website, their social media and the screens in their store.",
        text_es: "Rediseñamos su logo, elegimos sus colores y le dimos personalidad a la marca. Después la llevamos a todos lados: su página web, sus redes y las pantallas de su local.",
        includes_en: ["Branding and brand personality", "New logo and animated logo", "Color palette", "Website", "Domain for 1 year", "Social media logos", "3D animations for the store", "Marketing"],
        includes_es: ["Branding y personalidad de marca", "Logo nuevo y logo animado", "Paleta de colores", "Página web", "Dominio por 1 año", "Logos para redes sociales", "Animaciones 3D para su local", "Marketing"],
        colors: [
          { hex: "#E3000F", name_en: "Rijcell red", name_es: "Rojo Rijcell" },
          { hex: "#000000", name_en: "Black", name_es: "Negro" },
          { hex: "#1D1D1F", name_en: "Ink", name_es: "Tinta" },
          { hex: "#F5F5F7", name_en: "Light gray", name_es: "Gris claro" },
          { hex: "#FFC400", name_en: "Yellow", name_es: "Amarillo" }
        ]
      }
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
      result_en: "", result_es: "",
      quote_en: "They know what to do to improve your brand.",
      quote_es: "Saben qué hacer para mejorar tu marca.",
      quote_by: ""
    }
  ],

  // 10) Reseñas de clientes (solo reales). Se muestran en la sección "Reseñas" y arriba, junto a los botones.
  //     lang = idioma en que te la escribieron ("en" o "es"); la otra versión muestra "Traducido".
  //     name / role = quién la escribió (opcional). photo = foto o logo en portfolio/ (opcional; si no, salen iniciales).
  //     Con 3 o más reseñas, la sección se vuelve una fila que se desliza.
  //     fullReviews: false = las reseñas largas muestran el inicio + botón "Leer reseña completa".
  //                  true  = se ven siempre completas.
  fullReviews: false,
  reviews: [
    {
      business: "Tacos El Vitor",
      name: "", role_en: "Owner", role_es: "Dueño",
      about_en: "Taco catering · Hayward, CA",
      about_es: "Taquizas · Hayward, CA",
      photo: "",
      stars: 5,
      lang: "en",
      url: "https://kikeglez.github.io/tacos-el-vitor/",
      headline_en: "My business is now showing up on Google.",
      headline_es: "Mi negocio ya aparece en Google.",
      text_en: [
        "I was looking for a way to make my small business stand out, attract more customers, and get more bookings, but I honestly didn’t know where to start. That’s when Small Click reached out and suggested creating a website for my business. I shared my ideas, explained exactly what I wanted the website to showcase, and they went above and beyond my expectations!",
        "Thanks to Small Click, my business is now showing up on Google, and I’m receiving tons of emails and messages from potential customers in the San Francisco area. That’s exactly what I was hoping for!",
        "A huge thank-you to Small Click for being affordable, professional, helpful, patient, and open to all my ideas. They really listened to what I wanted and turned my vision into an awesome website that is already making a difference for my business.",
        "If you’re a small business owner looking to grow your business and build an online presence, I highly recommend Small Click! You won’t regret it."
      ],
      text_es: [
        "Buscaba la manera de que mi pequeño negocio destacara, atrajera más clientes y consiguiera más reservaciones, pero sinceramente no sabía por dónde empezar. Fue entonces cuando Small Click me contactó y me sugirió crear una página web para mi negocio. Les compartí mis ideas, les expliqué exactamente lo que quería mostrar en la página, ¡y superaron mis expectativas!",
        "Gracias a Small Click, mi negocio ya aparece en Google y estoy recibiendo muchísimos correos y mensajes de clientes potenciales en el área de San Francisco. ¡Eso es exactamente lo que esperaba!",
        "Mil gracias a Small Click por ser accesibles, profesionales, serviciales, pacientes y abiertos a todas mis ideas. De verdad escucharon lo que yo quería y convirtieron mi visión en una página increíble que ya está haciendo la diferencia en mi negocio.",
        "Si tienes un pequeño negocio y quieres crecer y tener presencia en internet, ¡te recomiendo muchísimo Small Click! No te vas a arrepentir."
      ]
    },
    {
      business: "Rijcell",
      name: "", role_en: "Owner", role_es: "Dueño",
      about_en: "Phone store and repair · Tlaquepaque, Jalisco",
      about_es: "Venta y reparación de celulares · Tlaquepaque, Jalisco",
      photo: "",
      stars: 5,
      lang: "es",
      url: "https://rijcell.com.mx/",
      headline_en: "You've given my company a new face.",
      headline_es: "Le han dado una nueva cara a mi empresa.",
      text_en: ["For a while I'd known something was missing from my company; I didn't know what to do, or who could do it. Then SmallClick offered me their services and explained exactly what they would do. They went above and beyond and earned my trust. Thank you so much, SmallClick. You've given my company a new face that I'm sure will bring me more customers. 100% recommended."],
      text_es: ["Tenía tiempo sabiendo que algo le faltaba a mi empresa; yo no sabía qué hacer y tampoco sabía quién podía hacerlo. Entonces SmallClick me ofreció sus servicios y me explicó exactamente qué haría, hizo cosas de más y me generó gran confianza. Muchas gracias, SmallClick, le han dado una nueva cara a mi empresa que seguro me va a generar más clientes. 100 % recomendado."]
    },
    {
      business: "Enzymatic Games",
      name: "", role_en: "", role_es: "",
      about_en: "Indie game studio · Google Play",
      about_es: "Estudio de videojuegos · Google Play",
      photo: "",
      stars: 5,
      lang: "es",
      url: "https://kikeglez.github.io/encymatic-games/",
      headline_en: "I found what I was looking for here.",
      headline_es: "Lo que buscaba lo encontré aquí.",
      text_en: ["I found what I was looking for here. They’re very intuitive and proactive, and they know what to do to improve your brand. Thank you so much, SmallClick!"],
      text_es: ["Lo que buscaba lo encontré aquí. Son muy intuitivos, propositivos y saben qué hacer para mejorar tu marca. ¡Muchas gracias, SmallClick!"]
    }
  ],

  // 11) Segundos antes de que aparezca el popup de cotización (0 = nunca automático)
  quotePopupDelay: 25
};

/* ---------- Moneda inicial (la usan todas las páginas) ----------
   1. Lo que la persona eligió con el botón USD / MXN.
   2. Pesos si su celular o computadora está en horario de México, o en español de México.
   3. Si no, dólares.
   Solo se guarda cuando la persona toca el botón ("sc-moneda"). La clave vieja "sc-cur" ya no se
   lee: se guardaba sola y dejaba en dólares a visitantes de México. */
window.SC_MONEDA = {
  inicial() {
    try { const g = localStorage.getItem('sc-moneda'); if (g === 'MXN' || g === 'USD') return g; } catch (e) {}
    let zona = '';
    try { zona = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    const mexico = /^(Mexico\/.+|America\/(Mexico_City|Cancun|Merida|Monterrey|Matamoros|Chihuahua|Ciudad_Juarez|Ojinaga|Mazatlan|Bahia_Banderas|Hermosillo|Tijuana|Ensenada|Santa_Isabel))$/.test(zona);
    return mexico || /-mx$/i.test(navigator.language || '') ? 'MXN' : 'USD';
  },
  guardar(c) { try { localStorage.setItem('sc-moneda', c); } catch (e) {} }
};
