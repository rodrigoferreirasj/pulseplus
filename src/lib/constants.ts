import type { Question } from '@/lib/types';

export const ALL_QUESTIONS: Question[] = [
  // =================================================================
  // Social Style Test (Perguntas 1-30)
  // =================================================================
  // Seção A – Assertividade
  {
    id: 'ss_q1',
    text: 'Eu frequentemente tomo a iniciativa em discussões.',
    category: 'Assertividade',
    type: 'scale',
    assessment: 'SocialStyle',
    example: 'Um líder de vendas que abre uma reunião de equipe com: "Vamos definir nossas três principais metas para este trimestre agora mesmo."'
  },
  {
    id: 'ss_q2',
    text: 'Sinalizo rapidamente qual é meu ponto de vista.',
    category: 'Assertividade',
    type: 'scale',
    assessment: 'SocialStyle',
    example: 'Em um debate, alguém diz: "Minha posição sobre isso é clara: precisamos investir em tecnologia, e não em pessoal."'
  },
  {
    id: 'ss_q3',
    text: 'Gosto de fechar decisões sem prolongar debates.',
    category: 'Assertividade',
    type: 'scale',
    assessment: 'SocialStyle',
    example: 'Uma gerente de projetos que, após 10 minutos de discussão, afirma: "Ok, a decisão está tomada. Vamos seguir com o plano A."'
  },
  {
    id: 'ss_q4',
    text: 'Prefiro falar sobre ações e resultados, não detalhes.',
    category: 'Assertividade',
    type: 'scale',
    assessment: 'SocialStyle',
    example: 'Um CEO que pergunta à sua equipe: "Não preciso dos detalhes técnicos, apenas me diga: isso vai aumentar nossas vendas em 10%?"'
  },
  {
    id: 'ss_q5',
    text: 'Em reuniões, assumo liderança espontaneamente.',
    category: 'Assertividade',
    type: 'scale',
    assessment: 'SocialStyle',
    example: 'Quando uma reunião começa sem um moderador, um dos participantes naturalmente começa a guiar a pauta e o tempo.'
  },
  {
    id: 'ss_q6',
    text: 'Faço afirmações diretas, sem rodeios.',
    category: 'Assertividade',
    type: 'scale',
    assessment: 'SocialStyle',
    example: 'Um colega que diz "Essa proposta não é viável financeiramente" em vez de "Talvez devêssemos explorar outras opções orçamentárias."'
  },
  {
    id: 'ss_q7',
    text: 'Se percebo ineficiência, intervenho imediatamente.',
    category: 'Assertividade',
    type: 'scale',
    assessment: 'SocialStyle',
    example: 'Um programador que para o colega e diz: "Espere, há uma maneira muito mais rápida de escrever esse código. Deixe-me mostrar."'
  },
  {
    id: 'ss_q8',
    text: 'Prefiro orientar do que perguntar.',
    category: 'Assertividade',
    type: 'scale',
    assessment: 'SocialStyle',
    example: 'Um supervisor que diz "Faça desta forma" em vez de "Qual você acha que seria a melhor abordagem para isso?"'
  },
  {
    id: 'ss_q9',
    text: 'Mantenho o ritmo alto em projetos.',
    category: 'Assertividade',
    type: 'scale',
    assessment: 'SocialStyle',
    example: 'Um líder que constantemente verifica o progresso da equipe com frases como: "Qual o próximo passo? Não podemos parar."'
  },
  {
    id: 'ss_q10',
    text: 'Tomo decisões com rapidez, mesmo que faltem dados.',
    category: 'Assertividade',
    type: 'scale',
    assessment: 'SocialStyle',
    example: 'Um empreendedor que decide lançar um produto com base na intuição, dizendo: "O mercado está pedindo isso, vamos lançar agora e ajustar depois."'
  },
  // Seção B – Responsividade
  {
    id: 'ss_q11',
    text: 'Demonstro espontaneamente minhas emoções.',
    category: 'Responsividade',
    type: 'scale',
    assessment: 'SocialStyle',
    example: 'Um colega de trabalho que ri abertamente de uma piada ou parece visivelmente animado com uma boa notícia na reunião.'
  },
  {
    id: 'ss_q12',
    text: 'Faço questão de elogiar colegas abertamente.',
    category: 'Responsividade',
    type: 'scale',
    assessment: 'SocialStyle',
    example: 'Uma líder que, em uma reunião de equipe, diz: "Quero parabenizar a Maria publicamente pelo excelente trabalho neste relatório."'
  },
  {
    id: 'ss_q13',
    text: 'Busco envolvimento pessoal em conversas.',
    category: 'Responsividade',
    type: 'scale',
    assessment: 'SocialStyle',
    example: 'Ao invés de falar apenas de trabalho, um gerente pergunta: "E como foram suas férias? Espero que tenha se divertido."'
  },
  {
    id: 'ss_q14',
    text: 'Participo de maneira entusiasmada em reuniões.',
    category: 'Responsividade',
    type: 'scale',
    assessment: 'SocialStyle',
    example: 'Alguém que gesticula, sorri e usa um tom de voz energético ao apresentar uma nova ideia para a equipe.'
  },
  {
    id: 'ss_q15',
    text: 'Sorrio com naturalidade em interações.',
    category: 'Responsividade',
    type: 'scale',
    assessment: 'SocialStyle',
    example: 'Um vendedor que cumprimenta um cliente com um sorriso caloroso antes mesmo de começar a falar sobre o produto.'
  },
  {
    id: 'ss_q16',
    text: 'Sou caloroso quando falo com outras pessoas.',
    category: 'Responsividade',
    type: 'scale',
    assessment: 'SocialStyle',
    example: 'Um colega que usa um tom de voz amigável e acolhedor, fazendo os outros se sentirem à vontade para conversar.'
  },
  {
    id: 'ss_q17',
    text: 'Compartilho experiências pessoais com frequência.',
    category: 'Responsividade',
    type: 'scale',
    assessment: 'SocialStyle',
    example: 'Um palestrante que usa uma história pessoal para ilustrar um ponto, dizendo: "Isso me lembra de uma vez em que..."'
  },
  {
    id: 'ss_q18',
    text: 'Reajo com empatia ao ouvir algo pesado.',
    category: 'Responsividade',
    type: 'scale',
    assessment: 'SocialStyle',
    example: 'Ao ouvir sobre um problema pessoal de um colega, uma pessoa que responde: "Nossa, sinto muito que você esteja passando por isso."'
  },
  {
    id: 'ss_q19',
    text: 'Faço questão de conferir se o outro entendeu.',
    category: 'Responsividade',
    type: 'scale',
    assessment: 'SocialStyle',
    example: 'Após explicar uma tarefa complexa, um líder pergunta: "Ficou claro para você? Quer que eu repita alguma parte?"'
  },
  {
    id: 'ss_q20',
    text: 'Interajo com animação, mesmo em assuntos sérios.',
    category: 'Responsividade',
    type: 'scale',
    assessment: 'SocialStyle',
    example: 'Mesmo discutindo um desafio, um líder mantém um tom positivo, dizendo: "É um grande desafio, mas estou animado para ver como vamos superá-lo juntos!"'
  },
  // Seção C – Situações Comportamentais
  {
    id: 'ss_q21',
    text: 'Em uma reunião com prazos curtos, você:',
    category: 'Situações Comportamentais (Social Style)',
    type: 'sjt',
    assessment: 'SocialStyle',
    options: [
      { id: 'Driver', text: 'Define metas e prazos de imediato.' },
      { id: 'Analytical', text: 'Pede dados antes de planejar.' },
      { id: 'Expressive', text: 'Motiva com energia criativa.' },
      { id: 'Amiable', text: 'Garante suporte ao time e união.' },
    ],
  },
  {
    id: 'ss_q22',
    text: 'Ao receber feedback crítico, você:',
    category: 'Situações Comportamentais (Social Style)',
    type: 'sjt',
    assessment: 'SocialStyle',
    options: [
      { id: 'Driver', text: 'Resolve rapidamente os pontos questionados.' },
      { id: 'Analytical', text: 'Solicita exemplos e dados para entender melhor.' },
      { id: 'Expressive', text: 'Agradece e transforma em aprendizado com entusiasmo.' },
      { id: 'Amiable', text: 'Sente-se valorizado por ser considerado e pergunta como melhorar.' },
    ],
  },
  {
    id: 'ss_q23',
    text: 'Num evento de networking, você:',
    category: 'Situações Comportamentais (Social Style)',
    type: 'sjt',
    assessment: 'SocialStyle',
    options: [
      { id: 'Driver', text: 'Foca em objetivos e apresenta-se firmemente.' },
      { id: 'Analytical', text: 'Escuta atentamente e questiona com profundidade.' },
      { id: 'Expressive', text: 'Compartilha histórias e interage com energia.' },
      { id: 'Amiable', text: 'Busca conexão pessoal, perguntando sobre o outro.' },
    ],
  },
  {
    id: 'ss_q24',
    text: 'Quando o grupo fica confuso, você:',
    category: 'Situações Comportamentais (Social Style)',
    type: 'sjt',
    assessment: 'SocialStyle',
    options: [
      { id: 'Driver', text: 'reorganiza e assume controle da conversa.' },
      { id: 'Analytical', text: 'coleta informações para esclarecer o problema.' },
      { id: 'Expressive', text: 'eleva ânimo e clareia com entusiasmo.' },
      { id: 'Amiable', text: 'pergunta sinceramente se alguém precisa de apoio.' },
    ],
  },
  {
    id: 'ss_q25',
    text: 'Se alguém sai emocionado, você:',
    category: 'Situações Comportamentais (Social Style)',
    type: 'sjt',
    assessment: 'SocialStyle',
    options: [
      { id: 'Driver', text: 'Reorienta a conversa para o foco.' },
      { id: 'Analytical', text: 'Pergunta o que motivou essa emoção.' },
      { id: 'Expressive', text: 'Demonstra empatia e concede espaço.' },
      { id: 'Amiable', text: 'Escuta com calma e oferece acolhimento.' },
    ],
  },
  {
    id: 'ss_q26',
    text: 'Ao elaborar um plano de ação, você prefere:',
    category: 'Situações Comportamentais (Social Style)',
    type: 'sjt',
    assessment: 'SocialStyle',
    options: [
      { id: 'Driver', text: 'Foco em metas e entregas rápidas.' },
      { id: 'Analytical', text: 'Detalhamento preciso de cada etapa.' },
      { id: 'Expressive', text: 'Brainstorm criativo e visual inspirador.' },
      { id: 'Amiable', text: 'Consentimento do grupo e apoio mútuo.' },
    ],
  },
  {
    id: 'ss_q27',
    text: 'Num conflito, você tende a:',
    category: 'Situações Comportamentais (Social Style)',
    type: 'sjt',
    assessment: 'SocialStyle',
    options: [
      { id: 'Driver', text: 'Agir direto para resolver o problema.' },
      { id: 'Analytical', text: 'Mapear causas antes de intervir.' },
      { id: 'Expressive', text: 'Tentar suavizar o clima com bom humor.' },
      { id: 'Amiable', text: 'Ouvir atentamente todas as partes.' },
    ],
  },
  {
    id: 'ss_q28',
    text: 'Ao explicar uma ideia, você:',
    category: 'Situações Comportamentais (Social Style)',
    type: 'sjt',
    assessment: 'SocialStyle',
    options: [
      { id: 'Driver', text: 'Vai direto ao ponto.' },
      { id: 'Analytical', text: 'Utiliza dados e lógica.' },
      { id: 'Expressive', text: 'Usa histórias e analogias.' },
      { id: 'Amiable', text: 'Pergunta se o outro está confortável com o ritmo.' },
    ],
  },
  {
    id: 'ss_q29',
    text: 'Quando a pressão aumenta, você:',
    category: 'Situações Comportamentais (Social Style)',
    type: 'sjt',
    assessment: 'SocialStyle',
    options: [
      { id: 'Driver', text: 'Assume o comando.' },
      { id: 'Analytical', text: 'Volta ao planejamento e análise.' },
      { id: 'Expressive', text: 'Motiva a equipe com energia elevada.' },
      { id: 'Amiable', text: 'Checa se todos estão emocionalmente bem.' },
    ],
  },
  {
    id: 'ss_q30',
    text: 'Se está liderando algo novo, você prefere:',
    category: 'Situações Comportamentais (Social Style)',
    type: 'sjt',
    assessment: 'SocialStyle',
    options: [
      { id: 'Driver', text: 'Impulsionar com ação rápida.' },
      { id: 'Analytical', text: 'Construir plano detalhado antes de avançar.' },
      { id: 'Expressive', text: 'Inspirar os outros com visão empolgante.' },
      { id: 'Amiable', text: 'Validar junto ao grupo o momento de iniciar.' },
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
    assessment: 'CQ',
    example: 'Um terapeuta que ouve seu paciente sem interrupções, mantendo contato visual e acenando com a cabeça.'
  },
  {
    id: 'cq_q2',
    text: 'Evito pensar na minha resposta enquanto a outra pessoa fala.',
    category: 'Escuta e Interpretação',
    type: 'scale',
    assessment: 'CQ',
    example: 'Em vez de preparar sua contra-argumentação, um debatedor se concentra totalmente nos pontos que seu oponente está apresentando.'
  },
  {
    id: 'cq_q3',
    text: 'Faço perguntas para confirmar que entendi corretamente.',
    category: 'Escuta e Interpretação',
    type: 'scale',
    assessment: 'CQ',
    example: 'Após receber instruções, um funcionário pergunta: "Só para confirmar, você quer que eu priorize o relatório A antes de iniciar o B?"'
  },
  {
    id: 'cq_q4',
    text: 'Parafraseio (“Então você está dizendo que...”) quando não tenho certeza.',
    category: 'Escuta e Interpretação',
    type: 'scale',
    assessment: 'CQ',
    example: 'Um mediador de conflitos diz: "Então, se eu entendi bem, o que mais te frustrou foi a falta de comunicação sobre o prazo."'
  },
  {
    id: 'cq_q5',
    text: 'Reconheço sinais não-verbais que indicam sentimentos da outra pessoa.',
    category: 'Escuta e Interpretação',
    type: 'scale',
    assessment: 'CQ',
    example: 'Um gerente percebe que um membro da equipe está de braços cruzados e evitando contato visual, e pergunta em particular se algo está errado.'
  },
  // Seção 2: Clareza na Comunicação
  {
    id: 'cq_q6',
    text: 'Expresso minhas ideias de forma clara e objetiva.',
    category: 'Clareza na Comunicação',
    type: 'scale',
    assessment: 'CQ',
    example: 'Steve Jobs ao apresentar o iPod: "Mil músicas no seu bolso." Uma frase curta, clara e poderosa.'
  },
  {
    id: 'cq_q7',
    text: 'Adapto meu estilo ao público (mais técnico, mais simples etc.).',
    category: 'Clareza na Comunicação',
    type: 'scale',
    assessment: 'CQ',
    example: 'Um cientista que explica a mesma pesquisa de forma diferente para uma plateia de colegas e para uma turma de crianças.'
  },
  {
    id: 'cq_q8',
    text: 'Revisito e ajusto e-mails para eliminar ambiguidades.',
    category: 'Clareza na Comunicação',
    type: 'scale',
    assessment: 'CQ',
    example: 'Antes de enviar um e-mail importante, um gerente relê a mensagem pensando: "Existe alguma maneira de isso ser mal interpretado?"'
  },
  {
    id: 'cq_q9',
    text: 'Evito jargões ou explico-os quando preciso usá-los.',
    category: 'Clareza na Comunicação',
    type: 'scale',
    assessment: 'CQ',
    example: 'Um médico que diz ao paciente: "Você teve um infarto, que é quando o fluxo de sangue para o coração é bloqueado", em vez de apenas "Você teve um IAM."'
  },
  {
    id: 'cq_q10',
    text: 'Ao apresentar, resumo os principais pontos ao final.',
    category: 'Clareza na Comunicação',
    type: 'scale',
    assessment: 'CQ',
    example: 'No final de uma apresentação de vendas, o vendedor diz: "Então, para resumir, nosso produto oferece maior durabilidade, suporte 24/7 e um custo 15% menor."'
  },
  // Seção 3: Comunicação Não-Verbal e Entonação
  {
    id: 'cq_q11',
    text: 'Mantenho contato visual adequado em conversas.',
    category: 'Comunicação Não-Verbal e Entonação',
    type: 'scale',
    assessment: 'CQ',
    example: 'Oprah Winfrey, conhecida por seu contato visual firme e empático, que faz seus entrevistados se sentirem vistos e ouvidos.'
  },
  {
    id: 'cq_q12',
    text: 'Uso gestos para reforçar minhas falas.',
    category: 'Comunicação Não-Verbal e Entonação',
    type: 'scale',
    assessment: 'CQ',
    example: 'Tony Robbins, que usa gestos amplos e energéticos no palco para transmitir paixão e convicção em suas palestras.'
  },
  {
    id: 'cq_q13',
    text: 'Mudo o tom de voz conforme a mensagem que quero passar.',
    category: 'Comunicação Não-Verbal e Entonação',
    type: 'scale',
    assessment: 'CQ',
    example: 'Martin Luther King Jr. variando o tom de seu discurso "Eu Tenho um Sonho", de sussurros ponderados a clamores poderosos para inspirar a multidão.'
  },
  {
    id: 'cq_q14',
    text: 'Estou atento à minha postura e expressão facial.',
    category: 'Comunicação Não-Verbal e Entonação',
    type: 'scale',
    assessment: 'CQ',
    example: 'Um negociador que mantém uma postura aberta e uma expressão neutra para não revelar sua posição ou parecer na defensiva.'
  },
  {
    id: 'cq_q15',
    text: 'Verifico se minha linguagem corporal corresponde ao que digo.',
    category: 'Comunicação Não-Verbal e Entonação',
    type: 'scale',
    assessment: 'CQ',
    example: 'Ao dizer "Estou aberto a novas ideias", um líder se inclina para a frente e descruza os braços para mostrar receptividade.'
  },
  // Seção 4: Empatia e Sensibilidade
  {
    id: 'cq_q16',
    text: 'Identifico quando alguém está chateado, mesmo sem falar.',
    category: 'Empatia e Sensibilidade',
    type: 'scale',
    assessment: 'CQ',
    example: 'Uma professora que percebe um aluno quieto e isolado no canto da sala e se aproxima para perguntar se ele está bem.'
  },
  {
    id: 'cq_q17',
    text: 'Pergunto “Como está se sentindo?” ao perceber mudanças no clima.',
    category: 'Empatia e Sensibilidade',
    type: 'scale',
    assessment: 'CQ',
    example: 'Após uma reunião tensa, um líder se aproxima de um membro da equipe e pergunta: "Percebi que você ficou quieto. Como você está se sentindo sobre a decisão?"'
  },
  {
    id: 'cq_q18',
    text: 'Tento me colocar no lugar do outro antes de responder.',
    category: 'Empatia e Sensibilidade',
    type: 'scale',
    assessment: 'CQ',
    example: 'Antes de criticar o atraso de um funcionário, um gerente pensa: "Ele pode estar passando por problemas pessoais que eu não conheço."'
  },
  {
    id: 'cq_q19',
    text: 'Demonstro interesse genuíno pelo que a outra pessoa compartilha.',
    category: 'Empatia e Sensibilidade',
    type: 'scale',
    assessment: 'CQ',
    example: 'Um colega que ouve a história de viagem do outro e faz perguntas como "Qual foi a sua parte favorita?" em vez de apenas esperar sua vez de falar.'
  },
  {
    id: 'cq_q20',
    text: 'Evito julgamentos ao ouvir histórias ou opiniões diferentes das minhas.',
    category: 'Empatia e Sensibilidade',
    type: 'scale',
    assessment: 'CQ',
    example: 'Mesmo discordando politicamente, uma pessoa ouve a perspectiva do amigo com a intenção de entender seu ponto de vista, não de refutá-lo.'
  },
  // Seção 5: Feedback e Assertividade
  {
    id: 'cq_q21',
    text: 'Uso “eu penso/sinto” para dar feedback sem soar acusativo.',
    category: 'Feedback e Assertividade',
    type: 'scale',
    assessment: 'CQ',
    example: 'Em vez de "Você está sempre atrasado", um gerente diz: "Eu me sinto preocupado quando as tarefas não começam no horário, pois afeta o resto da equipe."'
  },
  {
    id: 'cq_q22',
    text: 'Aceito críticas e busco compreender o ponto de vista do outro.',
    category: 'Feedback e Assertividade',
    type: 'scale',
    assessment: 'CQ',
    example: 'Após receber um feedback, um designer diz: "Obrigado por apontar isso. Você pode me dar um exemplo específico para que eu entenda melhor?"'
  },
  {
    id: 'cq_q23',
    text: 'Faço perguntas para entender melhor feedbacks recebidos.',
    category: 'Feedback e Assertividade',
    type: 'scale',
    assessment: 'CQ',
    example: 'Ao ouvir "Seu relatório precisa ser mais claro", um analista pergunta: "Qual seção específica ficou confusa para você?"'
  },
  {
    id: 'cq_q24',
    text: 'Digo claramente o que preciso ou gostaria de mudar.',
    category: 'Feedback e Assertividade',
    type: 'scale',
    assessment: 'CQ',
    example: 'Um membro da equipe diz ao seu líder: "Para que eu possa cumprir o prazo, preciso que as informações cheguem até terça-feira."'
  },
  {
    id: 'cq_q25',
    text: 'Consigo dizer “não” de forma respeitosa e firme quando necessário.',
    category: 'Feedback e Assertividade',
    type: 'scale',
    assessment: 'CQ',
    example: 'Um funcionário sobrecarregado responde a um novo pedido: "Eu adoraria ajudar, mas no momento estou focado em terminar o projeto X para não atrasar a entrega."'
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
      { id: 'B', text: 'Faz uma pausa e diz “vou continuar logo depois de você”.' }, 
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
