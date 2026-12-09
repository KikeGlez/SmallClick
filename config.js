/* =====================================================================
   SmallClick — CONFIGURACIÓN DE LA PÁGINA
   Este es el único archivo que necesitas editar (en GitHub: abre el
   archivo, toca el lápiz ✏️, cambia y "Commit changes").
   Regla: el texto va entre comillas "..." y los números sin comillas.
   ===================================================================== */
window.SC_CONFIG = {

  // 1) URL de tu Google Apps Script (termina en /exec). Guarda leads y envía cupones.
  leadEndpoint: "",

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
  whatsapp: "",

  // 8) Correo de contacto que se muestra en la página
  email: "hello@smallclick.com",

  // 9) Portafolio: agrega tus proyectos reales (la imagen súbela a la carpeta portfolio/)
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
      quote_by: "" // opcional: quién lo dijo, ej. "Víctor, owner"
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
