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
} as const;
