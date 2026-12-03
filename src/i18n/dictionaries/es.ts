import type { Dictionary } from "./en";

const es: Dictionary = {
  meta: {
    title: "Southbridge Football Intelligence | Inteligencia de mercado y scouting",
    description:
      "Inteligencia de mercado futbolístico, scouting y alianzas estratégicas entre Sudamérica y el fútbol internacional.",
  },
  nav: {
    home: "Inicio",
    about: "Nosotros",
    markets: "Mercados",
    clubs: "Para clubes",
    agents: "Para agentes",
    insights: "Insights",
    contact: "Contacto",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    language: "Idioma",
  },
  hero: {
    eyebrow: "FÚTBOL SIN FRONTERAS",
    title: "Conectamos talento, mercados y oportunidades.",
    body: "Inteligencia de mercado futbolístico, scouting y alianzas estratégicas entre Sudamérica y el fútbol internacional.",
    ctaPrimary: "SOLICITAR UN INFORME DE SCOUTING",
    ctaSecondary: "CONVERTIRSE EN SOCIO ESTRATÉGICO",
    markets: {
      brazil: "BRASIL",
      argentina: "ARGENTINA",
      mexico: "MÉXICO",
      usa: "EE. UU.",
    },
  },
  about: {
    eyebrow: "NOSOTROS",
    title: "Conectamos mercados del fútbol",
    p1: "Somos una iniciativa independiente de inteligencia futbolística y scouting enfocada en desarrollar relaciones estratégicas entre clubes, agentes licenciados y profesionales de la industria.",
    p2: "Nuestra misión es entender las necesidades de reclutamiento de clubes internacionales, identificar talento relevante en Sudamérica y respaldar decisiones deportivas informadas mediante inteligencia de mercado, análisis de video y scouting profesional.",
    p3: "Nuestro enfoque inicial es Brasil, Argentina y México, con una visión de largo plazo de conectar mercados del fútbol a nivel mundial — incluyendo la expansión planeada hacia Estados Unidos y Europa.",
    p4: "Cada investigación comienza por las necesidades deportivas, contractuales y financieras del club. No competimos con agentes establecidos: somos posibles socios.",
  },
  markets: {
    eyebrow: "MERCADOS GLOBALES",
    title: "Mercados estratégicos",
    intro:
      "Nuestro diferencial: primero entender la necesidad del club y después investigar el mercado. Presentamos mercados de interés y expansión — no afirmamos oficinas locales sin establecimiento formal.",
    europeNote:
      "La expansión futura también contempla mercados europeos, además de Estados Unidos.",
    items: [
      {
        id: "brazil",
        flag: "🇧🇷",
        name: "Brasil",
        stage: "Talent Sourcing",
        body: "Serie A, Serie B, categorías formativas y relación con agentes brasileños.",
      },
      {
        id: "argentina",
        flag: "🇦🇷",
        name: "Argentina",
        stage: "Talent Sourcing",
        body: "Primera División, Primera Nacional, reservas y agencias de representación.",
      },
      {
        id: "mexico",
        flag: "🇲🇽",
        name: "México",
        stage: "Club Development",
        body: "Nuestro primer mercado prioritario para relacionamiento, identificación de demandas y desarrollo comercial.",
      },
      {
        id: "usa",
        flag: "🇺🇸",
        name: "Estados Unidos",
        stage: "Future Expansion",
        body: "Expansión planeada para MLS, USL y otros segmentos del fútbol norteamericano.",
      },
    ],
  },
  clubs: {
    eyebrow: "PARA CLUBES Y DIRECTORES DEPORTIVOS",
    title: "Sus necesidades. Nuestra inteligencia de mercado.",
    body: "Cuéntenos qué busca su club. Analizamos el mercado sudamericano según sus requisitos deportivos y financieros.",
    checks: [
      "Investigación de mercado personalizada",
      "Scouting por posición",
      "Análisis contractual y de mercado",
      "Reportes de video y rendimiento",
      "Insights de mercados internacionales",
    ],
    cta: "HABLAR DE SUS NECESIDADES DE RECLUTAMIENTO",
    servicesTitle: "Servicios",
    services: [
      { name: "Squad Needs Analysis", desc: "Identificación de necesidades del plantel" },
      { name: "Market Mapping", desc: "Mapeo de atletas en Brasil y Argentina" },
      { name: "Contract Intelligence", desc: "Monitoreo de jugadores al final de contrato" },
      { name: "Player Profiling", desc: "Evaluación técnica, física y táctica" },
      { name: "Financial Analysis", desc: "Análisis de valores estimados y viabilidad" },
      { name: "Customized Shortlists", desc: "Selección personalizada de perfiles" },
      { name: "Video Analysis", desc: "Análisis de partidos y rendimiento" },
      { name: "Market Reports", desc: "Informes sobre oportunidades de mercado" },
    ],
  },
  agents: {
    eyebrow: "PARA AGENTES Y AGENCIAS DE FÚTBOL",
    title: "Ampliemos su mercado.",
    body: "Buscamos alianzas estratégicas con agentes establecidos interesados en desarrollar nuevas oportunidades y entender la demanda de reclutamiento en mercados internacionales.",
    checks: [
      "Inteligencia del mercado mexicano",
      "Análisis de demanda de reclutamiento",
      "Desarrollo de red profesional",
      "Colaboración confidencial",
      "Respeto a la representación existente",
    ],
    cta: "EXPLORAR UNA ALIANZA ESTRATÉGICA",
  },
  methodology: {
    eyebrow: "NUESTRA METODOLOGÍA",
    title: "Cómo trabajamos",
    slogan: "Empezamos por la demanda del club, no por el jugador.",
    steps: [
      {
        name: "Understand",
        body: "Identificar posición, perfil técnico, presupuesto y ventana con el club.",
      },
      {
        name: "Research",
        body: "Mapear los mercados brasileño y argentino, contratos y desempeño.",
      },
      {
        name: "Analyze",
        body: "Evaluar aspectos técnicos, estadísticos, contractuales y financieros.",
      },
      {
        name: "Shortlist",
        body: "Entregar listas de perfiles e informes de scouting personalizados.",
      },
      {
        name: "Licensed Representation",
        body: "Eventuales servicios regulados de agente y negociación quedan a cargo de profesionales debidamente habilitados, conforme a las normas aplicables.",
      },
    ],
  },
  intelligence: {
    eyebrow: "FOOTBALL INTELLIGENCE",
    title: "Player Intelligence Report",
    demoLabel: "Perfil ficticio demostrativo",
    disclaimer:
      "Todos los datos e indicadores de este ejemplo son ficticios. La metodología de puntuación deberá desarrollarse y validarse.",
    position: "Attacking Winger",
    meta: "Brasil • Serie B • U23",
    labels: {
      age: "Edad",
      height: "Altura",
      foot: "Pie",
      minutes: "Minutos",
      goals: "Goles",
      assists: "Asistencias",
      technical: "Evaluación técnica",
      value: "Valor de mercado estimado",
      contract: "Fin de contrato",
      compatibility: "Compatibilidad Liga MX",
      left: "Izquierdo",
    },
    stats: {
      age: "22",
      height: "1,79 m",
      foot: "Izquierdo",
      minutes: "1.870",
      goals: "8",
      assists: "6",
      value: "US$ 850.000",
      contract: "Diciembre de 2026",
      score: "87/100",
    },
    skills: [
      { name: "Velocidad", value: 90 },
      { name: "Regate", value: 86 },
      { name: "Definición", value: 78 },
      { name: "Pase", value: 81 },
      { name: "Trabajo defensivo", value: 65 },
      { name: "Físico", value: 82 },
    ],
  },
  clubForm: {
    eyebrow: "SOLICITUD DE RECLUTAMIENTO",
    title: "Solicitud de scouting",
    intro:
      "Cuéntenos qué necesita su club. Las solicitudes son confidenciales y se envían a nuestro sistema privado — nunca se publican en el sitio.",
    sections: {
      identity: "Identificación",
      profile: "Perfil del jugador",
      financial: "Condiciones financieras",
      privacy: "Privacidad",
    },
    fields: {
      club: "Club",
      name: "Nombre completo",
      role: "Cargo",
      email: "Correo institucional",
      whatsapp: "WhatsApp (opcional)",
      position: "Posición",
      ageMin: "Edad mínima",
      ageMax: "Edad máxima",
      foot: "Pie dominante",
      market: "Mercado preferido",
      traits: "Características técnicas y tácticas",
      dealType: "Tipo de operación",
      budget: "Presupuesto estimado",
      salary: "Salario mensual máximo",
      window: "Ventana de mercado",
      confidentialBudget: "Mantener el presupuesto confidencial",
      consent:
        "Entiendo el aviso de tratamiento de datos y consiento ser contactado por esta solicitud profesional.",
    },
    options: {
      foot: [
        { value: "right", label: "Derecho" },
        { value: "left", label: "Izquierdo" },
        { value: "any", label: "Cualquiera" },
      ],
      market: [
        { value: "brazil-argentina", label: "Brasil y Argentina" },
        { value: "brazil", label: "Brasil" },
        { value: "argentina", label: "Argentina" },
        { value: "open", label: "Abierto / a conversar" },
      ],
      dealType: [
        { value: "purchase-loan", label: "Compra o préstamo" },
        { value: "purchase", label: "Compra" },
        { value: "loan", label: "Préstamo" },
        { value: "free", label: "Agente libre" },
      ],
      budget: [
        { value: "under-500k", label: "Menos de US$ 500.000" },
        { value: "500k-1m", label: "US$ 500.000–1 millón" },
        { value: "1-2m", label: "US$ 1–2 millones" },
        { value: "2-5m", label: "US$ 2–5 millones" },
        { value: "over-5m", label: "Más de US$ 5 millones" },
        { value: "confidential", label: "Confidencial / a conversar" },
      ],
      window: [
        { value: "next", label: "Próxima ventana" },
        { value: "summer", label: "Verano" },
        { value: "winter", label: "Invierno" },
        { value: "flexible", label: "Flexible" },
      ],
      position: [
        { value: "gk", label: "Portero" },
        { value: "cb", label: "Defensa central" },
        { value: "fb", label: "Lateral" },
        { value: "dm", label: "Mediocentro defensivo" },
        { value: "cm", label: "Mediocentro" },
        { value: "am", label: "Mediapunta" },
        { value: "winger", label: "Extremo" },
        { value: "st", label: "Delantero" },
        { value: "other", label: "Otra / múltiples" },
      ],
    },
    submit: "Enviar solicitud de scouting",
    demoNotice:
      "Entorno de demostración: sin credenciales de CRM la interfaz se prueba localmente. La confirmación real depende de la integración con HubSpot.",
    success:
      "Solicitud recibida. La revisaremos de forma privada y le contactaremos con los datos profesionales indicados.",
    errors: {
      required: "Este campo es obligatorio.",
      email: "Ingrese un correo profesional válido.",
      ageRange: "La edad máxima debe ser mayor o igual a la mínima.",
      ageBounds: "Las edades deben estar entre 16 y 45 en este flujo B2B.",
      consent: "El consentimiento es necesario para enviar la solicitud.",
      generic: "No fue posible enviar la solicitud. Intente de nuevo.",
      honeypot: "Envío rechazado.",
    },
  },
  agentForm: {
    eyebrow: "ALIANZAS ESTRATÉGICAS",
    title: "Registro de socios",
    intro:
      "Para agentes y agencias interesados en colaborar. Solicite solo una descripción general de la cartera — sin listas completas de atletas.",
    fields: {
      name: "Nombre del agente",
      agency: "Nombre de la agencia",
      country: "País",
      fifaLicence: "Información de licencia FIFA (para verificación)",
      website: "Sitio oficial",
      linkedin: "Perfil de LinkedIn",
      email: "Correo corporativo",
      whatsapp: "WhatsApp profesional",
      markets: "Mercados de actuación",
      portfolio: "Perfil general de la cartera",
      interest: "Interés de colaboración",
      consent:
        "Entiendo el aviso de tratamiento de datos y consiento ser contactado sobre una posible alianza.",
    },
    submit: "Enviar interés de alianza",
    success:
      "Interés recibido. Revisaremos las credenciales de forma privada y daremos seguimiento con sus datos profesionales.",
    errors: {
      required: "Este campo es obligatorio.",
      email: "Ingrese un correo corporativo válido.",
      consent: "El consentimiento es necesario para enviar.",
      generic: "No fue posible enviar. Intente de nuevo.",
    },
  },
  founder: {
    eyebrow: "FUNDADOR",
    title: "Elvis Martins",
    role: "Founder & Business Development",
    location: "Estados Unidos",
    bio: "Enfocado en construir relaciones estratégicas en mercados internacionales del fútbol, desarrollar iniciativas independientes de scouting y conectar la inteligencia sudamericana con necesidades internacionales de reclutamiento.",
    photoPlaceholder: "Foto profesional",
    photoNote: "Retrato profesional autorizado pendiente de entrega del cliente.",
  },
  insights: {
    eyebrow: "INSIGHTS",
    title: "Líneas de inteligencia de mercado",
    intro:
      "Líneas editoriales para contenido verificado. Los artículos se publican solo cuando la fuente y la fecha estén aprobadas.",
    status: "Línea editorial — contenido pendiente de aprobación",
    items: [
      {
        id: "br",
        title: "Brazilian Football Market Report",
        body: "Oportunidades en Serie A y Serie B",
      },
      {
        id: "ar",
        title: "Argentina Talent Watch",
        body: "Monitoreo de talentos emergentes",
      },
      {
        id: "mx",
        title: "Liga MX Recruitment Trends",
        body: "Análisis de tendencias de contratación",
      },
      {
        id: "contracts",
        title: "Contract Expiration Watch",
        body: "Jugadores al final de contrato",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Preguntas comerciales",
    items: [
      {
        q: "¿Qué mercados se investigan?",
        a: "La investigación primaria cubre Brasil y Argentina para sourcing de talento, con México como mercado prioritario de desarrollo con clubes. Estados Unidos y Europa son mercados de expansión planeada.",
      },
      {
        q: "¿Cómo solicito un informe?",
        a: "Use el formulario de Solicitud de scouting para clubes. Describa posición, perfil, ventana presupuestaria y restricciones. Registramos la demanda de forma privada y damos seguimiento por canales profesionales.",
      },
      {
        q: "¿Cómo se tratan las demandas de los clubes?",
        a: "Las demandas son confidenciales, nunca se publican en el sitio público y se enrutan a nuestro flujo privado de CRM para notificación interna y seguimiento humano.",
      },
      {
        q: "¿Cuál es el alcance de actuación?",
        a: "Ofrecemos inteligencia de mercado, investigación de scouting y facilitación de alianzas estratégicas. Los servicios regulados de agente y las negociaciones permanecen con profesionales debidamente licenciados.",
      },
      {
        q: "¿Cómo inicio una alianza?",
        a: "Agentes y agencias pueden enviar el formulario de Alianzas estratégicas con datos de verificación de licencia y una descripción general de la cartera. Solo presentamos alianzas confirmadas y autorizadas.",
      },
    ],
  },
  contact: {
    eyebrow: "CONTACTO",
    title: "Inicie una conversación",
    body: "Agende una reunión o contáctenos por canales institucionales. La captación inicial se limita a contactos profesionales B2B.",
    schedule: "Agendar reunión",
    email: "Correo institucional",
    whatsapp: "WhatsApp Business",
    pending: "Datos de contacto pendientes de configuración del cliente",
  },
  footer: {
    tagline:
      "Inteligencia independiente de mercado futbolístico que conecta Sudamérica con el reclutamiento internacional.",
    nav: "Navegación",
    languages: "Idiomas",
    legal: "Legal",
    rights: "Todos los derechos reservados.",
    provisional: "Nombre de marca de trabajo — sujeto a validación de marca y dominio.",
    legalLinks: {
      privacy: "Política de privacidad",
      terms: "Términos de uso",
      compliance: "Conformidad regulatoria",
      confidentiality: "Confidencialidad",
      data: "Protección de datos",
      estimates: "Aviso sobre estimaciones",
    },
  },
  legal: {
    draftBanner: "BORRADOR PARA REVISIÓN LEGAL — no es asesoría publicada definitiva.",
    back: "Volver al inicio",
    privacy: {
      title: "Política de privacidad",
      body: [
        "Este borrador describe cómo Southbridge Football Intelligence pretende tratar los datos de contacto profesional enviados mediante formularios institucionales.",
        "Los datos recopilados se limitan a información profesional B2B necesaria para responder a solicitudes de scouting o alianza.",
        "No publicamos demandas de clubes ni envíos de socios en el sitio público.",
        "Detalles de contacto, plazos de conservación, encargados (por ejemplo HubSpot) y transferencias internacionales deben confirmarse con asesoría legal antes de la publicación.",
      ],
    },
    terms: {
      title: "Términos de uso",
      body: [
        "Este sitio ofrece información institucional sobre una iniciativa independiente de inteligencia futbolística y scouting.",
        "El contenido no constituye una oferta de servicios regulados de agente de fútbol salvo que se declare expresamente y exista licencia.",
        "Los usuarios deben proporcionar información profesional veraz y no deben enviar datos personales de menores mediante estos formularios.",
        "Los términos finales, responsabilidad y ley aplicable requieren revisión legal antes del lanzamiento.",
      ],
    },
    compliance: {
      title: "Conformidad regulatoria",
      body: [
        "Las normas de FIFA y nacionales pueden exigir licencia personal de agente para servicios intermediarios regulados.",
        "Hasta confirmar dichas licencias, la oferta pública se limita a servicios legítimos de scouting, investigación e inteligencia de mercado.",
        "Las negociaciones y la representación regulada, cuando apliquen, permanecen con profesionales debidamente licenciados.",
        "Ninguna alianza, cliente o licencia debe anunciarse sin confirmación y autorización.",
      ],
    },
    confidentiality: {
      title: "Confidencialidad",
      body: [
        "Los requisitos de reclutamiento de clubes y las propuestas de alianza de agentes se tratan como información comercial confidencial.",
        "El acceso se restringe a flujos internos autorizados y encargados aprobados.",
        "Las páginas públicas no expondrán shortlists, presupuestos ni inventarios de atletas enviados por formularios privados.",
      ],
    },
    data: {
      title: "Protección de datos",
      body: [
        "Los envíos se validan en el navegador y en el servidor, se protegen contra spam básico y se mantienen fuera de logs públicos y payloads de analytics.",
        "Los identificadores personales se excluyen de los eventos de analytics para scouting, alianza y agendamiento.",
        "La captación inicial evita el registro de menores para reducir la complejidad legal y de protección de datos.",
        "Acuerdos con encargados, retención y derechos de los titulares requieren aprobación legal.",
      ],
    },
    estimates: {
      title: "Aviso sobre estimaciones",
      body: [
        "Los valores de mercado, puntajes de compatibilidad y métricas de ejemplo mostrados en este sitio son ilustrativos o ficticios salvo que se indiquen fuente, fecha y nivel de confirmación.",
        "Los reportes demostrativos comunican metodología y calidad de presentación — no recomiendan un traspaso específico.",
        "Los reportes reales deben indicar fuente, fecha, contexto y grado de confirmación.",
      ],
    },
  },
  common: {
    loading: "Enviando…",
    required: "Obligatorio",
    optional: "Opcional",
  },
};

export default es;
