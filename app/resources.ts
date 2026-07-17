export type ResourceKind = "atividade" | "bonus";

export type LibraryResource = {
  id: string;
  number?: number;
  title: string;
  category: string;
  categoryId: string;
  kind: ResourceKind;
  image: string;
  age: string;
  level: string;
  application: string;
  tags: string[];
  bonusName?: string;
};

export const categories = [
  { id: "atencao-sustentada", name: "Atenção Sustentada", icon: "◎", color: "#12A7B5", range: "01–12" },
  { id: "atencao-seletiva", name: "Atenção Seletiva", icon: "⌕", color: "#2F80ED", range: "13–24" },
  { id: "memoria-visual", name: "Memória Visual", icon: "◉", color: "#9B6DDE", range: "25–36" },
  { id: "memoria-trabalho", name: "Memória de Trabalho", icon: "↻", color: "#F39C34", range: "37–48" },
  { id: "controle-inibitorio", name: "Controle Inibitório", icon: "◇", color: "#FF6B6B", range: "49–60" },
  { id: "flexibilidade", name: "Flexibilidade Cognitiva", icon: "↝", color: "#63C74D", range: "61–72" },
  { id: "planejamento", name: "Planejamento", icon: "✓", color: "#F5B82E", range: "73–84" },
  { id: "organizacao", name: "Organização e Sequenciamento", icon: "≡", color: "#25BBA8", range: "85–96" },
  { id: "resolucao", name: "Resolução de Problemas", icon: "✦", color: "#EF5D91", range: "97–108" },
  { id: "percepcao", name: "Percepção e Raciocínio", icon: "△", color: "#7658D6", range: "109–118" },
] as const;

const titlesByCategory: string[][] = [
  [
    "Cadê as Joaninhas?", "Ache os Balões", "Siga as Estrelas", "Onde Estão os Sóis?",
    "Peixinhos Listrados", "Conte os Brinquedos", "Duplas do Parque", "Trilha das Pegadas",
    "Copie com Atenção", "O Diferente da Fila", "Foguetes para Cima", "Missão Atenta",
  ],
  [
    "Círculos Azuis", "O que Mudou?", "Linhas Embaralhadas", "Regra Dupla",
    "O Mesmo Chapéu", "Caça à Letra A", "Dia de Chuva", "Escute e Aponte",
    "Sombra Certa", "Código de Símbolos", "Bingo da Atenção", "Roleta do Foco",
  ],
  [
    "Olhe, Cubra e Lembre", "Sequência de Frutas", "A Casa dos Bichos", "Vitrine Relâmpago",
    "Mapa do Tesouro", "Jogo da Memória", "Grade de Memória", "Qual Era o Robô?",
    "Foto do Piquenique", "História Relâmpago", "Conte o que Lembra", "Poses de Memória",
  ],
  [
    "Entrega do Correio", "Desenho Ditado", "Arrume a Mochila", "Chef Mandou",
    "Eco de Palavras", "Número + Ação", "Dupla Missão", "Lista do Mercado",
    "Robô dos Comandos", "Cartões que Mudam", "Mensagem Secreta", "Desafio Crescente",
  ],
  [
    "Faça o Contrário", "Pode ou Não Pode?", "Semáforo do Corpo", "Estátua Musical",
    "Não Toque no Vermelho", "Dia ou Noite", "Palmas Proibidas", "Monstro do Espera",
    "Segure o Som", "Espere a Estrela", "Corrida em Devagar", "Minha Vez, Sua Vez",
  ],
  [
    "Dois Jeitos de Separar", "A Regra Mudou!", "Outro Final", "Quantos Usos?",
    "Dois Caminhos", "Do Outro Lado", "Mais de um Grupo", "Roleta da Mudança",
    "Mesma Forma, Outra Ideia", "O que Pode Ser?", "Plano B", "A Pergunta Mudou",
  ],
  [
    "Missão Piquenique", "Antes de Começar", "Monte o Sanduíche", "Festa com 10 Moedas",
    "Rota das Entregas", "Torre com Limite", "Missão em 3 Passos", "Dia do Veterinário",
    "Meu Tempo", "Plano da Semente", "Equipe em Ação", "Nosso Mini-Teatro",
  ],
  [
    "Rotina da Manhã", "Do Grão à Flor", "Limonada em Ordem", "Do Menor ao Maior",
    "Minha Semana", "Cada Coisa em seu Lugar", "Antes, Durante e Depois", "Orquestra em Ordem",
    "A História se Embaralhou", "A Fila dos Bichos", "A Roda das Estações", "As Sombras do Dia",
  ],
  [
    "A Ponte Quebrou", "Um Guarda-Chuva para Três", "O Brinquedo Está Longe", "Lanche para Todos",
    "O Chão Molhou", "Chaves e Portas", "Quem Precisa de Ajuda?", "Complete a Pista",
    "O Mistério do Biscoito", "Consertando a Cena", "Três Soluções", "A Balsa dos Animais",
  ],
  [
    "Complete o Padrão", "Parte e Todo", "Visto de Cima", "Girou, mas é o Mesmo!",
    "Dobrou… Abriu!", "Uma Coisa Leva a Outra", "A Janela dos Segredos", "A Outra Metade",
    "A Balança das Formas", "Onde Cada Um Fica?",
  ],
];

