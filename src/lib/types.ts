export interface Question {
  id: string;
  text: string;
  category: 'Assertividade' | 'Responsividade' | 'Situações Comportamentais';
  type: 'scale' | 'sjt';
  options?: { id: string; text: string }[];
}

export type StyleScores = {
  Driver: number;
  Analytical: number;
  Expressive: number;
  Amiable: number;
};

export interface SocialStyleResults {
  dominantStyle: keyof StyleScores | 'Indeterminado';
  assertivenessScore: number;
  responsivenessScore: number;
  styleScores: StyleScores;
  situationalStyle: keyof StyleScores;
}
