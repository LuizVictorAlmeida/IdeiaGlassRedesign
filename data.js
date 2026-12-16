/* ==========================================================================
   IDEIA GLASS — STRUCTURED CATALOG, FINISHES, MANUALS & FINDER LOGIC DATA
   100% real product lines verified from ideiaglass.com.br
   ========================================================================== */

window.IDEIA_DATA = {
  contact: {
    phoneDisplay: "(11) 3016-9300",
    phoneHref: "tel:+551130169300",
    address: "Rua 13 de Maio, 911 — Bela Vista, São Paulo - SP",
    hours: "Seg. a Qui.: 08h–12h e 13h–18h · Sex.: 08h–12h e 13h–17h",
    instagram: "https://www.instagram.com/ideiaglass/",
    youtube: "https://www.youtube.com/user/ideiaglass",
    facebook: "https://www.facebook.com/ideiaglass.ferragens/",
    pinterest: "https://br.pinterest.com/ideiaglass/",
    linkedin: "https://www.linkedin.com/in/ideia-glass-85ba73113/"
  },

  finishMeta: {
    preto: { label: "Preto", swatch: "var(--swatch-preto)" },
    "preto-fosco": { label: "Preto Fosco", swatch: "var(--swatch-preto-fosco)" },
    dourado: { label: "Dourado", swatch: "var(--swatch-dourado)" },
    cromado: { label: "Cromado", swatch: "var(--swatch-cromado)" },
    rose: { label: "Rose Gold", swatch: "var(--swatch-rose)" },
    branco: { label: "Branco", swatch: "var(--swatch-branco)" },
    escovado: { label: "Aço Escovado", swatch: "var(--swatch-escovado)" },
    madeira: { label: "Amadeirado", swatch: "var(--swatch-madeira)" }
  },

  heroFinishes: [
    {
      id: "preto",
      label: "Preto",
      img: "img/hero-nobre-black.jpg",
      caption: "Box Nobre · Acabamento Preto com amortecedor integrado"
    },
    {
      id: "dourado",
      label: "Dourado",
      img: "img/hero-nobre-dourado.jpg",
      caption: "Box Nobre · Acabamento Dourado em banheiro contemporâneo"
    },
    {
      id: "escovado",
      label: "Aço Escovado",
      img: "img/box-nobre-escovado.jpg",
      caption: "Box Nobre · Aço Escovado para projetos minimalistas"
    },
    {
      id: "preto-fosco",
      label: "Preto Fosco",
      img: "img/nobre-black-fosco.jpg",
      caption: "Box Nobre · Preto Fosco acetinado de alta durabilidade"
    }
  ],

  products: [
    {
      id: "box-nobre",
      name: "Box Nobre",
      category: "box",
      categoryLabel: "Box de Banheiro",
      badge: "Destaque · 10 Cores",
      opening: "correr",
      openingLabel: "De correr com amortecedor",
      space: ["medio", "grande", "canto"],
      spaceLabel: "Frontal, Canto (C1) ou Duas Portas (F2/F3)",
      clearance: "Abertura suave com amortecimento anti-impacto",
      glassSpec: "Vidro temperado ou laminado 8mm",
      highlight: "Sistema de amortecimento que evita batidas e prolonga a vida útil do vidro",
      description:
        "Sistema premium de correr com amortecedores integrados para abertura e fechamento suaves em todos os formatos (F1, canto C1, F2 e F3 com duas portas centralizadas).",
      finishes: ["preto", "dourado", "escovado", "preto-fosco", "cromado", "branco", "rose"],
      img: "img/hero-nobre-black.jpg",
      finishPhotos: {
        preto: "img/hero-nobre-black.jpg",
        dourado: "img/hero-nobre-dourado.jpg",
        escovado: "img/box-nobre-escovado.jpg",
        "preto-fosco": "img/nobre-black-fosco.jpg"
      },
      manualUrl: "https://www.ideiaglass.com.br/manuais-tecnicos/",
      officialUrl: "https://www.ideiaglass.com.br/box-de-banheiro/box-nobre/"
    },
    {
      id: "box-elegance-oblongo",
      name: "Box Elegance Tubo Oblongo",
      category: "box",
      categoryLabel: "Box de Banheiro",
      badge: "Ícone da Marca",
      opening: "correr",
      openingLabel: "Roldanas aparentes (correr)",
      space: ["medio", "grande"],
      spaceLabel: "Banheiros médios e amplos",
      clearance: "Deslizamento leve e silencioso",
      glassSpec: "Vidro temperado 8mm · Tubo oblongo padronizado",
      highlight: "Roldanas aparentes em metais nobres tratados com design contemporâneo",
      description:
        "O clássico sistema de roldanas aparentes da Ideia Glass com tubo oblongo padronizado (compartilhado entre Elegance, Due e Encanto), unindo resistência mecânica e estética marcante.",
      finishes: ["cromado", "preto", "dourado", "rose", "branco"],
      img: "img/box-elegance-oblongo.jpg",
      manualUrl: "https://www.ideiaglass.com.br/manuais-tecnicos/",
      officialUrl: "https://www.ideiaglass.com.br/box-de-banheiro/box-elegance-tubo-oblongo/"
    },
    {
      id: "box-flex",
      name: "Box Flex",
      category: "box",
      categoryLabel: "Box de Banheiro",
      badge: "Até 90% Vão Livre",
      opening: "articulado",
      openingLabel: "Articulado (camarão)",
      space: ["pequeno", "canto"],
      spaceLabel: "Banheiros pequenos e vãos estreitos",
      clearance: "Até 90% de passagem livre",
      glassSpec: "Sem trilho superior · Dobradiças em metais nobres",
      highlight: "Original da Ideia Glass: dobra sobre si mesmo sem trilho superior",
      description:
        "Solução definitiva para banheiros compactos. As folhas articuladas dobram lateralmente liberando até 90% do vão de passagem, sem barra superior e com opção de montagem frontal ou de canto.",
      finishes: ["preto", "dourado", "cromado", "rose", "branco"],
      img: "img/box-flex.jpg",
      manualUrl: "https://www.ideiaglass.com.br/manuais-tecnicos/",
      officialUrl: "https://www.ideiaglass.com.br/box-de-banheiro/box-flex/"
    },
    {
      id: "box-certo",
      name: "Box Certo",
      category: "box",
      categoryLabel: "Box de Banheiro",
      badge: "Abertura 180°",
      opening: "giro",
      openingLabel: "Giro 180° semiautomático",
      space: ["pequeno", "medio", "canto"],
      spaceLabel: "Residências, hotéis e acessibilidade",
      clearance: "Abertura total para dentro e para fora",
      glassSpec: "3 paradas a cada 90° · Fechamento ao toque",
      highlight: "Fecha sozinho com leve toque — ideal para acessibilidade e hotelaria",
      description:
        "Porta de giro que abre 180° (para dentro e para fora) com paradas programadas a cada 90° e fechamento semiautomático. Montagem frontal, em canto, sobre banheira ou bipartida.",
      finishes: ["cromado", "preto", "branco", "escovado"],
      img: "img/box-certo.jpg",
      manualUrl: "https://www.ideiaglass.com.br/manuais-tecnicos/",
      officialUrl: "https://www.ideiaglass.com.br/box-de-banheiro/box-certo/"
    },
    {
      id: "box-encanto",
      name: "Box Encanto",
      category: "box",
      categoryLabel: "Box de Banheiro",
      badge: "Especial para Canto (L)",
      opening: "canto",
      openingLabel: "De canto com roldanas aparentes",
      space: ["canto", "medio", "grande"],
      spaceLabel: "Boxes de canto em L",
      clearance: "Entrada ampla pela quina (2 portas)",
      glassSpec: "2 portas de correr + 2 vidros fixos · 8mm",
      highlight: "Combina roldanas aparentes Elegance com entrada livre pela quina",
      description:
        "Desenvolvido especialmente para banheiros com box em L. Duas portas deslizantes se encontram no canto, criando uma entrada generosa com o visual sofisticado das roldanas aparentes.",
      finishes: ["cromado", "preto", "dourado", "rose", "branco"],
      img: "img/box-encanto.jpg",
      manualUrl: "https://www.ideiaglass.com.br/manuais-tecnicos/",
      officialUrl: "https://www.ideiaglass.com.br/box-de-banheiro/box-encanto/"
    },
    {
      id: "box-due",
      name: "Box Due",
      category: "box",
      categoryLabel: "Box de Banheiro",
      badge: "Duplo Chuveiro",
      opening: "correr",
      openingLabel: "Duas portas de correr",
      space: ["grande"],
      spaceLabel: "Salas de banho e grandes vãos",
      clearance: "Abertura dupla centralizada ou lateral",
      glassSpec: "Roldanas aparentes Elegance · 2 portas móveis",
      highlight: "Projetado para banheiros amplos e projetos com dois chuveiros",
      description:
        "Pensado para salas de banho espaçosas. Suas duas portas correm com leveza para o centro ou para as extremidades, entregando proporção monumental e acesso duplo.",
      finishes: ["rose", "dourado", "preto", "cromado", "branco"],
      img: "img/box-due.jpg",
      manualUrl: "https://www.ideiaglass.com.br/manuais-tecnicos/",
      officialUrl: "https://www.ideiaglass.com.br/box-de-banheiro/box-due/"
    },
    {
      id: "box-reto",
      name: "Box Reto",
      category: "box",
      categoryLabel: "Box de Banheiro",
      badge: "Até o Teto · Vãos 2,5m",
      opening: "sauna",
      openingLabel: "Perfil retangular oculto (Sauna)",
      space: ["medio", "grande"],
      spaceLabel: "Projetos até o teto e vãos de até 2,50m",
      clearance: "Ferragens ocultas com visual minimalista",
      glassSpec: "Perfil superior retangular com capa · Até 2,50m",
      highlight: "Permite box até o teto estilo sauna com ferragens totalmente embutidas",
      description:
        "Design arquitetônico minimalista com perfil superior retangular que oculta roldanas e ferragens. Possibilita fechamento até o teto (efeito sauna) e vence grandes vãos de até 2,50 metros.",
      finishes: ["dourado", "preto", "cromado", "branco"],
      img: "img/box-reto.jpg",
      manualUrl: "https://www.ideiaglass.com.br/wp-content/uploads/2019/07/Manual_Kit_Reto_-_12072021_-_A4.pdf",
      officialUrl: "https://www.ideiaglass.com.br/box-de-banheiro/box-reto/"
    },
    {
      id: "box-duplex",
      name: "Box Duplex",
      category: "lancamento",
      categoryLabel: "Lançamento · Box Sauna",
      badge: "Lançamento Patenteado",
      opening: "sauna",
      openingLabel: "Estilo Sauna · 2 folhas",
      space: ["medio", "grande"],
      spaceLabel: "Vãos contemporâneos até o teto",
      clearance: "Puxador asa linear · Porta até 75 kg",
      glassSpec: "Temperado 8/10mm ou laminado 4/5+5mm (550–1000mm)",
      highlight: "Sistema patenteado com roldana inoxidável e perfil minimalista até o teto",
      description:
        "Novo lançamento patenteado da Ideia Glass no conceito sauna até o teto. Suporta portas de até 75 kg com roldanas inoxidáveis e puxador asa linear integrado.",
      finishes: ["cromado", "preto", "dourado", "escovado"],
      img: "img/box-duplex.jpg",
      manualUrl: "https://www.ideiaglass.com.br/manuais-tecnicos/",
      officialUrl: "https://www.ideiaglass.com.br/lancamento/box-duplex/"
    },
    {
      id: "box-triplex",
      name: "Box Triplex",
      category: "lancamento",
      categoryLabel: "Lançamento · Box Sauna",
      badge: "Lançamento · 3 Folhas",
      opening: "sauna",
      openingLabel: "Estilo Sauna · 3 folhas",
      space: ["grande"],
      spaceLabel: "Grandes vãos e salas de banho",
      clearance: "3 folhas deslizantes de alta abertura",
      glassSpec: "Sistema até o teto · Engenharia de precisão",
      highlight: "Amplia o conceito sauna para vãos largos com três folhas simétricas",
      description:
        "Evolução para salas de banho de alto padrão com três folhas deslizantes até o teto, maximizando a passagem útil em vãos largos com vedação térmica e visual limpo.",
      finishes: ["escovado", "preto", "dourado", "cromado"],
      img: "img/box-triplex.jpg",
      manualUrl: "https://www.ideiaglass.com.br/manuais-tecnicos/",
      officialUrl: "https://www.ideiaglass.com.br/lancamento/box-triplex/"
    },
    {
      id: "box-luna",
      name: "Box Luna",
      category: "box",
      categoryLabel: "Box de Banheiro",
      badge: "Vidro Curvo",
      opening: "canto",
      openingLabel: "De canto com vidro curvo",
      space: ["pequeno", "canto"],
      spaceLabel: "Banheiros com necessidade de ganho de circulação",
      clearance: "Curvatura ergonômica que otimiza o corredor",
      glassSpec: "Vidro curvo (parceria Unividro) · Roldanas aparentes",
      highlight: "Suaviza a circulação externa com design curvo exclusivo",
      description:
        "Desenvolvido em parceria com a Unividro, o Box Luna combina vidro curvo com a elegância das roldanas aparentes, eliminando quinas vivas e ampliando a área útil de circulação.",
      finishes: ["cromado", "preto", "branco"],
      img: "img/box-luna.jpg",
      manualUrl: "https://www.ideiaglass.com.br/manuais-tecnicos/",
      officialUrl: "https://www.ideiaglass.com.br/box-de-banheiro/box-luna/"
    },
    {
      id: "box-elegance-redondo",
      name: "Box Elegance Tubo Redondo",
      category: "box",
      categoryLabel: "Box de Banheiro",
      badge: "Clássico",
      opening: "correr",
      openingLabel: "Roldanas aparentes (tubo redondo)",
      space: ["medio", "grande"],
      spaceLabel: "Banheiros residenciais clássicos e modernos",
      clearance: "Deslizamento fluido e leve",
      glassSpec: "Tubo redondo em metais nobres · Vidro 8mm",
      highlight: "O desenho original que consagrou as roldanas aparentes no Brasil",
      description:
        "Versão com tubo superior redondo que destaca as linhas orgânicas das roldanas aparentes, oferecendo durabilidade, silêncio no abrir e fechar e garantia de fábrica.",
      finishes: ["cromado", "preto", "dourado", "rose", "branco"],
      img: "img/box-elegance-redondo.jpg",
      manualUrl: "https://www.ideiaglass.com.br/manuais-tecnicos/",
      officialUrl: "https://www.ideiaglass.com.br/box-de-banheiro/box-elegance-tubo-redondo/"
    },
    {
      id: "porta-nobre",
      name: "Porta Nobre",
      category: "porta",
      categoryLabel: "Porta de Vidro",
      badge: "Amortecedor + Laminado",
      opening: "correr",
      openingLabel: "Porta deslizante com amortecedor",
      space: ["divisoria", "grande"],
      spaceLabel: "Salas, cozinhas, closets e escritórios",
      clearance: "100% personalizável com fechamento suave",
      glassSpec: "Compatível com vidro laminado 8mm (máxima segurança)",
      highlight: "Aceita acabamentos amadeirado, branco e metálicos com amortecimento anti-impacto",
      description:
        "Porta de correr arquitetônica 100% personalizável para divisão de ambientes integrados. Seus amortecedores evitam impactos bruscos e o trilho suporta vidro laminado 8mm.",
      finishes: ["madeira", "branco", "escovado", "preto", "dourado"],
      img: "img/porta-nobre-madeira.jpg",
      finishPhotos: {
        madeira: "img/porta-nobre-madeira.jpg",
        branco: "img/porta-nobre-branca.jpg",
        escovado: "img/porta-nobre-escovado.jpg"
      },
      manualUrl: "https://www.ideiaglass.com.br/manuais-tecnicos/",
      officialUrl: "https://www.ideiaglass.com.br/porta-de-vidro/porta-nobre/"
    },
    {
      id: "porta-vision",
      name: "Porta Vision",
      category: "porta",
      categoryLabel: "Porta de Vidro",
      badge: "Trilho Flutuante",
      opening: "correr",
      openingLabel: "Roldanas aparentes (fixação invisível)",
      space: ["divisoria", "medio", "grande"],
      spaceLabel: "Divisão de ambientes contemporâneos",
      clearance: "Efeito visual flutuante sem parafusos visíveis",
      glassSpec: "Fixação invisível do trilho na parede · 8/10mm",
      highlight: "Sistema exclusivo de fixação invisível do trilho com roldanas Elegance",
      description:
        "Porta de vidro de correr que une as icônicas roldanas aparentes Elegance ao sistema exclusivo de fixação invisível na parede, valorizando salas, lavabos e escritórios.",
      finishes: ["cromado", "preto", "dourado", "rose", "branco"],
      img: "img/porta-vision.jpg",
      manualUrl: "https://www.ideiaglass.com.br/manuais-tecnicos/",
      officialUrl: "https://www.ideiaglass.com.br/porta-de-vidro/porta-vision/"
    },
    {
      id: "porta-flex",
      name: "Porta Flex",
      category: "porta",
      categoryLabel: "Porta de Vidro",
      badge: "+90% Vão Livre",
      opening: "articulado",
      openingLabel: "Articulada sem trilho inferior",
      space: ["divisoria", "pequeno"],
      spaceLabel: "Lavabos, corredores e áreas compactas",
      clearance: "Mais de 90% de passagem sem trilho no chão",
      glassSpec: "Sistema pantográfico · Zero obstáculo no piso",
      highlight: "Libera quase todo o vão sem trilho inferior que acumule sujeira ou tropeços",
      description:
        "Porta articulada ideal para passagens compactas onde uma porta de giro ou de correr comum não caberia. Garante mais de 90% de vão livre sem trilho no piso.",
      finishes: ["cromado", "preto", "dourado", "rose", "branco"],
      img: "img/porta-flex.jpg",
      manualUrl: "https://www.ideiaglass.com.br/manuais-tecnicos/",
      officialUrl: "https://www.ideiaglass.com.br/porta-de-vidro/porta-flex/"
    },
    {
      id: "porta-certa",
      name: "Porta Certa",
      category: "porta",
      categoryLabel: "Porta de Vidro",
      badge: "Dispensa Mola de Piso",
      opening: "giro",
      openingLabel: "Giro 180° semiautomático",
      space: ["divisoria", "pequeno", "medio"],
      spaceLabel: "Hotéis, consultórios, gesso/drywall e acessibilidade",
      clearance: "Giro 180° sem furar piso nem teto de gesso",
      glassSpec: "Fechamento semiautomático · Sem mola hidráulica",
      highlight: "Dispensa recortes no piso e furações em teto de gesso ou drywall",
      description:
        "Porta de giro com fechamento automático suave que elimina a necessidade de mola de piso e obras invasivas em forro de gesso ou drywall — excelente para acessibilidade.",
      finishes: ["cromado", "preto", "branco", "escovado"],
      img: "img/porta-certa.jpg",
      manualUrl: "https://www.ideiaglass.com.br/manuais-tecnicos/",
      officialUrl: "https://www.ideiaglass.com.br/porta-de-vidro/porta-certa/"
    },
    {
      id: "prolongador-maxx",
      name: "Prolongador Maxx 50mm & Acessórios",
      category: "acessorio",
      categoryLabel: "Ferragens & Instalação",
      badge: "Linha Profissional",
      opening: "correr",
      openingLabel: "Fixação & Acabamento",
      space: ["divisoria", "grande"],
      spaceLabel: "Guarda-corpos, espelhos e acabamento de obra",
      clearance: "Precisão de montagem e proteção de piso",
      glassSpec: "Inox / Metais nobres · Linha Segury, Camaleão & Retrô",
      highlight: "Inclui Prolongador Maxx 50mm, Perfil Camaleão, Perfil Segury, Puxadores e Turbosil",
      description:
        "Linha completa de ferragens e acessórios pensada para elevar o padrão da instalação do vidraceiro: Prolongador Maxx 50mm, Perfil Camaleão, Perfil Retrô, Perfil Segury, Puxadores C/H e Aplicador Turbosil.",
      finishes: ["cromado", "preto", "dourado", "escovado", "branco"],
      img: "img/prolongador-maxx.jpg",
      manualUrl: "https://www.ideiaglass.com.br/acessorios/",
      officialUrl: "https://www.ideiaglass.com.br/prolongadores/"
    }
  ],

  manuals: [
    { name: "Manual Técnico — Kit Box Reto (PDF Direto)", type: "PDF", category: "Box", url: "https://www.ideiaglass.com.br/wp-content/uploads/2019/07/Manual_Kit_Reto_-_12072021_-_A4.pdf" },
    { name: "Manual Técnico — Box Nobre (F1 / C1 / F2 / F3)", type: "Guia", category: "Box", url: "https://www.ideiaglass.com.br/manuais-tecnicos/" },
    { name: "Manual Técnico — Box Elegance (Tubo Oblongo e Redondo)", type: "Guia", category: "Box", url: "https://www.ideiaglass.com.br/manuais-tecnicos/" },
    { name: "Manual Técnico — Box Flex (Articulado / Canto)", type: "Guia", category: "Box", url: "https://www.ideiaglass.com.br/manuais-tecnicos/" },
    { name: "Manual Técnico — Box Certo (Giro 180°)", type: "Guia", category: "Box", url: "https://www.ideiaglass.com.br/manuais-tecnicos/" },
    { name: "Manual Técnico — Box Encanto (Canto em L)", type: "Guia", category: "Box", url: "https://www.ideiaglass.com.br/manuais-tecnicos/" },
    { name: "Manual Técnico — Box Due (Duas Portas)", type: "Guia", category: "Box", url: "https://www.ideiaglass.com.br/manuais-tecnicos/" },
    { name: "Manual Técnico — Box Luna (Vidro Curvo)", type: "Guia", category: "Box", url: "https://www.ideiaglass.com.br/manuais-tecnicos/" },
    { name: "Manual Técnico — Porta Nobre (Vidro Laminado 8mm)", type: "Guia", category: "Porta", url: "https://www.ideiaglass.com.br/manuais-tecnicos/" },
    { name: "Manual Técnico — Porta Vision (Fixação Invisível)", type: "Guia", category: "Porta", url: "https://www.ideiaglass.com.br/manuais-tecnicos/" },
    { name: "Manual Técnico — Porta Flex & Porta Certa", type: "Guia", category: "Porta", url: "https://www.ideiaglass.com.br/manuais-tecnicos/" },
    { name: "Especificações Técnicas — Perfil Camaleão, Segury & Prolongadores", type: "Guia", category: "Acessório", url: "https://www.ideiaglass.com.br/acessorios/" }
  ]
};
