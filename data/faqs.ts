// ============================================================
// PREGUNTAS FRECUENTES — editar/agregar según necesidades
// ============================================================

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export const faqs: FAQ[] = [
  {
    id: "faq-1",
    question: "¿La creatina que venden es 100% original?",
    answer:
      "Sí. Todos los productos en KATSU FIT son importados directamente de distribuidores autorizados y cuentan con certificado de autenticidad. Trabajamos exclusivamente con marcas premium como Optimum Nutrition, Applied Nutrition, Universal Nutrition, Ronnie Coleman y Dragon Pharma, todas con registro sanitario vigente.",
    category: "autenticidad",
  },
  {
    id: "faq-2",
    question: "¿Tienen registro sanitario?",
    answer:
      "Todos los productos que comercializamos cuentan con los registros sanitarios correspondientes. Al realizar tu pedido, puedes solicitarnos la documentación de cada producto. Trabajamos dentro del marco legal y con total transparencia.",
    category: "autenticidad",
  },
  {
    id: "faq-3",
    question: "¿Cómo se toma la creatina correctamente?",
    answer:
      "La dosis estándar es de 3 a 5 gramos diarios, disueltos en agua o jugo. Puedes tomarla antes o después del entrenamiento, o incluso en días de descanso. No necesitas hacer carga inicial. Nuestro equipo de asesores puede orientarte con un protocolo personalizado según tu objetivo. ¡Escríbenos por WhatsApp!",
    category: "uso",
  },
  {
    id: "faq-4",
    question: "¿Cuánto tiempo dura un frasco?",
    answer:
      "Dependiendo de la presentación, entre 50 y 100 servicios (1 a 3 meses de uso continuo). Las versiones de 300g duran aproximadamente 60 días a 5g/día. Te orientamos para elegir la presentación más económica según tu duración de ciclo.",
    category: "uso",
  },
  {
    id: "faq-5",
    question: "¿La creatina hace daño a los riñones?",
    answer:
      "Este es uno de los mitos más comunes sobre la suplementación. Decenas de estudios clínicos publicados en revistas como el Journal of the International Society of Sports Nutrition confirman que la creatina monohidratada es segura para personas sanas. Solo se recomienda precaución en personas con enfermedad renal preexistente.",
    category: "seguridad",
  },
  {
    id: "faq-6",
    question: "¿Las mujeres pueden tomar creatina?",
    answer:
      "¡Absolutamente! La creatina es igual de efectiva para hombres y mujeres. No causa masculinización ni retención de líquidos significativa. Deportistas femeninas de alto rendimiento en CrossFit, powerlifting y running la usan con excelentes resultados. Mejora tu fuerza, recuperación y composición corporal.",
    category: "seguridad",
  },
  {
    id: "faq-7",
    question: "¿Hacen envíos a todo el país?",
    answer:
      "Sí. Realizamos envíos a nivel nacional con cobertura en Lima Metropolitana y provincias. Los envíos dentro de Lima llegan en 24-48 horas. Para provincias, el tiempo de entrega es de 2-5 días hábiles según tu ubicación. Trabajamos con couriers de confianza.",
    category: "envios",
  },
  {
    id: "faq-8",
    question: "¿Cuáles son los métodos de pago?",
    answer:
      "Aceptamos transferencias bancarias (BCP, Interbank, BBVA), Yape, Plin, y pagos contra entrega en Lima. Para pedidos por WhatsApp, te enviamos el detalle de pago una vez confirmado tu pedido. Proceso 100% seguro y con comprobante.",
    category: "pago",
  },
  {
    id: "faq-9",
    question: "¿Qué pasa si el producto llega dañado?",
    answer:
      "Contamos con política de garantía completa. Si recibes un producto dañado, vencido o diferente al solicitado, nos comunicamos inmediatamente por WhatsApp con foto del producto y gestionamos el reemplazo o reembolso sin costo. Tu satisfacción es nuestra prioridad.",
    category: "garantia",
  },
  {
    id: "faq-10",
    question: "¿Cómo puedo hacer mi pedido?",
    answer:
      "El proceso es simple: escríbenos por WhatsApp, cuéntanos tu objetivo de entrenamiento y te recomendamos el producto ideal. Confirmas tu pedido, realizas el pago y coordinamos el envío. La mayoría de pedidos se despachan el mismo día. ¡Sin complicaciones!",
    category: "pedido",
  },
];
