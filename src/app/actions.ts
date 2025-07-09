'use server';

import { ASSESSMENT_QUESTIONS } from '@/lib/constants';
import type { SocialStyleResults, StyleScores } from '@/lib/types';

// Points for each style in Section C
const STYLE_POINTS: Record<string, 'Driver' | 'Analytical' | 'Expressive' | 'Amiable'> = {
  A: 'Driver',
  B: 'Analytical',
  C: 'Expressive',
  D: 'Amiable',
};

// Threshold to determine high/low assertiveness/responsiveness
const SCORE_THRESHOLD = 3.0; 

function determineDominantStyle(
  assertiveness: number,
  responsiveness: number
): SocialStyleResults['dominantStyle'] {
  if (assertiveness > SCORE_THRESHOLD && responsiveness <= SCORE_THRESHOLD) return 'Driver';
  if (assertiveness > SCORE_THRESHOLD && responsiveness > SCORE_THRESHOLD) return 'Expressive';
  if (assertiveness <= SCORE_THRESHOLD && responsiveness > SCORE_THRESHOLD) return 'Amiable';
  if (assertiveness <= SCORE_THRESHOLD && responsiveness <= SCORE_THRESHOLD) return 'Analytical';
  return 'Indeterminado'; // Fallback
}

export async function getAssessmentResults(
  answers: Record<string, string>
): Promise<SocialStyleResults | { error: string }> {
  try {
    const scores = {
      assertiveness: [] as number[],
      responsiveness: [] as number[],
      styles: {
        Driver: 0,
        Analytical: 0,
        Expressive: 0,
        Amiable: 0,
      } as StyleScores,
    };

    ASSESSMENT_QUESTIONS.forEach(question => {
      const answer = answers[question.id];
      if (!answer) {
        throw new Error(`No answer provided for question ${question.id}`);
      }

      if (question.category === 'Assertividade') {
        scores.assertiveness.push(parseInt(answer, 10));
      } else if (question.category === 'Responsividade') {
        scores.responsiveness.push(parseInt(answer, 10));
      } else if (question.category === 'Situações Comportamentais') {
        const style = STYLE_POINTS[answer];
        if (style) {
          scores.styles[style]++;
        }
      }
    });

    const assertivenessAvg = scores.assertiveness.reduce((a, b) => a + b, 0) / scores.assertiveness.length;
    const responsivenessAvg = scores.responsiveness.reduce((a, b) => a + b, 0) / scores.responsiveness.length;

    const dominantStyle = determineDominantStyle(assertivenessAvg, responsivenessAvg);
    
    // Find the most frequently chosen style in Section C
    const situationalStyle = (Object.keys(scores.styles) as Array<keyof StyleScores>).reduce((a, b) => scores.styles[a] > scores.styles[b] ? a : b);


    return {
      dominantStyle,
      assertivenessScore: parseFloat(assertivenessAvg.toFixed(1)),
      responsivenessScore: parseFloat(responsivenessAvg.toFixed(1)),
      styleScores: scores.styles,
      situationalStyle: situationalStyle,
    };
  } catch (e) {
    console.error('Error getting assessment results:', e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error: `Failed to calculate assessment results. ${errorMessage}` };
  }
}
