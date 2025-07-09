import type { Question } from '@/lib/types';

export const ASSESSMENT_QUESTIONS: Question[] = [
  // Escuta e Interpretação
  {
    id: 'q1',
    text: 'Dou atenção total quando alguém está falando comigo.',
    category: 'Escuta e Interpretação',
    type: 'scale',
  },
  {
    id: 'q2',
    text: 'Evito pensar na minha resposta enquanto a outra pessoa fala.',
    category: 'Escuta e Interpretação',
    type: 'scale',
  },
  {
    id: 'q3',
    text: 'Faço perguntas para confirmar que entendi corretamente.',
    category: 'Escuta e Interpretação',
    type: 'scale',
  },
  {
    id: 'q4',
    text: 'Parafraseio (“Então você está dizendo que...”) quando não tenho certeza.',
    category: 'Escuta e Interpretação',
    type: 'scale',
  },
  {
    id: 'q5',
    text: 'Reconheço sinais não‑verbais que indicam sentimentos da outra pessoa.',
    category: 'Escuta e Interpretação',
    type: 'scale',
  },
  // Clareza na Comunicação
  {
    id: 'q6',
    text: 'Expresso minhas ideias de forma clara e objetiva.',
    category: 'Clareza na Comunicação',
    type: 'scale',
  },
  {
    id: 'q7',
    text: 'Adapto meu estilo ao público (mais técnico, mais simples etc.).',
    category: 'Clareza na Comunicação',
    type: 'scale',
  },
  {
    id: 'q8',
    text: 'Revisito e ajusto e-mails para eliminar ambiguidades.',
    category: 'Clareza na Comunicação',
    type: 'scale',
  },
  {
    id: 'q9',
    text: 'Evito jargões ou explico-os quando preciso usá-los.',
    category: 'Clareza na Comunicação',
    type: 'scale',
  },
  {
    id: 'q10',
    text: 'Ao apresentar, resumo os principais pontos ao final.',
    category: 'Clareza na Comunicação',
    type: 'scale',
  },
  // Comunicação Não‑Verbal e Entonação
  {
    id: 'q11',
    text: 'Mantenho contato visual adequado em conversas.',
    category: 'Comunicação Não‑Verbal e Entonação',
    type: 'scale',
  },
  {
    id: 'q12',
    text: 'Uso gestos para reforçar minhas falas.',
    category: 'Comunicação Não‑Verbal e Entonação',
    type: 'scale',
  },
  {
    id: 'q13',
    text: 'Mudo o tom de voz conforme a mensagem que quero passar.',
    category: 'Comunicação Não‑Verbal e Entonação',
    type: 'scale',
  },
  {
    id: 'q14',
    text: 'Estou atento à minha postura e expressão facial.',
    category: 'Comunicação Não‑Verbal e Entonação',
    type: 'scale',
  },
  {
    id: 'q15',
    text: 'Verifico se minha linguagem corporal corresponde ao que digo.',
    category: 'Comunicação Não‑Verbal e Entonação',
    type: 'scale',
  },
  // Empatia e Sensibilidade
  {
    id: 'q16',
    text: 'Identifico quando alguém está chateado, mesmo sem falar.',
    category: 'Empatia e Sensibilidade',
    type: 'scale',
  },
  {
    id: 'q17',
    text: 'Pergunto “Como está se sentindo?” ao perceber mudanças no clima.',
    category: 'Empatia e Sensibilidade',
    type: 'scale',
  },
  {
    id: 'q18',
    text: 'Tento me colocar no lugar do outro antes de responder.',
    category: 'Empatia e Sensibilidade',
    type: 'scale',
  },
  {
    id: 'q19',
    text: 'Demonstro interesse genuíno pelo que a outra pessoa compartilha.',
    category: 'Empatia e Sensibilidade',
    type: 'scale',
  },
  {
    id: 'q20',
    text: 'Evito julgamentos ao ouvir histórias ou opiniões diferentes das minhas.',
    category: 'Empatia e Sensibilidade',
    type: 'scale',
  },
  // Feedback e Assertividade
  {
    id: 'q21',
    text: 'Uso “eu penso/sinto” para dar feedback sem soar acusativo.',
    category: 'Feedback e Assertividade',
    type: 'scale',
  },
  {
    id: 'q22',
    text: 'Aceito críticas e busco compreender o ponto de vista do outro.',
    category: 'Feedback e Assertividade',
    type: 'scale',
  },
  {
    id: 'q23',
    text: 'Faço perguntas para entender melhor feedbacks recebidos.',
    category: 'Feedback e Assertividade',
    type: 'scale',
  },
  {
    id: 'q24',
    text: 'Digo claramente o que preciso ou gostaria de mudar.',
    category: 'Feedback e Assertividade',
    type: 'scale',
  },
  {
    id: 'q25',
    text: 'Consigo dizer “não” de forma respeitosa e firme quando necessário.',
    category: 'Feedback e Assertividade',
    type: 'scale',
  },
  // Situações Comportamentais
  {
    id: 'q26',
    text: 'Alguém parece confuso durante sua explanação. O que faz?',
    category: 'Situações Comportamentais',
    type: 'sjt',
    options: [
      { id: 'A', text: 'Continuo e espero que entenda depois.' },
      { id: 'B', text: 'Pergunto se está claro antes de prosseguir.' },
      { id: 'C', text: 'Simplifico ainda mais o conteúdo.' },
      { id: 'D', text: 'Mudo de assunto para evitar constrangimento.' },
    ],
  },
  {
    id: 'q27',
    text: 'Recebe um e-mail informal com críticas. Qual a melhor reação?',
    category: 'Situações Comportamentais',
    type: 'sjt',
    options: [
      { id: 'A', text: 'Respondo diretamente apontando os erros.' },
      { id: 'B', text: 'Peço uma reunião para discutir o assunto com calma.' },
      { id: 'C', text: 'Ignoro, para não gerar conflito.' },
      { id: 'D', text: 'Respondo por escrito reforçando minha posição.' },
    ],
  },
  {
    id: 'q28',
    text: 'Durante reunião, alguém interrompe constantemente sem querer. Você:',
    category: 'Situações Comportamentais',
    type: 'sjt',
    options: [
      { id: 'A', text: 'Pede que espere a sua vez.' },
      { id: 'B', text: 'Continua e ignora a interrupção.' },
      { id: 'C', text: 'Faz uma pausa e diz “vou continuar logo depois de você”.' },
      { id: 'D', text: 'Termina abruptamente para retomar depois.' },
    ],
  },
  {
    id: 'q29',
    text: 'Você percebe que usou expressão que ofendeu alguém. O que faz?',
    category: 'Situações Comportamentais',
    type: 'sjt',
    options: [
      { id: 'A', text: 'Ignoro e espero que a pessoa siga adiante.' },
      { id: 'B', text: 'Peço desculpas e pergunto como está se sentindo.' },
      { id: 'C', text: 'Tento explicar que não teve essa intenção.' },
      { id: 'D', text: 'Mudo de assunto e sigo em frente.' },
    ],
  },
  {
    id: 'q30',
    text: 'Precisa passar notícia ruim em público. Como age?',
    category: 'Situações Comportamentais',
    type: 'sjt',
    options: [
      { id: 'A', text: 'Fala direta e brevemente, sem rodeios.' },
      { id: 'B', text: 'Começa empático e explica os motivos antes.' },
      { id: 'C', text: 'Delega a outra pessoa para dar a notícia.' },
      { id: 'D', text: 'Adia para preparar melhor o discurso.' },
    ],
  },
];
