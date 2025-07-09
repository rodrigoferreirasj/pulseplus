
export type SocialStyle = 'Driver' | 'Analytical' | 'Expressive' | 'Amiable';

export interface Question {
  id: string;
  text: string;
  category: string;
  type: 'scale' | 'sjt';
  assessment: 'SocialStyle' | 'CQ';
  options?: { id: string; text: string }[];
  example?: string;
}

// ================== User Info Type ==================

export interface UserInfo {
  firstName: string;
  lastName: string;
  company: string;
  role: string;
  email: string;
  whatsapp: string;
}

// ================== Social Style Types ==================

export type StyleScores = Record<SocialStyle, number>;

export interface SocialStyleResultData {
  dominantStyle: SocialStyle | 'Indeterminado';
  assertivenessScore: number;
  responsivenessScore: number;
  styleScores: StyleScores;
  situationalStyle: keyof StyleScores;
}

// ================== Communication Quotient Types ==================

export type CQDimension = 
  | 'Escuta e Interpretação'
  | 'Clareza na Comunicação'
  | 'Comunicação Não-Verbal e Entonação'
  | 'Empatia e Sensibilidade'
  | 'Feedback e Assertividade'
  | 'Situações Comportamentais (CQ)';

export type CQScore = {
  score: number;
  rating: 'Excelente' | 'Bom' | 'Razoável' | 'Atenção recomendada';
};

export type CQScores = Record<CQDimension, CQScore>;

export interface CQResultData {
  scores: CQScores;
  totalScore: number;
}


// ================== Combined Results Type ==================

export interface CombinedResults {
  socialStyle: SocialStyleResultData;
  cq: CQResultData;
}