const categoryApplications: Record<string, string> = {
  "atencao-sustentada": "Manter o foco durante buscas, rastreamentos e tarefas visuais contínuas.",
  "atencao-seletiva": "Selecionar estímulos relevantes e ignorar distrações visuais ou auditivas.",
  "memoria-visual": "Observar, guardar e recuperar imagens, posições, detalhes e sequências.",
  "memoria-trabalho": "Reter informações por alguns instantes para executar comandos e sequências.",
  "controle-inibitorio": "Esperar, interromper respostas automáticas e agir conforme uma regra.",
  flexibilidade: "Mudar regras, estratégias e pontos de vista diante de uma nova condição.",
  planejamento: "Antecipar materiais, etapas, ordem de ações, tempo e limites.",
  organizacao: "Ordenar acontecimentos, rotinas, tamanhos, ciclos e sequências temporais.",
  resolucao: "Analisar situações e escolher soluções seguras, possíveis ou cooperativas.",
  percepcao: "Perceber relações, padrões, partes, posições, rotações e lógica visual.",
};

function specificApplication(title: string, categoryId: string) {
  const t = title.toLocaleLowerCase("pt-BR");
  if (/trilha|linha|caminho|rota|pista|porta/.test(t)) return "Rastreamento visual, persistência e acompanhamento de trajetos.";
  if (/conte|moeda|tempo|balança/.test(t)) return "Contagem, monitoramento e atenção contínua aos detalhes.";
  if (/sequência|história|ordem|rotina|semana|estaç/.test(t)) return "Ordenação temporal, compreensão de sequência e antecipação.";
  if (/lembre|memória|cubra|foto|vitrine|mapa/.test(t)) return "Codificação, evocação e reconhecimento de informações visuais.";
  if (/comando|ditado|lista|eco|mensagem|escute/.test(t)) return "Retenção auditiva e execução organizada de instruções.";
  if (/contrário|espere|não |semáforo|estátua|proibida|minha vez/.test(t)) return "Inibição de resposta, espera e autorregulação comportamental.";
  if (/mudou|outro|mais de um|plano b|pode ser|dois jeitos/.test(t)) return "Mudança de regra, geração de alternativas e flexibilidade mental.";
  if (/plano|planej|antes|missão|festa|torre|equipe|teatro/.test(t)) return "Planejamento de etapas, escolhas e recursos antes de agir.";
  if (/quebrou|soluç|ajuda|molhou|mistério|consertando|balsa/.test(t)) return "Resolução de problemas cotidianos com análise de alternativas.";
  if (/padrão|parte|cima|girou|dobrou|metade|janela|onde cada/.test(t)) return "Percepção espacial, relações visuais e raciocínio lógico.";
  if (/ache|cadê|onde|caça|diferente|mesmo|sombra|círculo|peixinho|foguete/.test(t)) return "Busca visual, discriminação de estímulos e manutenção do foco.";
  return categoryApplications[categoryId];
}

const agePatterns = [
  ["2 a 6 anos", "3 a 5 anos", "4 a 6 anos", "3 a 5 anos", "4 a 6 anos", "4 a 6 anos", "3 a 5 anos", "4 a 6 anos", "5 a 6 anos", "3 a 5 anos", "4 a 6 anos", "5 a 6 anos"],
  ["3 a 5 anos", "4 a 6 anos", "4 a 6 anos", "4 a 6 anos", "4 a 6 anos", "4 a 6 anos", "3 a 5 anos", "3 a 5 anos", "3 a 5 anos", "5 a 6 anos", "3 a 6 anos", "4 a 6 anos"],
];

