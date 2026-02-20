/**
 * Configuração central do site — edite aqui para alterar textos, links e dados.
 * Todos os componentes consomem APENAS os dados deste arquivo.
 */

export const siteData = {
  // Nome da empresa
  companyName: "Sol Dance",

  // Caminho da logo (troque pela imagem da empresa; deixe em public/ ou use URL)
  logoPath: "./logo.svg",

  // Mensagens e frases do site
  hero: {
    title: "Dançar é deixar o sol que existe em você iluminar o mundo.",
    subtitle: "Descubra sua expressão através da dança. Turmas para todas as idades.",
    ctaButton: "Fale conosco no WhatsApp",
  },

  quemSomos: {
    title: "Quem Somos",
    text: "A Sol Dance nasceu do amor pela dança e pela vontade de levar essa arte para todas as idades. Nossa missão é criar um espaço acolhedor onde cada aluno possa descobrir seu ritmo, ganhar confiança e se expressar com liberdade. Com professores qualificados e uma metodologia que respeita o tempo de cada um, oferecemos aulas de Ballet, Jazz, Hip Hop e Dança Moderna em um ambiente moderno e inspirador. Venha fazer parte da nossa família e deixe a dança iluminar seus dias.",
  },

  dancas: {
    title: "Nossos Estilos",
    subtitle: "Estilos de dança para todos os gostos e idades",
    items: [
      { name: "Ballet", description: "Clássico, elegante e técnico. Base para todas as danças.", icon: "🩰" },
      { name: "Jazz", description: "Energia, musicalidade e estilo. Dança moderna e divertida.", icon: "👠" },
      { name: "Hip Hop", description: "Street dance, atitude e ritmo. Expressão e identidade.", icon: "👟" },
      { name: "Dança Moderna", description: "Liberdade de movimento e emoção. Contemporâneo e criativo.", icon: "🤸" },
    ],
  },

  contato: {
    title: "Contato",
    subtitle: "Estamos prontos para receber você",
    whatsappButton: "Conversar no WhatsApp",
    instagramLabel: "Siga-nos no Instagram",
  },

  // Contatos (edite números e links)
  whatsapp: "5534991769773",
  whatsappMessage: "Olá! Gostaria de mais informações sobre as aulas de dança.",
  instagram: "https://www.instagram.com/soldanceudia/",

  // Endereços
  addresses: [
    {
      label: "Unidade 1 — São Jorge",
      text: "Rua Altivo Ferreira Batista 635",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.486080476712!2d-48.233517125180946!3d-18.954128608663016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94a45005147e42eb%3A0x3853b783e776ff1b!2sR.%20Altivo%20Ferreira%20Batista%2C%20N%C3%BAmero%20635%20-%20S%C3%A3o%20Jorge%2C%20Uberl%C3%A2ndia%20-%20MG%2C%2038410-036!5e0!3m2!1spt-BR!2sbr!4v1770989557212!5m2!1spt-BR!2sbr" 
    },
    {
      label: "Unidade 2 — Shopping Park",
      text: "Rua João Francisco da Silva 616",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3772.8278955258597!2d-48.27083849999999!3d-18.9832067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94a45ae5a75cce0b%3A0x1eccd460a2c1e649!2sR.%20Jo%C3%A3o%20Francisco%20da%20Silva%2C%20616%20-%20Shopping%20Park%2C%20Uberl%C3%A2ndia%20-%20MG%2C%2038425-547!5e0!3m2!1spt-BR!2sbr!4v1770989496781!5m2!1spt-BR!2sbr"
    },
  ],

  // Menu (ids para scroll suave)
  menu: [
    { label: "Quem Somos", id: "quem-somos" },
    { label: "Estilos", id: "dancas" },
    { label: "Contato", id: "contato" },
  ],

  // Footer
  footer: {
    rights: "Todos os direitos reservados. Desenvolvido por @riquelmy_2612",
  },
};
