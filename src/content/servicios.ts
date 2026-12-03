export const servicios = {
  hero: {
    titulo: "¿Quieres hacer un proyecto con nosotros?",
    descripcion:
      "Queremos conocer tu organización y explorar posibles oportunidades de trabajo conjunto en proyectos, consultorías, formación, voluntariado y otras iniciativas de interés común.",
  },
  lista: {
    titulo: "Nuestros servicios",
    items: [
      {
        numero: "01",
        titulo: "Proyectos conjuntos",
        descripcion:
          "Diseñamos y ejecutamos con su organización proyectos educativos y sociales con niños, niñas, jóvenes y familias en contextos de vulnerabilidad, con nuestra experiencia en Soacha, Madrid (Cundinamarca) y Ciudad Bolívar.",
      },
      {
        numero: "02",
        titulo: "Consultoría y transferencia metodológica",
        descripcion:
          'Acompañamos a instituciones y organizaciones en la adaptación de nuestro modelo de educación integral "De Oruga a Mariposa" y de nuestra metodología propia y transferible de Administración Integral de la Vida.',
      },
      {
        numero: "03",
        titulo: "Formación y capacitaciones",
        descripcion:
          "Capacitaciones, acompañamientos y procesos de fortalecimiento institucional para familias, colaboradores, líderes comunitarios y aliados estratégicos, en temas como pensamiento crítico, matemáticas, STEAM, administración integral de la vida, pautas de crianza y escuela para padres.",
      },
      {
        numero: "04",
        titulo: "Voluntariado corporativo",
        descripcion:
          "Espacios de integración para que los colaboradores de su empresa participen en actividades en el territorio.",
      },
      {
        numero: "05",
        titulo: "Prácticas y formación especializada",
        descripcion:
          "Alianzas con universidades e instituciones para prácticas, orientación vocacional o formación especializada, como las que hoy tenemos con la Universidad Distrital, UNIR y la Fundación Universitaria Compensar.",
      },
    ],
  },
  contacto: {
    titulo: "Cuéntanos sobre tu proyecto",
    descripcion:
      "Cuéntanos qué te gustaría construir con FUKOM. Revisaremos tu solicitud y te contactaremos para explorar cómo podemos trabajar juntos.",
    formulario: {
      nombre: "Nombre completo*",
      cargo: "Cargo",
      organizacion: "Organización",
      correo: "Correo*",
      telefono: "Teléfono / WhatsApp*",
      telefonoEjemplo: "+57",
      seleccion: "Servicio de interés*",
      // TEMPORAL: opciones tomadas de la lista de servicios; confirmar con la fundación.
      opciones: [
        "Proyectos conjuntos",
        "Consultoría y transferencia metodológica",
        "Formación y capacitaciones",
        "Voluntariado corporativo",
        "Prácticas y formación especializada",
      ],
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
