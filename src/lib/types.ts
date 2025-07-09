export interface Question {
  id: string;
  text: string;
  category: string;
  type: 'scale' | 'sjt';
  options?: { id: string; text: string }[];
}

export interface DimensionScore {
  dimension: string;
  score: number;
  interpretation: 'Excelente' | 'Bom' | 'Razoável' | 'Atenção recomendada';
}

export interface AggregatedResults {
  dimensionScores: DimensionScore[];
  totalScore: number;
}
