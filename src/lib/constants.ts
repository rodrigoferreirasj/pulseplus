import type { Question } from '@/lib/types';

export const ASSESSMENT_QUESTIONS: Question[] = [
  // =================================================================
  // Social Style Test (Perguntas 1-30)
  // =================================================================
  // Seção A – Assertividade
  {
    id: 'ss_q1',
    text: 'Eu frequentemente tomo a iniciativa em discussões.',
    category: 'Assertividade',
    type: 'scale',
    assessment: 'SocialStyle'
  },
  {
    id: 'ss_q2',
    text: 'Sinalizo rapidamente qual é meu ponto de vista.',
    category: 'Assertividade',
    type: 'scale',
    assessment: 'SocialStyle'
  },
  {
    id: 'ss_q3',
    text: 'Gosto de fechar decisões sem prolongar debates.',
    category: 'Assertividade',
    type: 'scale',
    assessment: 'SocialStyle'
  },
  {
    id: 'ss_q4',
    text: 'Prefiro falar sobre ações e resultados, não detalhes.',
    category: 'Assertividade',
    type: 'scale',
    assessment: 'SocialStyle'
  },
  {
    id: 'ss_q5',
    text: 'Em reuniões, assumo liderança espontaneamente.',
    category: 'Assertividade',
    type: 'scale',
    assessment: 'SocialStyle'
  },
  {
    id: 'ss_q6',
    text: 'Faço afirmações diretas, sem rodeios.',
    category: 'Assertividade',
    type: 'scale',
    assessment: 'SocialStyle'
  },
  {
    id: 'ss_q7',
    text: 'Se percebo ineficiência, intervenho imediatamente.',
    category: 'Assertividade',
    type: 'scale',
    assessment: 'SocialStyle'
  },
  {
    id: 'ss_q8',
    text: 'Prefiro orientar do que perguntar.',
    category: 'Assertividade',
    type: 'scale',
    assessment: 'SocialStyle'
  },
  {
    id: 'ss_q9',
    text: 'Mantenho o ritmo alto em projetos.',
    category: 'Assertividade',
    type: 'scale',
    assessment: 'SocialStyle'
  },
  {
    id: 'ss_q10',
    text: 'Tomo decisões com rapidez, mesmo que faltem dados.',
    category: 'Assertividade',
    type: 'scale',
    assessment: 'SocialStyle'
  },
  // Seção B – Responsividade
  {
    id: 'ss_q11',
    text: 'Demonstro espontaneamente minhas emoções.',
    category: 'Responsividade',
    type: 'scale',
    assessment: 'SocialStyle'
  },
  {
    id: 'ss_q12',
    text: 'Faço questão de elogiar colegas abertamente.',
    category: 'Responsividade',
    type: 'scale',
    assessment: 'SocialStyle'
  },
  {
    id: 'ss_q13',
    text: 'Busco envolvimento pessoal em conversas.',
    category: 'Responsividade',
    type: 'scale',
    assessment: 'SocialStyle'
  },
  {
    id: 'ss_q14',
    text: 'Participo de maneira entusiasmada em reuniões.',
    category: 'Responsividade',
    type: 'scale',
    assessment: 'SocialStyle'
  },
  {
    id: 'ss_q15',
    text: 'Sorrio com naturalidade em interações.',
    category: 'Responsividade',
    type: 'scale',
    assessment: 'SocialStyle'
  },
  {
    id: 'ss_q16',
    text: 'Sou caloroso quando falo com outras pessoas.',
    category: 'Responsividade',
    type: 'scale',
    assessment: 'SocialStyle'
  },
  {
    id: 'ss_q17',
    text: 'Compartilho experiências pessoais com frequência.',
    category: 'Responsividade',
    type: 'scale',
    assessment: 'SocialStyle'
  },
  {
    id: 'ss_q18',
    text: 'Reajo com empatia ao ouvir algo pesado.',
    category: 'Responsividade',
    type: 'scale',
    assessment: 'SocialStyle'
  },
  {
    id: 'ss_q19',
    text: 'Faço questão de conferir se o outro entendeu.',
    category: 'Responsividade',
    type: 'scale',
    assessment: 'SocialStyle'
  },
  {
    id: 'ss_q20',
    text: 'Interajo com animação, mesmo em assuntos sérios.',
    category: 'Responsividade',
    type: 'scale',
    assessment: 'SocialStyle'
  },
  // Seção C – Situações Comportamentais
  {
    id: 'ss_q21',
    text: 'Em uma reunião com prazos curtos, você:',
    category: 'Situações Comportamentais (Social Style)',
    type: 'sjt',
    assessment: 'SocialStyle',
    options: [
      { id: 'A', text: '(Driver) Define metas e prazos de imediato.' },
      { id: 'B', text: '(Analytical) Pede dados antes de planejar.' },
      { id: 'C', text: '(Expressive) Motiva com energia criativa.' },
      { id: 'D', text: '(Amiable) Garante suporte ao time e união.' },
    ],
  },
  {
    id: 'ss_q22',
    text: 'Ao receber feedback crítico, você:',
    category: 'Situações Comportamentais (Social Style)',
    type: 'sjt',
    assessment: 'SocialStyle',
    options: [
      { id: 'A', text: '(Driver) Resolve rapidamente os pontos questionados.' },
      { id: 'B', text: '(Analytical) Solicita exemplos e dados para entender melhor.' },
      { id: 'C', text: '(Expressive) Agradece e transforma em aprendizado com entusiasmo.' },
      { id: 'D', text: '(Amiable) Sente-se valorizado por ser considerado e pergunta como melhorar.' },
    ],
  },
  {
    id: 'ss_q23',
    text: 'Num evento de networking, você:',
    category: 'Situações Comportamentais (Social Style)',
    type: 'sjt',
    assessment: 'SocialStyle',
    options: [
      { id: 'A', text: '(Driver) Foca em objetivos e apresenta-se firmemente.' },
      { id: 'B', text: '(Analytical) Escuta atentamente e questiona com profundidade.' },
      { id: 'C', text: '(Expressive) Compartilha histórias e interage com energia.' },
      { id: 'D', text: '(Amiable) Busca conexão pessoal, perguntando sobre o outro.' },
    ],
  },
  {
    id: 'ss_q24',
    text: 'Quando o grupo fica confuso, você:',
    category: 'Situações Comportamentais (Social Style)',
    type: 'sjt',
    assessment: 'SocialStyle',
    options: [
      { id: 'A', text: '(Driver) reorganiza e assume controle da conversa.' },
      { id: 'B', text: '(Analytical) coleta informações para esclarecer o problema.' },
      { id: 'C', text: '(Expressive) eleva ânimo e clareia com entusiasmo.' },
      { id: 'D', text: '(Amiable) pergunta sinceramente se alguém precisa de apoio.' },
    ],
  },
  {
    id: 'ss_q25',
    text: 'Se alguém sai emocionado, você:',
    category: 'Situações Comportamentais (Social Style)',
    type: 'sjt',
    assessment: 'SocialStyle',
    options: [
      { id: 'A', text: '(Driver) Reorienta a conversa para o foco.' },
      { id: 'B', text: '(Analytical) Pergunta o que motivou essa emoção.' },
      { id: 'C', text: '(Expressive) Demonstra empatia e concede espaço.' },
      { id: 'D', text: '(Amiable) Escuta com calma e oferece acolhimento.' },
    ],
  },
  {
    id: 'ss_q26',
    text: 'Ao elaborar um plano de ação, você prefere:',
    category: 'Situações Comportamentais (Social Style)',
    type: 'sjt',
    assessment: 'SocialStyle',
    options: [
      { id: 'A', text: 'Foco em metas e entregas rápidas.' }, // Driver
      { id: 'B', text: 'Detalhamento preciso de cada etapa.' }, // Analytical
      { id: 'C', text: 'Brainstorm criativo e visual inspirador.' }, // Expressive
      { id: 'D', text: 'Consentimento do grupo e apoio mútuo.' }, // Amiable
    ],
  },
  {
    id: 'ss_q27',
    text: 'Num conflito, você tende a:',
    category: 'Situações Comportamentais (Social Style)',
    type: 'sjt',
    assessment: 'SocialStyle',
    options: [
      { id: 'A', text: 'Agir direto para resolver o problema.' }, // Driver
      { id: 'B', text: 'Mapear causas antes de intervir.' }, // Analytical
      { id: 'C', text: 'Tentar suavizar o clima com bom humor.' }, // Expressive
      { id: 'D', text: 'Ouvir atentamente todas as partes.' }, // Amiable
    ],
  },
  {
    id: 'ss_q28',
    text: 'Ao explicar uma ideia, você:',
    category: 'Situações Comportamentais (Social Style)',
    type: 'sjt',
    assessment: 'SocialStyle',
    options: [
      { id: 'A', text: 'Vai direto ao ponto.' }, // Driver
      { id: 'B', text: 'Utiliza dados e lógica.' }, // Analytical
      { id: 'C', text: 'Usa histórias e analogias.' }, // Expressive
      { id: 'D', text: 'Pergunta se o outro está confortável com o ritmo.' }, // Amiable
    ],
  },
  {
    id: 'ss_q29',
    text: 'Quando a pressão aumenta, você:',
    category: 'Situações Comportamentais (Social Style)',
    type: 'sjt',
    assessment: 'SocialStyle',
    options: [
      { id: 'A', text: 'Assume o comando.' }, // Driver
      { id: 'B', text: 'Volta ao planejamento e análise.' }, // Analytical
      { id: 'C', text: 'Motiva a equipe com energia elevada.' }, // Expressive
      { id: 'D', text: 'Checa se todos estão emocionalmente bem.' }, // Amiable
    ],
  },
  {
    id: 'ss_q30',
    text: 'Se está liderando algo novo, você prefere:',
    category: 'Situações Comportamentais (Social Style)',
    type: 'sjt',
    assessment: 'SocialStyle',
    options: [
      { id: 'A', text: 'Impulsionar com ação rápida.' }, // Driver
      { id: 'B', text: 'Construir plano detalhado antes de avançar.' }, // Analytical
      { id: 'C', text: 'Inspirar os outros com visão empolgante.' }, // Expressive
      { id: 'D', text: 'Validar junto ao grupo o momento de iniciar.' }, // Amiable
    ],
  },
  // =================================================================
  // Communication Quotient Test (Perguntas 31-60)
  // =================================================================
  // Seção 1: Escuta e Interpretação
  {
    id: 'cq_q1',
    text: 'Dou atenção total quando alguém está falando comigo.',
    category: 'Escuta e Interpretação',
    type: 'scale',
    assessment: 'CQ'
  },
  {
    id: 'cq_q2',
    text: 'Evito pensar na minha resposta enquanto a outra pessoa fala.',
    category: 'Escuta e Interpretação',
    type: 'scale',
    assessment: 'CQ'
  },
  {
    id: 'cq_q3',
    text: 'Faço perguntas para confirmar que entendi corretamente.',
    category: 'Escuta e Interpretação',
    type: 'scale',
    assessment: 'CQ'
  },
  {
    id: 'cq_q4',
    text: 'Parafraseio (“Então você está dizendo que...”) quando não tenho certeza.',
    category: 'Escuta e Interpretação',
    type: 'scale',
    assessment: 'CQ'
  },
  {
    id: 'cq_q5',
    text: 'Reconheço sinais não-verbais que indicam sentimentos da outra pessoa.',
    category: 'Escuta e Interpretação',
    type: 'scale',
    assessment: 'CQ'
  },
  // Seção 2: Clareza na Comunicação
  {
    id: 'cq_q6',
    text: 'Expresso minhas ideias de forma clara e objetiva.',
    category: 'Clareza na Comunicação',
    type: 'scale',
    assessment: 'CQ'
  },
  {
    id: 'cq_q7',
    text: 'Adapto meu estilo ao público (mais técnico, mais simples etc.).',
    category: 'Clareza na Comunicação',
    type: 'scale',
    assessment: 'CQ'
  },
  {
    id: 'cq_q8',
    text: 'Revisito e ajusto e-mails para eliminar ambiguidades.',
    category: 'Clareza na Comunicação',
    type: 'scale',
    assessment: 'CQ'
  },
  {
    id: 'cq_q9',
    text: 'Evito jargões ou explico-os quando preciso usá-los.',
    category: 'Clareza na Comunicação',
    type: 'scale',
    assessment: 'CQ'
  },
  {
    id: 'cq_q10',
    text: 'Ao apresentar, resumo os principais pontos ao final.',
    category: 'Clareza na Comunicação',
    type: 'scale',
    assessment: 'CQ'
  },
  // Seção 3: Comunicação Não-Verbal e Entonação
  {
    id: 'cq_q11',
    text: 'Mantenho contato visual adequado em conversas.',
    category: 'Comunicação Não-Verbal e Entonação',
    type: 'scale',
    assessment: 'CQ'
  },
  {
    id: 'cq_q12',
    text: 'Uso gestos para reforçar minhas falas.',
    category: 'Comunicação Não-Verbal e Entonação',
    type: 'scale',
    assessment: 'CQ'
  },
  {
    id: 'cq_q13',
    text: 'Mudo o tom de voz conforme a mensagem que quero passar.',
    category: 'Comunicação Não-Verbal e Entonação',
    type: 'scale',
    assessment: 'CQ'
  },
  {
    id: 'cq_q14',
    text: 'Estou atento à minha postura e expressão facial.',
    category: 'Comunicação Não-Verbal e Entonação',
    type: 'scale',
    assessment: 'CQ'
  },
  {
    id: 'cq_q15',
    text: 'Verifico se minha linguagem corporal corresponde ao que digo.',
    category: 'Comunicação Não-Verbal e Entonação',
    type: 'scale',
    assessment: 'CQ'
  },
  // Seção 4: Empatia e Sensibilidade
  {
    id: 'cq_q16',
    text: 'Identifico quando alguém está chateado, mesmo sem falar.',
    category: 'Empatia e Sensibilidade',
    type: 'scale',
    assessment: 'CQ'
  },
  {
    id: 'cq_q17',
    text: 'Pergunto “Como está se sentindo?” ao perceber mudanças no clima.',
    category: 'Empatia e Sensibilidade',
    type: 'scale',
    assessment: 'CQ'
  },
  {
    id: 'cq_q18',
    text: 'Tento me colocar no lugar do outro antes de responder.',
    category: 'Empatia e Sensibilidade',
    type: 'scale',
    assessment: 'CQ'
  },
  {
    id: 'cq_q19',
    text: 'Demonstro interesse genuíno pelo que a outra pessoa compartilha.',
    category: 'Empatia e Sensibilidade',
    type: 'scale',
    assessment: 'CQ'
  },
  {
    id: 'cq_q20',
    text: 'Evito julgamentos ao ouvir histórias ou opiniões diferentes das minhas.',
    category: 'Empatia e Sensibilidade',
    type: 'scale',
    assessment: 'CQ'
  },
  // Seção 5: Feedback e Assertividade
  {
    id: 'cq_q21',
    text: 'Uso “eu penso/sinto” para dar feedback sem soar acusativo.',
    category: 'Feedback e Assertividade',
    type: 'scale',
    assessment: 'CQ'
  },
  {
    id: 'cq_q22',
    text: 'Aceito críticas e busco compreender o ponto de vista do outro.',
    category: 'Feedback e Assertividade',
    type: 'scale',
    assessment: 'CQ'
  },
  {
    id: 'cq_q23',
    text: 'Faço perguntas para entender melhor feedbacks recebidos.',
    category: 'Feedback e Assertividade',
    type: 'scale',
    assessment: 'CQ'
  },
  {
    id: 'cq_q24',
    text: 'Digo claramente o que preciso ou gostaria de mudar.',
    category: 'Feedback e Assertividade',
    type: 'scale',
    assessment: 'CQ'
  },
  {
    id: 'cq_q25',
    text: 'Consigo dizer “não” de forma respeitosa e firme quando necessário.',
    category: 'Feedback e Assertividade',
    type: 'scale',
    assessment: 'CQ'
  },
  // Seção 6: Situações Comportamentais (CQ)
  {
    id: 'cq_q26',
    text: 'Alguém parece confuso durante sua explanação. O que faz?',
    category: 'Situações Comportamentais (CQ)',
    type: 'sjt',
    assessment: 'CQ',
    options: [
      { id: 'A', text: 'Continuo e espero que entenda depois.' },
      { id: 'B', text: 'Pergunto se está claro antes de prosseguir.' },
      { id: 'C', text: 'Simplifico ainda mais o conteúdo.' },
      { id: 'D', text: 'Mudo de assunto para evitar constrangimento.' },
    ],
  },
  {
    id: 'cq_q27',
    text: 'Recebe um e-mail informal com críticas. Qual a melhor reação?',
    category: 'Situações Comportamentais (CQ)',
    type: 'sjt',
    assessment: 'CQ',
    options: [
      { id: 'A', text: 'Respondo diretamente apontando os erros.' },
      { id: 'B', text: 'Peço uma reunião para discutir o assunto com calma.' },
      { id: 'C', text: 'Ignoro, para não gerar conflito.' },
      { id: 'D', text: 'Respondo por escrito reforçando minha posição.' },
    ],
  },
  {
    id: 'cq_q28',
    text: 'Durante reunião, alguém interrompe constantemente sem querer. Você:',
    category: 'Situações Comportamentais (CQ)',
    type: 'sjt',
    assessment: 'CQ',
    options: [
      { id: 'A', text: 'Pede que espere a sua vez.' },
      { id: 'B', text: 'Faz uma pausa e diz “vou continuar logo depois de você”.' }, // Reordered to match CQ logic
      { id: 'C', text: 'Continua e ignora a interrupção.' },
      { id: 'D', text: 'Termina abruptamente para retomar depois.' },
    ],
  },
  {
    id: 'cq_q29',
    text: 'Você percebe que usou expressão que ofendeu alguém. O que faz?',
    category: 'Situações Comportamentais (CQ)',
    type: 'sjt',
    assessment: 'CQ',
    options: [
      { id: 'A', text: 'Tento explicar que não teve essa intenção.' },
      { id: 'B', text: 'Peço desculpas e pergunto como está se sentindo.' },
      { id: 'C', text: 'Ignoro e espero que a pessoa siga adiante.' },
      { id: 'D', text: 'Mudo de assunto e sigo em frente.' },
    ],
  },
  {
    id: 'cq_q30',
    text: 'Precisa passar notícia ruim em público. Como age?',
    category: 'Situações Comportamentais (CQ)',
    type: 'sjt',
    assessment: 'CQ',
    options: [
      { id: 'A', text: 'Fala direta e brevemente, sem rodeios.' },
      { id: 'B', text: 'Começa empático e explica os motivos antes.' },
      { id: 'C', text: 'Delega a outra pessoa para dar a notícia.' },
      { id: 'D', text: 'Adia para preparar melhor o discurso.' },
    ],
  },
];
