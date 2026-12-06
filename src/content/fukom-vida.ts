export const fukomVida = {
  hero: {
    titulo: "FUKOM vida",
    descripcion:
      "Formación espiritual y en valores para niños, niñas, jóvenes y sus familias para construir propósito y esperanza.",
  },
  queEs: {
    titulo: "¿Qué es?",
    parrafos: [
      "FUKOM vida es el programa de formación espiritual e iglesia infantil de la Fundación. Acompaña a niños, niñas y jóvenes en el fortalecimiento de valores, principios y propósito de vida, con la dimensión espiritual como parte esencial del desarrollo humano.",
      "A través de enseñanzas bíblicas, actividades lúdicas, encuentros formativos y experiencias de convivencia, los participantes fortalecen su identidad, su carácter y su relación con Dios, para vivir con esperanza, responsabilidad y servicio hacia los demás.",
    ],
    enlaceTexto: "Conoce más sobre el programa:",
    enlace: { texto: "Consultar aquí", href: "#" },
  },
  pilares: {
    titulo: "Pilares",
    items: [
      {
        titulo: "Resiliencia, esperanza y propósito",
        descripcion:
          "Espacios de reflexión para preguntarse quién soy, qué sentido quiero darle a mi vida y cómo puedo aportar a ello.",
      },
      {
        titulo: "Valores de la vida cotidiana",
        descripcion:
          "Enseñanzas bíblicas, encuentros de convivencia y experiencias formativas para poner los valores en práctica.",
      },
      {
        titulo: "La familia es la red de acompañamiento",
        descripcion:
          "Madres, padres, abuelos y cuidadores participan en la formación y la continúan en casa.",
      },
      {
        titulo: "Identidad, carácter y servicio",
        descripcion:
          "Jóvenes con identidad, resiliencia, vocación de liderazgo y disposición de servicio.",
      },
    ],
  },
  promueve: {
    titulo: "¿Qué promueve?",
    items: [
      "Formación espiritual",
      "Administración integral de la vida",
      "Principios y valores cristianos",
      "Desarrollo del carácter",
      "Amor por Dios y por el prójimo",
      "Construcción de propósito de vida",
    ],
  },
  comoFunciona: {
    titulo: "¿Cómo funciona?",
    pasos: [
      {
        numero: "01",
        destacado: "Cada sábado,",
        texto:
          "en el tercer momento de la jornada: formación en valores, administración integral de la vida y espiritualidad.",
      },
      {
        numero: "02",
        destacado: "Enseñanzas bíblicas,",
        texto:
          "actividades lúdicas, encuentros formativos y experiencias de convivencia.",
      },
      {
        numero: "03",
        destacado: "Con la familia:",
        texto:
          "padres, abuelas y cuidadores participan, con talleres simultáneos de pautas de crianza y prevención de riesgos.",
      },
    ],
  },
  cierre: {
    titulo: "¡Acompáñalos a encontrar su propósito!",
    donar: { texto: "Donar", href: "/donaciones" },
    voluntario: { texto: "Quiero ser voluntario", href: "#" },
  },
} as const;
