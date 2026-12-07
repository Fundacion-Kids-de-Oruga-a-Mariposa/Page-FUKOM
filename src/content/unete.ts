export const unete = {
  hero: {
    titulo: "¡Sé parte del cambio!",
    descripcion:
      "Súmate a la causa a tu manera: haz un aporte, comparte tu tiempo y talento acompañando a quienes más lo necesitan.",
  },
  amigos: {
    titulo: "¿Quieres ser un amigo FUKOM?",
    descripcion:
      "Se parte de la red de solidaridad para que personas, empresas y comunidades apoyen de forma continua y sostenible nuestros programas y beneficiarios.",
    beneficiosTitulo: "Beneficios",
    items: [
      {
        titulo: "AMIGO MENSUAL",
        descripcion:
          "Un aporte constante que\nsostiene nuestros\nprogramas mes a mes.",
        fondo: "verde",
        beneficios: [
          "Impacto continuo: tu\naporte sostiene los\nprogramas educativos\ncomunitarios.",
          "Boletín exclusivo con\navances, historias de vida e\nhitos.",
          "Certificado de donación.",
        ],
        boton: { texto: "Donar", href: "/donaciones", donar: true },
      },
      {
        titulo: "AMIGO ANUAL",
        descripcion:
          "Un compromiso a largo\nplazo que da estabilidad a\nla fundación.",
        fondo: "rojo",
        beneficios: [
          "Impacto continuo: tu\naporte sostiene los\nprogramas educativos\ncomunitarios.",
          "Boletín exclusivo con\navances, historias de vida e\nhitos.",
          "Certificado de donación.",
        ],
        boton: { texto: "Donar", href: "/donaciones", donar: true },
      },
      {
        titulo: "AMIGO EMPRESA",
        descripcion:
          "Tu empresa dona insumos,\nherramientas, recursos o\nasistencia técnica.",
        fondo: "azul",
        beneficios: [
          "Fortalece el perfil de\nresponsabilidad social\n(RSE) de tu empresa.",
          "Certificado de donación\ncon efectos tributarios.",
          "Visibilidad de marca en\nnuestro sitio web y eventos\nclave.",
          "Voluntariado corporativo\npara tus colaboradores en\nel territorio.",
        ],
        // TEMPORAL: apunta al formulario de esta página.
        boton: { texto: "Ir al formulario", href: "#formulario", donar: false },
      },
      {
        titulo: "AMIGO COMUNIDAD",
        descripcion:
          "Súmate como voluntario\nespecializado, apoyando eventos y haciendo difusión",
        fondo: "amarillo",
        beneficios: [
          "Pon tus talentos y\nconocimientos al servicio\ndel desarrollo humano\nintegral.",
          "Certificado de voluntariado\ncon tus horas dedicadas.",
          "Experiencia de campo en\nlas dinámicas del territorio.",
        ],
        boton: { texto: "Ir al formulario", href: "#formulario", donar: false },
      },
    ],
  },
  apadrina: {
    titulo: "Apadrina una historia",
    descripcion:
      "Acompaña a niños, madres cabeza de familia y adultos mayores de Soacha y Ciudad Bolívar. Tu apadrinamiento lleva educación integral, autonomía y bienestar a quienes más lo necesitan.",
    aporteTitulo: "TU APORTE FINANCIA",
    tarjetas: [
      {
        titulo: "Apadrina un niño o niña FUKOM",
        color: "rojo",
        aporte: {
          etiqueta: "Aporte sugerido mensual",
          cop: "$50.000 COP",
          usd: "15 USD",
        },
        items: [
          "Cupo en talleres y refuerzo académico\n(FUKOM Matemáticas, pensamiento\nSTEAM).",
          "Kits escolares, materiales de arte y\ntalleres de desarrollo emocional e\ninteligencias múltiples.",
          "Experiencias culturales y refrigerios en los\ntalleres.",
        ],
      },
      {
        titulo: "Apadrina a una mamá cabeza de hogar",
        color: "verde",
        aporte: {
          etiqueta: "Aporte sugerido mensual",
          cop: "$80.000 COP",
          usd: "20 USD",
        },
        items: [
          "Talleres de artes, oficios y\nemprendimiento, con inscripción y\nmateriales.",
          "Formación en pautas de crianza,\neconomía del hogar, autocuidado y\nliderazgo.",
          "Capital semilla o insumos para su\nemprendimiento.",
        ],
      },
      {
        // Figma repite aquí el título de la tarjeta anterior; confirmar el texto real.
        titulo: "Apadrina a una mamá cabeza de hogar",
        color: "amarillo",
        aporte: {
          etiqueta: "Aporte sugerido mensual",
          cop: "$80.000 COP",
          usd: "20 USD",
        },
        items: [
          "Talleres de integración, estimulación\ncognitiva y manualidades.",
          "Kit de bienestar y autocuidado, y\nmomentos de esparcimiento en\ncomunidad.",
          "Espacios de socialización y apoyo integral\nen bienestar.",
        ],
      },
    ],
    recibes: {
      titulo: "Lo que recibes como padrino",
      items: [
        {
          numero: "01",
          titulo: "FICHA DE BIENVENIDA",
          descripcion:
            "Carta o ficha digital de tu\napadrinado, cuidando sus\ndatos sensibles.",
        },
        {
          numero: "02",
          titulo: "REPORTES DE PROGRESO",
          descripcion:
            "Boletín periódico con fotos,\nlogros y cartas o dibujos de\nagradecimiento.",
        },
        {
          numero: "03",
          titulo: "CERTIFICADO DE\nDONACIÓN",
          descripcion: "Soporte legal y tributario de\ntus aportes.",
        },
        {
          numero: "04",
          titulo: "ENCUENTRO ANUAL\nFUKOM",
          descripcion:
            "Invitación al evento de\nrendición de cuentas con los\nlogros del año.",
        },
      ],
    },
  },
  perfiles: {
    titulo: "Perfiles a Apadrinar",
    descripcion:
      "Detrás de cada rostro hay una historia y sueños por cumplir. Conoce a quienes puedes apadrinar y da el primer paso para acompañar su camino.",
    boton: { texto: "Ir al formulario", href: "#formulario" },
    // TEMPORAL: datos de relleno del diseño; se reemplazan por los perfiles reales.
    items: [
      {
        id: 1,
        categoria: "Niño FUKOM",
        nombre: "Nombre del apadrinado",
        detalle: "Historia corta",
      },
      {
        id: 2,
        categoria: "Niño FUKOM",
        nombre: "Nombre del apadrinado",
        detalle: "Historia corta",
      },
      {
        id: 3,
        categoria: "Niño FUKOM",
        nombre: "Nombre del apadrinado",
        detalle: "Historia corta",
      },
      {
        id: 4,
        categoria: "Niño FUKOM",
        nombre: "Nombre del apadrinado",
        detalle: "Historia corta",
      },
    ],
  },
  contacto: {
    titulo: "Conviértete en un Amigo FUKOM",
    descripcion:
      "Formulario para Amigo Empresa, Amigo Comunidad o apadrinar. Te contactaremos para dar el siguiente paso juntos.",
    formulario: {
      modalidad: "¿Cómo quieres unirte?*",
      // TEMPORAL: opciones tomadas de la descripción del formulario; confirmar con la fundación.
      opciones: ["Amigo Empresa", "Amigo Comunidad", "Apadrinar"],
      nombre: "Nombre*",
      organizacion: "Organización",
      correo: "Correo*",
      telefono: "Teléfono / WhatsApp*",
      mensaje: "Mensaje",
      consentimiento: {
        antes: "Acepto la política de ",
        enlace: "tratamiento de datos personales.",
        href: "#",
      },
      enviar: "Enviar",
      // TEMPORAL: mensajes de error no definidos en el diseño.
      errores: {
        requerido: "Este campo es obligatorio.",
        correo: "Escribe un correo válido.",
        telefono: "Escribe un teléfono válido.",
        consentimiento: "Debes aceptar la política para continuar.",
      },
    },
  },
} as const;
