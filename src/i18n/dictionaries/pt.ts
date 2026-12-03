import type { Dictionary } from "./en";

const pt: Dictionary = {
  meta: {
    title: "Southbridge Football Intelligence | Inteligência de mercado e scouting",
    description:
      "Inteligência de mercado do futebol, scouting e parcerias estratégicas conectando a América do Sul ao mercado internacional.",
  },
  nav: {
    home: "Início",
    about: "Sobre",
    markets: "Mercados",
    clubs: "Para clubes",
    agents: "Para agentes",
    insights: "Insights",
    contact: "Contato",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    language: "Idioma",
  },
  hero: {
    eyebrow: "FUTEBOL SEM FRONTEIRAS",
    title: "Conectamos talento, mercados e oportunidades.",
    body: "Inteligência de mercado do futebol, scouting e parcerias estratégicas conectando a América do Sul ao futebol internacional.",
    ctaPrimary: "SOLICITAR UM INFORME DE SCOUTING",
    ctaSecondary: "TORNAR-SE SÓCIO ESTRATÉGICO",
    markets: {
      brazil: "BRASIL",
      argentina: "ARGENTINA",
      mexico: "MÉXICO",
      usa: "EUA",
    },
  },
  about: {
    eyebrow: "SOBRE NÓS",
    title: "Conectando mercados do futebol",
    p1: "Somos uma iniciativa independente de inteligência e scouting focada em desenvolver relações estratégicas entre clubes, agentes licenciados e profissionais do setor.",
    p2: "Nossa missão é compreender as necessidades de recrutamento de clubes internacionais, identificar talentos relevantes na América do Sul e apoiar decisões esportivas informadas por meio de inteligência de mercado, análise de vídeo e scouting profissional.",
    p3: "Nosso foco inicial é Brasil, Argentina e México, com visão de longo prazo de conectar mercados do futebol no mundo — incluindo expansão planejada para Estados Unidos e Europa.",
    p4: "Cada pesquisa começa pelas necessidades esportivas, contratuais e financeiras do clube. Não competimos com agentes estabelecidos — somos potenciais parceiros.",
  },
  markets: {
    eyebrow: "MERCADOS GLOBAIS",
    title: "Mercados estratégicos",
    intro:
      "Nosso diferencial: primeiro entender a necessidade do clube e depois pesquisar o mercado. Apresentamos mercados de interesse e expansão — sem afirmar escritórios locais sem estabelecimento formal.",
    europeNote:
      "A expansão futura também contempla mercados europeus, além dos Estados Unidos.",
    items: [
      {
        id: "brazil",
        flag: "🇧🇷",
        name: "Brasil",
        stage: "Talent Sourcing",
        body: "Série A, Série B, categorias de formação e relacionamento com agentes brasileiros.",
      },
      {
        id: "argentina",
        flag: "🇦🇷",
        name: "Argentina",
        stage: "Talent Sourcing",
        body: "Primera División, Primera Nacional, reservas e agências de representação.",
      },
      {
        id: "mexico",
        flag: "🇲🇽",
        name: "México",
        stage: "Club Development",
        body: "Nosso primeiro mercado prioritário para relacionamento, identificação de demandas e desenvolvimento comercial.",
      },
      {
        id: "usa",
        flag: "🇺🇸",
        name: "Estados Unidos",
        stage: "Future Expansion",
        body: "Expansão planejada para MLS, USL e outros segmentos do futebol norte-americano.",
      },
    ],
  },
  clubs: {
    eyebrow: "PARA CLUBES E DIRETORES ESPORTIVOS",
    title: "Suas necessidades. Nossa inteligência de mercado.",
    body: "Conte-nos o que o seu clube busca. Analisamos o mercado sul-americano conforme seus requisitos esportivos e financeiros.",
    checks: [
      "Pesquisa de mercado personalizada",
      "Scouting por posição",
      "Análise contratual e de mercado",
      "Relatórios de vídeo e desempenho",
      "Insights de mercados internacionais",
    ],
    cta: "DISCUTIR SUAS NECESSIDADES DE RECRUTAMENTO",
    servicesTitle: "Serviços",
    services: [
      { name: "Squad Needs Analysis", desc: "Identificação das necessidades do elenco" },
      { name: "Market Mapping", desc: "Mapeamento de atletas no Brasil e na Argentina" },
      { name: "Contract Intelligence", desc: "Monitoramento de jogadores em fim de contrato" },
      { name: "Player Profiling", desc: "Avaliação técnica, física e tática" },
      { name: "Financial Analysis", desc: "Análise de valores estimados e viabilidade" },
      { name: "Customized Shortlists", desc: "Seleção personalizada de perfis" },
      { name: "Video Analysis", desc: "Análise de partidas e desempenho" },
      { name: "Market Reports", desc: "Relatórios sobre oportunidades de mercado" },
    ],
  },
  agents: {
    eyebrow: "PARA AGENTES E AGÊNCIAS DE FUTEBOL",
    title: "Vamos expandir o seu mercado.",
    body: "Buscamos parcerias estratégicas com agentes estabelecidos interessados em desenvolver novas oportunidades e compreender a demanda de recrutamento em mercados internacionais.",
    checks: [
      "Inteligência do mercado mexicano",
      "Análise de demanda de recrutamento",
      "Desenvolvimento de rede profissional",
      "Colaboração confidencial",
      "Respeito à representação existente",
    ],
    cta: "EXPLORAR UMA PARCERIA ESTRATÉGICA",
  },
  methodology: {
    eyebrow: "NOSSA METODOLOGIA",
    title: "Como trabalhamos",
    slogan: "Começamos pela necessidade do clube, não pelo jogador.",
    steps: [
      {
        name: "Understand",
        body: "Identificar posição, perfil técnico, orçamento e janela com o clube.",
      },
      {
        name: "Research",
        body: "Mapear os mercados brasileiro e argentino, contratos e desempenho.",
      },
      {
        name: "Analyze",
        body: "Avaliar aspectos técnicos, estatísticos, contratuais e financeiros.",
      },
      {
        name: "Shortlist",
        body: "Entregar listas de perfis e relatórios de scouting personalizados.",
      },
      {
        name: "Licensed Representation",
        body: "Eventuais serviços regulamentados de agente e negociação ficam a cargo de profissionais devidamente habilitados, conforme as regras aplicáveis.",
      },
    ],
  },
  intelligence: {
    eyebrow: "FOOTBALL INTELLIGENCE",
    title: "Player Intelligence Report",
    demoLabel: "Perfil fictício demonstrativo",
    disclaimer:
      "Todos os dados e indicadores deste exemplo são fictícios. A metodologia de pontuação precisará ser desenvolvida e validada.",
    position: "Attacking Winger",
    meta: "Brasil • Série B • U23",
    labels: {
      age: "Idade",
      height: "Altura",
      foot: "Pé",
      minutes: "Minutos",
      goals: "Gols",
      assists: "Assistências",
      technical: "Avaliação técnica",
      value: "Valor de mercado estimado",
      contract: "Fim de contrato",
      compatibility: "Compatibilidade Liga MX",
      left: "Esquerdo",
    },
    stats: {
      age: "22",
      height: "1,79 m",
      foot: "Esquerdo",
      minutes: "1.870",
      goals: "8",
      assists: "6",
      value: "US$ 850.000",
      contract: "Dezembro de 2026",
      score: "87/100",
    },
    skills: [
      { name: "Velocidade", value: 90 },
      { name: "Drible", value: 86 },
      { name: "Finalização", value: 78 },
      { name: "Passe", value: 81 },
      { name: "Trabalho defensivo", value: 65 },
      { name: "Físico", value: 82 },
    ],
  },
  clubForm: {
    eyebrow: "SOLICITAÇÃO DE RECRUTAMENTO",
    title: "Solicitação de scouting",
    intro:
      "Conte-nos o que o seu clube precisa. As solicitações são confidenciais e enviadas ao nosso sistema privado — nunca publicadas no site.",
    sections: {
      identity: "Identificação",
      profile: "Perfil do jogador",
      financial: "Condições financeiras",
      privacy: "Privacidade",
    },
    fields: {
      club: "Clube",
      name: "Nome completo",
      role: "Cargo",
      email: "E-mail institucional",
      whatsapp: "WhatsApp (opcional)",
      position: "Posição",
      ageMin: "Idade mínima",
      ageMax: "Idade máxima",
      foot: "Pé dominante",
      market: "Mercado preferido",
      traits: "Características técnicas e táticas",
      dealType: "Tipo de operação",
      budget: "Orçamento estimado",
      salary: "Salário mensal máximo",
      window: "Janela de contratação",
      confidentialBudget: "Manter o orçamento confidencial",
      consent:
        "Compreendo o aviso de tratamento de dados e autorizo o contato para esta solicitação profissional.",
    },
    options: {
      foot: [
        { value: "right", label: "Direito" },
        { value: "left", label: "Esquerdo" },
        { value: "any", label: "Qualquer" },
      ],
      market: [
        { value: "brazil-argentina", label: "Brasil e Argentina" },
        { value: "brazil", label: "Brasil" },
        { value: "argentina", label: "Argentina" },
        { value: "open", label: "Aberto / a conversar" },
      ],
      dealType: [
        { value: "purchase-loan", label: "Compra ou empréstimo" },
        { value: "purchase", label: "Compra" },
        { value: "loan", label: "Empréstimo" },
        { value: "free", label: "Atleta livre" },
      ],
      budget: [
        { value: "under-500k", label: "Abaixo de US$ 500.000" },
        { value: "500k-1m", label: "US$ 500.000–1 milhão" },
        { value: "1-2m", label: "US$ 1–2 milhões" },
        { value: "2-5m", label: "US$ 2–5 milhões" },
        { value: "over-5m", label: "Acima de US$ 5 milhões" },
        { value: "confidential", label: "Confidencial / a conversar" },
      ],
      window: [
        { value: "next", label: "Próxima janela" },
        { value: "summer", label: "Verão" },
        { value: "winter", label: "Inverno" },
        { value: "flexible", label: "Flexível" },
      ],
      position: [
        { value: "gk", label: "Goleiro" },
        { value: "cb", label: "Zagueiro" },
        { value: "fb", label: "Lateral" },
        { value: "dm", label: "Volante" },
        { value: "cm", label: "Meio-campista" },
        { value: "am", label: "Meia ofensivo" },
        { value: "winger", label: "Ponta" },
        { value: "st", label: "Atacante" },
        { value: "other", label: "Outra / múltiplas" },
      ],
    },
    submit: "Enviar solicitação de scouting",
    demoNotice:
      "Ambiente de demonstração: sem credenciais de CRM a interface é testada localmente. A confirmação real depende da integração com HubSpot.",
    success:
      "Solicitação recebida. Vamos analisá-la de forma privada e entrar em contato pelos dados profissionais informados.",
    errors: {
      required: "Este campo é obrigatório.",
      email: "Informe um e-mail profissional válido.",
      ageRange: "A idade máxima deve ser maior ou igual à mínima.",
      ageBounds: "As idades devem estar entre 16 e 45 neste fluxo B2B.",
      consent: "O consentimento é necessário para enviar a solicitação.",
      generic: "Não foi possível enviar a solicitação. Tente novamente.",
      honeypot: "Envio rejeitado.",
    },
  },
  agentForm: {
    eyebrow: "PARCERIAS ESTRATÉGICAS",
    title: "Cadastro de parceiros",
    intro:
      "Para agentes e agências interessados em colaboração. Solicite apenas uma descrição geral da carteira — sem listas completas de atletas.",
    fields: {
      name: "Nome do agente",
      agency: "Nome da agência",
      country: "País",
      fifaLicence: "Informação de licença FIFA (para verificação)",
      website: "Site oficial",
      linkedin: "Perfil no LinkedIn",
      email: "E-mail corporativo",
      whatsapp: "WhatsApp profissional",
      markets: "Mercados de atuação",
      portfolio: "Perfil geral da carteira",
      interest: "Interesse de colaboração",
      consent:
        "Compreendo o aviso de tratamento de dados e autorizo o contato sobre uma possível parceria.",
    },
    submit: "Enviar interesse de parceria",
    success:
      "Interesse recebido. Vamos revisar as credenciais de forma privada e dar continuidade pelos seus contatos profissionais.",
    errors: {
      required: "Este campo é obrigatório.",
      email: "Informe um e-mail corporativo válido.",
      consent: "O consentimento é necessário para enviar.",
      generic: "Não foi possível enviar. Tente novamente.",
    },
  },
  founder: {
    eyebrow: "FUNDADOR",
    title: "Elvis Martins",
    role: "Founder & Business Development",
    location: "Estados Unidos",
    bio: "Focado em construir relações estratégicas em mercados internacionais do futebol, desenvolver iniciativas independentes de scouting e conectar a inteligência sul-americana às necessidades internacionais de recrutamento.",
    photoPlaceholder: "Foto profissional",
    photoNote: "Retrato profissional autorizado pendente de entrega do cliente.",
  },
  insights: {
    eyebrow: "INSIGHTS",
    title: "Linhas de inteligência de mercado",
    intro:
      "Linhas editoriais para conteúdo verificado. Artigos são publicados apenas quando fonte e data forem aprovadas.",
    status: "Linha editorial — conteúdo pendente de aprovação",
    items: [
      {
        id: "br",
        title: "Brazilian Football Market Report",
        body: "Oportunidades na Série A e Série B",
      },
      {
        id: "ar",
        title: "Argentina Talent Watch",
        body: "Monitoramento de talentos emergentes",
      },
      {
        id: "mx",
        title: "Liga MX Recruitment Trends",
        body: "Análise das tendências de contratação",
      },
      {
        id: "contracts",
        title: "Contract Expiration Watch",
        body: "Jogadores em fim de contrato",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Dúvidas comerciais",
    items: [
      {
        q: "Quais mercados são pesquisados?",
        a: "A pesquisa primária cobre Brasil e Argentina para sourcing de talentos, com o México como mercado prioritário de desenvolvimento com clubes. Estados Unidos e Europa são mercados de expansão planejada.",
      },
      {
        q: "Como solicitar um relatório?",
        a: "Use o formulário de Solicitação de scouting para clubes. Descreva posição, perfil, janela orçamentária e restrições. Registramos a demanda de forma privada e fazemos o follow-up por canais profissionais.",
      },
      {
        q: "Como as demandas dos clubes são tratadas?",
        a: "As demandas são confidenciais, nunca publicadas no site público, e encaminhadas ao fluxo privado de CRM para notificação interna e acompanhamento humano.",
      },
      {
        q: "Qual é o escopo de atuação?",
        a: "Oferecemos inteligência de mercado, pesquisa de scouting e facilitação de parcerias estratégicas. Serviços regulamentados de agente e negociações permanecem com profissionais devidamente licenciados.",
      },
      {
        q: "Como iniciar uma parceria?",
        a: "Agentes e agências podem enviar o formulário de Parcerias estratégicas com dados de verificação de licença e uma descrição geral da carteira. Só apresentamos parcerias confirmadas e autorizadas.",
      },
    ],
  },
  contact: {
    eyebrow: "CONTATO",
    title: "Inicie uma conversa",
    body: "Agende uma reunião ou fale conosco pelos canais institucionais. A captação inicial se limita a contatos profissionais B2B.",
    schedule: "Agendar reunião",
    email: "E-mail institucional",
    whatsapp: "WhatsApp Business",
    pending: "Dados de contato pendentes de configuração do cliente",
  },
  footer: {
    tagline:
      "Inteligência independente de mercado do futebol conectando a América do Sul ao recrutamento internacional.",
    nav: "Navegação",
    languages: "Idiomas",
    legal: "Legal",
    rights: "Todos os direitos reservados.",
    provisional: "Nome de marca de trabalho — sujeito à validação de marca e domínio.",
    legalLinks: {
      privacy: "Política de Privacidade",
      terms: "Termos de Uso",
      compliance: "Conformidade Regulatória",
      confidentiality: "Confidencialidade",
      data: "Proteção de Dados",
      estimates: "Aviso sobre Estimativas",
    },
  },
  legal: {
    draftBanner: "RASCUNHO PARA REVISÃO JURÍDICA — não é parecer publicado definitivo.",
    back: "Voltar ao início",
    privacy: {
      title: "Política de Privacidade",
      body: [
        "Este rascunho descreve como a Southbridge Football Intelligence pretende tratar dados de contato profissional enviados por formulários institucionais.",
        "Os dados coletados se limitam a informações profissionais B2B necessárias para responder a solicitações de scouting ou parceria.",
        "Não publicamos demandas de clubes nem envios de parceiros no site público.",
        "Detalhes de contato, prazos de retenção, processadores (por exemplo HubSpot) e transferências internacionais devem ser confirmados com assessoria jurídica antes da publicação.",
      ],
    },
    terms: {
      title: "Termos de Uso",
      body: [
        "Este site oferece informações institucionais sobre uma iniciativa independente de inteligência e scouting no futebol.",
        "O conteúdo não constitui oferta de serviços regulamentados de agente de futebol, salvo declaração expressa e licença.",
        "Os usuários devem fornecer informações profissionais verdadeiras e não devem enviar dados pessoais de menores por estes formulários.",
        "Termos finais, responsabilidade e lei aplicável exigem revisão jurídica antes do lançamento.",
      ],
    },
    compliance: {
      title: "Conformidade Regulatória",
      body: [
        "Regras da FIFA e nacionais podem exigir licença pessoal de agente para serviços intermediários regulamentados.",
        "Até a confirmação dessas licenças, a oferta pública se limita a serviços legítimos de scouting, pesquisa e inteligência de mercado.",
        "Negociações e representação regulamentada, quando aplicáveis, permanecem com profissionais devidamente licenciados.",
        "Nenhuma parceria, cliente ou licença deve ser anunciada sem confirmação e autorização.",
      ],
    },
    confidentiality: {
      title: "Confidencialidade",
      body: [
        "Requisitos de recrutamento de clubes e propostas de parceria de agentes são tratados como informação comercial confidencial.",
        "O acesso é restrito a fluxos internos autorizados e processadores aprovados.",
        "Páginas públicas não exporão shortlists, orçamentos nem inventários de atletas enviados por formulários privados.",
      ],
    },
    data: {
      title: "Proteção de Dados",
      body: [
        "Envios são validados no navegador e no servidor, protegidos contra spam básico e mantidos fora de logs públicos e payloads de analytics.",
        "Identificadores pessoais são excluídos dos eventos de analytics para scouting, parceria e agendamento.",
        "A captação inicial evita o cadastro de menores para reduzir a complexidade legal e de proteção de dados.",
        "Acordos com processadores, retenção e direitos dos titulares exigem aprovação jurídica.",
      ],
    },
    estimates: {
      title: "Aviso sobre Estimativas",
      body: [
        "Valores de mercado, scores de compatibilidade e métricas de exemplo neste site são ilustrativos ou fictícios, salvo indicação explícita de fonte, data e nível de confirmação.",
        "Relatórios demonstrativos comunicam metodologia e qualidade de apresentação — não recomendam uma transferência específica.",
        "Relatórios reais devem indicar fonte, data, contexto e grau de confirmação.",
      ],
    },
  },
  common: {
    loading: "Enviando…",
    required: "Obrigatório",
    optional: "Opcional",
  },
};

export default pt;
