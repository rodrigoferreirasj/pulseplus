import type {
  AnalyzeCommunicationStyleOutput,
  EvaluateCommunicationQualityOutput,
} from '@/ai/flows/evaluate-communication-quality';

export interface Question {
  id: string;
  text: string;
}

export type IndividualResult = {
  questionId: string;
  questionText: string;
  answer: string;
  styleAnalysis: AnalyzeCommunicationStyleOutput;
  qualityAnalysis: EvaluateCommunicationQualityOutput;
};

export type AggregatedResults = {
  styleCounts: Record<string, number>;
  averageScores: {
    clarity: number;
    conciseness: number;
    coherence: number;
    correctness: number;
    overall: number;
  };
  individualResults: IndividualResult[];
  dominantStyle: string;
};
