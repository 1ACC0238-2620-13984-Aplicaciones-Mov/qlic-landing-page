import { en } from "./en"

export const es419 = {
  ...en,
  nav: {
    ...en.nav,
    product: "Producto",
    about: "Nosotros",
    team: "Equipo",
    solutions: "Soluciones",
    features: "Funciones",
    stories: "Historias de clientes",
    pricing: "Planes",
    faq: "Preguntas frecuentes",
    contact: "Contactar ventas",
    openMenu: "Abrir menú de navegación",
    closeMenu: "Cerrar menú de navegación",
    language: "Idioma",
    label: "Navegación principal",
    home: "Inicio de Qlic",
    skip: "Saltar al contenido",
  },
  hero: {
    ...en.hero,
    title: "Monitoreo de agua para hogares y negocios",
    description: "Consulta tu consumo en la app, recibe alertas de posibles fugas y revisa cómo cambia tu uso de agua con el tiempo.",
    primaryCta: "Ver planes",
    secondaryCta: "Ver cómo funciona",
    previewAlt: "App de Qlic con el consumo de hoy, caudal, presión, alertas activas y un gráfico de consumo de siete días.",
    previewCaption: "Panel de Android · Datos de demostración",
  },
  sections: {
    visibility: {
      ...en.sections.visibility,
      eyebrow: "POR QUÉ QLIC",
      title: "Visibilidad total de tu agua",
      intro:
        "Claridad en tiempo real para convertir los datos diarios del agua en decisiones seguras.",
      cards: {
        liveConsumption: {
          title: "Consumo en vivo",
          text: "Sigue cada litro mientras circula por tu propiedad.",
        },
        pressureHealth: {
          title: "Salud de la presión",
          text: "Mantén la presión en un rango saludable y detecta cambios temprano.",
        },
        temperatureControl: {
          title: "Control de temperatura",
          text: "Monitorea la temperatura del agua con una vista clara y continua.",
        },
      },
    },
    about: {
      ...en.sections.about,
      eyebrow: "NUESTRO PROPÓSITO",
      title: "Nosotros",
      cards: {
        conservation: {
          title: "Creado para conservar",
          text: "Inteligencia simple del agua para que cada propiedad use menos.",
        },
        connected: {
          title: "Conectado desde el diseño",
          text: "El monitoreo IoT mantiene tus espacios visibles todo el tiempo.",
        },
        impact: {
          title: "Impacto medible",
          text: "Convierte datos claros en mejores decisiones para tu presupuesto y el planeta.",
        },
      },
    },
    team: {
      eyebrow: "LAS PERSONAS DETRÁS DE QLIC",
      title: "Nuestro equipo",
      intro:
        "Cuatro personas construyendo una forma más clara de gestionar el agua.",
      videoEyebrow: "SOBRE EL EQUIPO",
      videoTitle: "Conoce al equipo WASD",
      videoDescription:
        "Mira cómo el equipo investigó, diseñó, desarrolló y validó Qlic durante el ciclo del proyecto.",
      videoCta: "Ver video en Stream",
    },
    solutions: {
      eyebrow: "HECHO PARA TU ESPACIO",
      title: "Soluciones por segmento",
      homes: {
        title: "Hogares",
        text: "Detecta fugas temprano, entiende tu consumo diario y crea mejores hábitos.",
        link: "Explorar solución",
      },
      businesses: {
        title: "Negocios",
        text: "Controla los costos de tu operación y mantén visible cada ubicación.",
        link: "Explorar solución",
      },
    },
    features: {
      eyebrow: "TODO LO QUE NECESITAS",
      title: "Funciones principales",
      cards: {
        monitoring: {
          title: "Monitoreo en tiempo real",
          text: "Consulta volumen, presión y temperatura desde un solo panel.",
        },
        alerts: {
          title: "Alertas inteligentes de fugas",
          text: "Recibe una notificación cuando Qlic detecte un uso inusual o una posible fuga.",
        },
        reports: {
          title: "Reportes accionables",
          text: "Compara el consumo y descubre patrones con reportes periódicos sencillos.",
        },
      },
    },
    product: {
      title: "Cómo funciona Qlic",
      videoEyebrow: "SOBRE EL PRODUCTO",
      videoTitle: "Mira Qlic en acción",
      videoDescription: "Una presentación breve de cómo Qlic ayuda a monitorear el consumo de agua y actuar frente a usos inusuales.",
      videoFallback: "Tu navegador no admite video integrado. Descarga el video para verlo.",
      steps: [
        {
          title: "Conecta un medidor",
          text: "Registra el medidor en la app y vincúlalo con el punto de agua que quieres monitorear.",
        },
        {
          title: "Consulta tu consumo",
          text: "Revisa el consumo diario, el caudal y la presión desde el panel. Usa los reportes para comparar períodos.",
        },
        {
          title: "Revisa las alertas",
          text: "Cuando Qlic detecta un consumo inusual, abre la alerta para saber dónde revisar.",
        },
      ],
    },
    stories: {
      eyebrow: "HISTORIAS DE CLIENTES",
      title: "Lo que valoran nuestros usuarios",
      items: [
        {
          quote:
            "La detección temprana permite investigar una fuga antes de que llegue el siguiente recibo.",
          name: "Hallazgo ilustrativo",
          role: "Hogares y Familias",
        },
        {
          quote:
            "Un panel sencillo ayuda a revisar el consumo de toda la operación sin depender de una libreta.",
          name: "Hallazgo ilustrativo",
          role: "PYMES y Comercios",
        },
        {
          quote:
            "Las alertas deben ser claras, oportunas y mostrar dónde ocurre el problema.",
          name: "Hallazgo de entrevista",
          role: "Necesidad validada",
        },
      ],
    },
    pricing: {
      eyebrow: "PRECIOS",
      title: "Planes de suscripción",
      month: "/ mes",
      days_one: "{{count}} día",
      days_other: "{{count}} días",
      homes: "Hogares",
      businesses: "Negocios",
      waterPoints_one: "Hasta {{count}} punto de agua",
      waterPoints_other: "Hasta {{count}} puntos de agua",
      authorizedUsers_one: "{{count}} usuario autorizado",
      authorizedUsers_other: "Hasta {{count}} usuarios autorizados",
      visits: "Visitas técnicas incluidas",
      choose: "Consultar por este plan",
      trialCta: "Consultar por la prueba",
      fallback: "El catálogo en línea no está disponible. Se muestran los últimos precios verificados.",
      names: {
        TRIAL: "Prueba gratuita",
        HOME_BASIC: "Hogar Básico",
        HOME_PRO: "Hogar Pro",
        PYME_BUSINESS: "PYME Business",
        PYME_ENTERPRISE: "PYME Enterprise",
      },
    },
    faq: {
      eyebrow: "LO QUE DEBES SABER",
      title: "Preguntas frecuentes",
      items: [
        {
          question: "¿Cómo mide Qlic mi consumo de agua?",
          answer:
            "Un sensor IoT compacto mide el volumen, la presión y la temperatura, y envía los datos de forma segura a tu panel.",
        },
        {
          question: "¿Sabré cuándo hay una fuga?",
          answer:
            "Sí. Qlic identifica patrones inusuales y envía una alerta clara para que puedas investigar rápidamente.",
        },
        {
          question: "¿Necesito una instalación profesional?",
          answer:
            "Depende de tus conexiones. Nuestro equipo recomendará la opción más sencilla para tu propiedad.",
        },
      ],
    },
  },
  team: {
    members: {
      aaron: "Planificación del Sprint y despliegue",
      ayrton: "Implementación de la Landing Page",
      sebasthian: "Product Backlog y estimaciones",
      alessandro: "Colaboración y apoyo de interfaz",
    },
  },
  form: {
    eyebrow: "HABLEMOS",
    title: "Contactar ventas",
    intro:
      "Cuéntanos sobre tu operación y un especialista se pondrá en contacto contigo.",
    name: "Nombre",
    namePlaceholder: "Tu nombre",
    email: "Correo electrónico",
    emailPlaceholder: "tu@empresa.com",
    selectedPlan: "Plan de interés",
    removePlan: "Quitar",
    message: "Mensaje",
    messagePlaceholder: "Cuéntanos sobre tus necesidades de monitoreo de agua",
    submit: "Enviar",
    sending: "Enviando…",
    disclosure: "Tus datos se envían a través de Formspree para que el equipo de Qlic pueda responderte.",
    errors: {
      name: "Ingresa tu nombre.",
      email: "Ingresa un correo válido.",
      message: "Ingresa un mensaje.",
    },
    success: "Recibimos tu consulta.",
    error: "No pudimos enviar tu consulta. Intenta de nuevo.",
    rateLimited: "Espera un momento antes de intentar de nuevo.",
  },
  footer: {
    description:
      "Un uso más inteligente del agua empieza con mejor visibilidad.",
    company: "Empresa",
    help: "Ayuda",
    community: "Comunidad",
    about: "Nosotros",
    team: "Equipo",
    contact: "Contacto",
    faq: "Preguntas frecuentes",
    stories: "Historias del agua",
    terms: "Términos y condiciones",
    rights: "©2026 Qlic. Todos los derechos reservados",
  },
  meta: {
    title: "Qlic | Monitoreo inteligente del agua",
    description:
      "Monitorea el consumo de agua, detecta patrones inusuales y actúa con alertas claras para tu hogar o negocio.",
  },
  common: { arrow: "Flecha", externalLink: "Enlace externo" },
} as const
