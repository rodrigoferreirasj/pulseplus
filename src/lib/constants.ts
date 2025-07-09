import type { Question } from '@/lib/types';

export const ASSESSMENT_QUESTIONS: Question[] = [
  // Seção A – Assertividade
  {
    id: 'q1',
    text: 'Eu frequentemente tomo a iniciativa em discussões.',
    category: 'Assertividade',
    type: 'scale',
  },
  {
    id: 'q2',
    text: 'Sinalizo rapidamente qual é meu ponto de vista.',
    category: 'Assertividade',
    type: 'scale',
  },
  {
    id: 'q3',
    text: 'Gosto de fechar decisões sem prolongar debates.',
    category: 'Assertividade',
    type: 'scale',
  },
  {
    id: 'q4',
    text: 'Prefiro falar sobre ações e resultados, não detalhes.',
    category: 'Assertividade',
    type: 'scale',
  },
  {
    id: 'q5',
    text: 'Em reuniões, assumo liderança espontaneamente.',
    category: 'Assertividade',
    type: 'scale',
  },
  {
    id: 'q6',
    text: 'Faço afirmações diretas, sem rodeios.',
    category: 'Assertividade',
    type: 'scale',
  },
  {
    id: 'q7',
    text: 'Se percebo ineficiência, intervenho imediatamente.',
    category: 'Assertividade',
    type: 'scale',
  },
  {
    id: 'q8',
    text: 'Prefiro orientar do que perguntar.',
    category: 'Assertividade',
    type: 'scale',
  },
  {
    id: 'q9',
    text: 'Mantenho o ritmo alto em projetos.',
    category: 'Assertividade',
    type: 'scale',
  },
  {
    id: 'q10',
    text: 'Tomo decisões com rapidez, mesmo que faltem dados.',
    category: 'Assertividade',
    type: 'scale',
  },
  // Seção B – Responsividade
  {
    id: 'q11',
    text: 'Demonstro espontaneamente minhas emoções.',
    category: 'Responsividade',
    type: 'scale',
  },
  {
    id: 'q12',
    text: 'Faço questão de elogiar colegas abertamente.',
    category: 'Responsividade',
    type: 'scale',
  },
  {
    id: 'q13',
    text: 'Busco envolvimento pessoal em conversas.',
    category: 'Responsividade',
    type: 'scale',
  },
  {
    id: 'q14',
    text: 'Participo de maneira entusiasmada em reuniões.',
    category: 'Responsividade',
    type: 'scale',
  },
  {
    id: 'q15',
    text: 'Sorrio com naturalidade em interações.',
    category: 'Responsividade',
    type: 'scale',
  },
  {
    id: 'q16',
    text: 'Sou caloroso quando falo com outras pessoas.',
    category: 'Responsividade',
    type: 'scale',
  },
  {
    id: 'q17',
    text: 'Compartilho experiências pessoais com frequência.',
    category: 'Responsividade',
    type: 'scale',
  },
  {
    id: 'q18',
    text: 'Reajo com empatia ao ouvir algo pesado.',
    category: 'Responsividade',
    type: 'scale',
  },
  {
    id: 'q19',
    text: 'Faço questão de conferir se o outro entendeu.',
    category: 'Responsividade',
    type: 'scale',
  },
  {
    id: 'q20',
    text: 'Interajo com animação, mesmo em assuntos sérios.',
    category: 'Responsividade',
    type: 'scale',
  },
  // Seção C – Situações Comportamentais
  {
    id: 'q21',
    text: 'Em uma reunião com prazos curtos, você:',
    category: 'Situações Comportamentais',
    type: 'sjt',
    options: [
      { id: 'A', text: '(Driver) Define metas e prazos de imediato.' },
      { id: 'B', text: '(Analytical) Pede dados antes de planejar.' },
      { id: 'C', text: '(Expressive) Motiva com energia criativa.' },
      { id: 'D', text: '(Amiable) Garante suporte ao time e união.' },
    ],
  },
  {
    id: 'q22',
    text: 'Ao receber feedback crítico, você:',
    category: 'Situações Comportamentais',
    type: 'sjt',
    options: [
      { id: 'A', text: '(Driver) Resolve rapidamente os pontos questionados.' },
      { id: 'B', text: '(Analytical) Solicita exemplos e dados para entender melhor.' },
      { id: 'C', text: '(Expressive) Agradece e transforma em aprendizado com entusiasmo.' },
      { id: 'D', text: '(Amiable) Sente-se valorizado por ser considerado e pergunta como melhorar.' },
    ],
  },
  {
    id: 'q23',
    text: 'Num evento de networking, você:',
    category: 'Situações Comportamentais',
    type: 'sjt',
    options: [
      { id: 'A', text: '(Driver) Foca em objetivos e apresenta-se firmemente.' },
      { id: 'B', text: '(Analytical) Escuta atentamente e questiona com profundidade.' },
      { id: 'C', text: '(Expressive) Compartilha histórias e interage com energia.' },
      { id: 'D', text: '(Amiable) Busca conexão pessoal, perguntando sobre o outro.' },
    ],
  },
  {
    id: 'q24',
    text: 'Quando o grupo fica confuso, você:',
    category: 'Situações Comportamentais',
    type: 'sjt',
    options: [
      { id: 'A', text: '(Driver) reorganiza e assume controle da conversa.' },
      { id: 'B', text: '(Analytical) coleta informações para esclarecer o problema.' },
      { id: 'C', text: '(Expressive) eleva ânimo e clareia com entusiasmo.' },
      { id: 'D', text: '(Amiable) pergunta sinceramente se alguém precisa de apoio.' },
    ],
  },
  {
    id: 'q25',
    text: 'Se alguém sai emocionado, você:',
    category: 'Situações Comportamentais',
    type: 'sjt',
    options: [
      { id: 'A', text: '(Driver) Reorienta a conversa para o foco.' },
      { id: 'B', text: '(Analytical) Pergunta o que motivou essa emoção.' },
      { id: 'C', text: '(Expressive) Demonstra empatia e concede espaço.' },
      { id: 'D', text: '(Amiable) Escuta com calma e oferece acolhimento.' },
    ],
  },
  {
    id: 'q26',
    text: 'Ao elaborar um plano de ação, você prefere:',
    category: 'Situações Comportamentais',
    type: 'sjt',
    options: [
      { id: 'A', text: 'Foco em metas e entregas rápidas.' }, // Driver
      { id: 'B', text: 'Detalhamento preciso de cada etapa.' }, // Analytical
      { id: 'C', text: 'Brainstorm criativo e visual inspirador.' }, // Expressive
      { id: 'D', text: 'Consentimento do grupo e apoio mútuo.' }, // Amiable
    ],
  },
  {
    id: 'q27',
    text: 'Num conflito, você tende a:',
    category: 'Situações Comportamentais',
    type: 'sjt',
    options: [
      { id: 'A', text: 'Agir direto para resolver o problema.' }, // Driver
      { id: 'B', text: 'Mapear causas antes de intervir.' }, // Analytical
      { id: 'C', text: 'Tentar suavizar o clima com bom humor.' }, // Expressive
      { id: 'D', text: 'Ouvir atentamente todas as partes.' }, // Amiable
    ],
  },
  {
    id: 'q28',
    text: 'Ao explicar uma ideia, você:',
    category: 'Situações Comportamentais',
    type: 'sjt',
    options: [
      { id: 'A', text: 'Vai direto ao ponto.' }, // Driver
      { id: 'B', text: 'Utiliza dados e lógica.' }, // Analytical
      { id: 'C', text: 'Usa histórias e analogias.' }, // Expressive
      { id: 'D', text: 'Pergunta se o outro está confortável com o ritmo.' }, // Amiable
    ],
  },
  {
    id: 'q29',
    text: 'Quando a pressão aumenta, você:',
    category: 'Situações Comportamentais',
    type: 'sjt',
    options: [
      { id: 'A', text: 'Assume o comando.' }, // Driver
      { id: 'B', text: 'Volta ao planejamento e análise.' }, // Analytical
      { id: 'C', text: 'Motiva a equipe com energia elevada.' }, // Expressive
      { id: 'D', text: 'Checa se todos estão emocionalmente bem.' }, // Amiable
    ],
  },
  {
    id: 'q30',
    text: 'Se está liderando algo novo, você prefere:',
    category: 'Situações Comportamentais',
    type: 'sjt',
    options: [
      { id: 'A', text: 'Impulsionar com ação rápida.' }, // Driver
      { id: 'B', text: 'Construir plano detalhado antes de avançar.' }, // Analytical
      { id: 'C', text: 'Inspirar os outros com visão empolgante.' }, // Expressive
      { id: 'D', text: 'Validar junto ao grupo o momento de iniciar.' }, // Amiable
    ],
  },
];
