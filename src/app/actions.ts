
'use server';

import { ALL_QUESTIONS } from '@/lib/constants';
import type { SocialStyleResultData, CQResultData, CombinedResults, StyleScores, CQDimension, CQScores, CQScore } from '@/lib/types';

// =================================================================
// Social Style Calculation Logic
// =================================================================
const STYLE_POINTS: Record<string, 'Driver' | 'Analytical' | 'Expressive' | 'Amiable'> = {
  A: 'Driver',
  B: 'Analytical',
  C: 'Expressive',
  D: 'Amiable',
};

const SCORE_THRESHOLD = 3.0;

function determineDominantStyle(
  assertiveness: number,
  responsiveness: number
): SocialStyleResultData['dominantStyle'] {
  if (assertiveness > SCORE_THRESHOLD && responsiveness <= SCORE_THRESHOLD) return 'Driver';
  if (assertiveness > SCORE_THRESHOLD && responsiveness > SCORE_THRESHOLD) return 'Expressive';
  if (assertiveness <= SCORE_THRESHOLD && responsiveness > SCORE_THRESHOLD) return 'Amiable';
  if (assertiveness <= SCORE_THRESHOLD && responsiveness <= SCORE_THRESHOLD) return 'Analytical';
  return 'Indeterminado'; // Fallback
}

// =================================================================
// Communication Quotient (CQ) Calculation Logic
// =================================================================
const CQ_SITUATIONAL_POINTS: Record<string, number> = {
  A: 2, B: 5, C: 4, D: 1,
};
const CQ_SITUATIONAL_POINTS_Q28: Record<string, number> = {
  A: 2, B: 5, C: 1, D: 4
};
const CQ_SITUATIONAL_POINTS_Q29: Record<string, number> = {
  A: 4, B: 5, C: 1, D: 2
};


function getCQRating(score: number): CQScore['rating'] {
  if (score >= 4.5) return 'Excelente';
  if (score >= 3.5) return 'Bom';
  if (score >= 2.5) return 'Razoável';
  return 'Atenção recomendada';
}

function getCQSituationalRating(score: number): CQScore['rating'] {
    if (score >= 23) return 'Excelente'; // Adjusted thresholds for total points
    if (score >= 18) return 'Bom';
    if (score >= 12) return 'Razoável';
    return 'Atenção recomendada';
}


// =================================================================
// Main Assessment Calculation Function
// =================================================================
export async function getAssessmentResults(
  answers: Record<string, string>
): Promise<CombinedResults | { error: string }> {
  try {
    // ------------ Social Style Initialization ------------
    const ssScores = {
      assertiveness: [] as number[],
      responsiveness: [] as number[],
      styles: { Driver: 0, Analytical: 0, Expressive: 0, Amiable: 0 } as StyleScores,
    };

    // ------------ CQ Initialization ------------
    const cqScores: Record<CQDimension, number[]> = {
      'Escuta e Interpretação': [],
      'Clareza na Comunicação': [],
      'Comunicação Não-Verbal e Entonação': [],
      'Empatia e Sensibilidade': [],
      'Feedback e Assertividade': [],
      'Situações Comportamentais (CQ)': [],
    };
    let cqTotalScore = 0;

    // ------------ Process All Answers ------------
    ALL_QUESTIONS.forEach(question => {
      const answer = answers[question.id];
      if (!answer) {
        // This check is important, but we'll rely on the frontend validation for now.
        // For a robust backend, you'd want to handle this more gracefully.
        // throw new Error(`No answer provided for question ${question.id}`);
        return; // Skip unanswered questions if any
      }

      if (question.assessment === 'SocialStyle') {
        if (question.category === 'Assertividade') {
          ssScores.assertiveness.push(parseInt(answer, 10));
        } else if (question.category === 'Responsividade') {
          ssScores.responsiveness.push(parseInt(answer, 10));
        } else if (question.category.startsWith('Situações Comportamentais')) {
          const style = STYLE_POINTS[answer];
          if (style) {
            ssScores.styles[style]++;
          }
        }
      } else if (question.assessment === 'CQ') {
         const cqCat = question.category as CQDimension;
         if (question.type === 'scale') {
            cqScores[cqCat].push(parseInt(answer, 10));
         } else if (question.type === 'sjt') {
            let points = 0;
            if (question.id === 'cq_q28') {
                points = CQ_SITUATIONAL_POINTS_Q28[answer] || 0;
            } else if (question.id === 'cq_q29') {
                points = CQ_SITUATIONAL_POINTS_Q29[answer] || 0;
            }
            else {
                points = CQ_SITUATIONAL_POINTS[answer] || 0;
            }
            cqScores[cqCat].push(points);
         }
      }
    });

    // ------------ Finalize Social Style Results ------------
    const assertivenessAvg = ssScores.assertiveness.reduce((a, b) => a + b, 0) / ssScores.assertiveness.length;
    const responsivenessAvg = ssScores.responsiveness.reduce((a, b) => a + b, 0) / ssScores.responsiveness.length;
    const dominantStyle = determineDominantStyle(assertivenessAvg, responsivenessAvg);
    const situationalStyle = (Object.keys(ssScores.styles) as Array<keyof StyleScores>).reduce((a, b) => ssScores.styles[a] > ssScores.styles[b] ? a : b);

    const socialStyle: SocialStyleResultData = {
      dominantStyle,
      assertivenessScore: parseFloat(assertivenessAvg.toFixed(1)),
      responsivenessScore: parseFloat(responsivenessAvg.toFixed(1)),
      styleScores: ssScores.styles,
      situationalStyle: situationalStyle,
    };

    // ------------ Finalize CQ Results ------------
    const finalCQScores = {} as CQScores;
    (Object.keys(cqScores) as CQDimension[]).forEach(dim => {
        const scoreArr = cqScores[dim];
        if (scoreArr.length === 0) return; // Skip empty dimensions

        const total = scoreArr.reduce((a, b) => a + b, 0);
        
        let finalScore = 0;
        let originalScore = 0; // Keep track of the original sum for total score calculation

        if(dim === 'Situações Comportamentais (CQ)') {
            originalScore = total;
            const minPossible = 5 * 1; // 5 questions, min score 1
            const maxPossible = 5 * 5; // 5 questions, max score 5
            // Normalize the score to a 1-5 scale
            finalScore = 1 + ((total - minPossible) * (5 - 1)) / (maxPossible - minPossible);
            finalCQScores[dim] = { score: parseFloat(finalScore.toFixed(1)), rating: getCQSituationalRating(total) };
        } else {
            originalScore = total;
            finalScore = total / scoreArr.length;
            finalCQScores[dim] = { score: parseFloat(finalScore.toFixed(1)), rating: getCQRating(finalScore) };
        }
        cqTotalScore += originalScore;
    });

    const cq: CQResultData = {
      scores: finalCQScores,
      totalScore: cqTotalScore,
    };

    // ------------ Combine and Return ------------
    return { socialStyle, cq };

  } catch (e) {
    console.error('Error getting assessment results:', e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error: `Failed to calculate assessment results. ${errorMessage}` };
  }
}
