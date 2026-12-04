export const pintandoMiFuturo = {
  hero: {
    titulo: "Pintando mi futuro",
    descripcion:
      "Niños y jóvenes capaces de integrar conocimiento, creatividad y propósito, fortaleciendo su pensamiento crítico y construyendo un futuro con mayores oportunidades.",
  },
  queEs: {
    etiqueta: "Programa insignia",
    titulo: "¿Qué es?",
    descripcion:
      "Piπtando mi Futuro es el proyecto insignia de innovación educativa de FUKOM. Integra las matemáticas, la metodología STEAM, el arte cinético y la administración integral de la vida para fortalecer el pensamiento crítico y la construcción de proyectos de vida. Los participantes relacionan conceptos de geometría, lógica, física, creatividad y expresión artística con los desafíos reales de su entorno.",
    enlaceTexto: "Conozca más sobre el programa:",
    enlace: { texto: "Consultar aquí", href: "#" },
  },
  pilares: {
    titulo: "Pilares",
    items: [
      {
        titulo: "Matemáticas con sentido y diversidad",
        descripcion:
          "Pensamiento matemático con inteligencias múltiples y aprendizaje experiencial.",
      },
      {
        titulo: "Arte cinético como medio educativo",
        descripcion:
          "Esculturas en movimiento para aplicar conceptos matemáticos y científicos.",
      },
      {
        titulo: "Administración integral de la vida",
        descripcion:
          "Valores, liderazgo, autocuidado, vocación y proyecto de vida.",
      },
      {
        titulo: "Proyección educativa",
        descripcion:
          "Habilidades creativas, técnicas y emprendedoras con obras con potencial de exhibición.",
      },
    ],
  },
  comoFunciona: {
    titulo: "¿Cómo funciona?",
    pasos: [
      {
        numero: "01",
        destacado: "Talleres de construcción de arte:",
        texto: "2 sábados al mes.",
      },
      {
        numero: "02",
        destacado: "Asesorías de matemáticas",
        texto:
          "por grupo de edad y nivel escolar, con profesores de matemáticas de la Universidad Distrital.",
      },
      {
        numero: "03",
        destacado: "La administración integral de la vida",
        texto:
          "se trabaja cada sábado junto con la formación espiritual, con papás, abuelas y cuidadores.",
      },
    ],
  },
  galeria: {
    titulo: "Galería y tienda solidaria",
    obras: [
      {
        id: "1",
        categoria: "Escultura",
        nombre: "Nombre obra",
        detalle: "Autor y materiales",
        precio: "$100.000",
      },
      {
        id: "2",
        categoria: "Escultura",
        nombre: "Nombre obra",
        detalle: "Autor y materiales",
        precio: "$100.000",
      },
      {
        id: "3",
        categoria: "Escultura",
        nombre: "Nombre obra",
        detalle: "Autor y materiales",
        precio: "$100.000",
      },
      {
        id: "4",
        categoria: "Escultura",
        nombre: "Nombre obra",
        detalle: "Autor y materiales",
        precio: "$100.000",
      },
    ],
  },
  cierre: {
    titulo: "¡Ayúdanos a abrir sus alas!",
    donar: { texto: "Donar", href: "/donaciones" },
    voluntario: { texto: "Quiero ser voluntario", href: "#" },
  },
} as const;
