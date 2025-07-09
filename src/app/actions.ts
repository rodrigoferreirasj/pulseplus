'use server';

import { ASSESSMENT_QUESTIONS } from '@/lib/constants';
import type { AggregatedResults, DimensionScore } from '@/lib/types';

const SJT_SCORES: Record<string, number> = { A: 2, B: 5, C: 4, D: 1 };

function getInterpretation(score: number): DimensionScore['interpretation'] {
  if (score >= 4.5) return 'Excelente';
  if (score >= 3.5) return 'Bom';
  if (score >= 2.5) return 'Razoável';
  return 'Atenção recomendada';
}

function getSJTInterpretation(score: number): DimensionScore['interpretation'] {
  if (score >= 23) return 'Excelente'; // Adjusted scale for total points
  if (score >= 18) return 'Bom';
  if (score >= 10) return 'Razoável';
  return 'Atenção recomendada';
}


export async function getAssessmentResults(
  answers: Record<string, string>
): Promise<AggregatedResults | { error: string }> {
  try {
    const scoresByCategory: Record<string, number[]> = {};

    ASSESSMENT_QUESTIONS.forEach(question => {
      if (!scoresByCategory[question.category]) {
        scoresByCategory[question.category] = [];
      }
      
      const answer = answers[question.id];
      if (!answer) {
        throw new Error(`No answer provided for question ${question.id}`);
      }

      let score = 0;
      if (question.type === 'scale') {
        score = parseInt(answer, 10);
      } else if (question.type === 'sjt') {
        score = SJT_SCORES[answer] || 0;
      }
      scoresByCategory[question.category].push(score);
    });

    const dimensionScores: DimensionScore[] = Object.entries(scoresByCategory).map(([category, scores]) => {
      const sum = scores.reduce((acc, s) => acc + s, 0);

      if (category === 'Situações Comportamentais') {
        // For SJT, we just sum the points
        return {
          dimension: category,
          score: sum,
          interpretation: getSJTInterpretation(sum),
        };
      } else {
        // For other categories, we calculate the average
        const average = sum / scores.length;
        return {
          dimension: category,
          score: parseFloat(average.toFixed(1)),
          interpretation: getInterpretation(average),
        };
      }
    });

    const totalScore = dimensionScores.reduce((acc, ds) => acc + ds.score, 0);

    return { dimensionScores, totalScore };
  } catch (e) {
    console.error('Error getting assessment results:', e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error: `Failed to calculate assessment results. ${errorMessage}` };
  }
}