function ageFor(categoryIndex: number, pageIndex: number) {
  return agePatterns[categoryIndex]?.[pageIndex] ?? (categoryIndex === 9 ? "2 a 6 anos" : "4 a 6 anos");
}

function levelFor(pageIndex: number, categoryIndex: number) {
  if (categoryIndex === 9 && pageIndex < 3) return "Fácil";
  if (pageIndex < 3) return "Fácil";
  if (pageIndex < 8) return "Intermediário";
  return "Desafiador";
}

export const activities: LibraryResource[] = titlesByCategory.flatMap((titles, categoryIndex) => {
  const category = categories[categoryIndex];
  const start = categoryIndex * 12 + 1;
  return titles.map((title, pageIndex) => {
    const number = start + pageIndex;
    const page = String(pageIndex + 1).padStart(2, "0");
    const block = String(categoryIndex + 1).padStart(2, "0");
    return {
      id: `atividade-${String(number).padStart(3, "0")}`,
      number,
      title,
      category: category.name,
      categoryId: category.id,
      kind: "atividade" as const,
      image: `/resources/activities/bloco-${block}/page-${page}.jpg`,
      age: ageFor(categoryIndex, pageIndex),
      level: levelFor(pageIndex, categoryIndex),
      application: specificApplication(title, category.id),
      tags: [category.name, "atividade imprimível", "estimulação cognitiva", title],
    };
  });
});

const bonusDefinitions = [
  {
    name: "Checklist de Avaliação Cognitiva Inicial",
    application: "Observação inicial, registro de habilidades e planejamento dos próximos passos.",
    titles: ["Capa", "Identificação e Contexto", "Observação das Habilidades", "Síntese e Próximos Passos"],
  },
  {
    name: "Plano de Sessão de 50 Minutos",
    application: "Organização de sessões presenciais ou online com objetivos e etapas claras.",
    titles: ["Capa", "Modelo em Branco", "Plano Presencial", "Plano Online", "Exemplo: Foco e Atenção", "Exemplo: Memória Visual", "Exemplo: Pensar Antes de Agir"],
  },
  {
    name: "20 Jogos Cognitivos sem Materiais",
    application: "Jogos rápidos para atenção, memória, controle inibitório e flexibilidade sem preparação.",
    titles: ["Capa", "Jogos 1 e 2", "Jogos 3 e 4", "Jogos 5 e 6", "Jogos 7 e 8", "Jogos 9 e 10", "Jogos 11 e 12", "Jogos 13 e 14", "Jogos 15 e 16", "Jogos 17 e 18", "Jogos 19 e 20"],
  },
  {
    name: "Guia de Orientação para Pais",
    application: "Orientações e exercícios simples para continuidade do estímulo cognitivo em casa.",
    titles: ["Capa", "Atenção em Casa", "Rotina Visual", "Instruções Curtas", "Menos Distrações", "Memória no Dia a Dia", "Autonomia com Apoio", "Planejar Antes de Começar", "Ajudar sem Fazer pela Criança", "Valorize as Tentativas", "Lidando com a Frustração"],
  },
  {
    name: "Calendário de Progressão Cognitiva",
    application: "Acompanhamento semanal, registro por categoria e visualização descritiva da evolução.",
    titles: ["Capa", "Semana 1", "Semana 2", "Semana 3", "Semana 4", "Semana 5", "Semana 6", "Semana 7", "Semana 8", "Visão Geral", "Acompanhamento por Categoria", "Evolução Descritiva", "Registro Livre"],
  },
];

export const bonusResources: LibraryResource[] = bonusDefinitions.flatMap((bonus, bonusIndex) =>
  bonus.titles.map((title, pageIndex) => ({
    id: `bonus-${bonusIndex + 1}-${pageIndex + 1}`,
    title: title === "Capa" ? bonus.name : title,
    category: `Bônus ${bonusIndex + 1}`,
    categoryId: `bonus-${bonusIndex + 1}`,
    kind: "bonus" as const,
    image: `/resources/bonuses/bonus-${bonusIndex + 1}/page-${String(pageIndex + 1).padStart(2, "0")}.jpg`,
    age: "Uso profissional",
    level: "Material de apoio",
    application: bonus.application,
    tags: [bonus.name, title, "bônus", "recurso profissional"],
    bonusName: bonus.name,
  })),
);

export const allResources = [...activities, ...bonusResources];
