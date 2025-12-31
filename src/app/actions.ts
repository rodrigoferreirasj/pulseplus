
'use server';

import { ALL_QUESTIONS } from '@/lib/constants';
import type { SocialStyleResultData, CQResultData, CombinedResults, StyleScores, CQDimension, CQScores, CQScore, SocialStyle, UserInfo } from '@/lib/types';

// =================================================================
// Social Style Calculation Logic
// =================================================================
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

const getPortugueseStyle = (style: 'Driver' | 'Expressive' | 'Amiable' | 'Analytical' | 'Indeterminado'): string => {
    switch(style) {
        case 'Driver': return 'Dominante';
        case 'Expressive': return 'Expressivo';
        case 'Amiable': return 'Afável';
        case 'Analytical': return 'Analítico';
        default: return 'Indeterminado';
    }
}


export async function sendResultsByEmail(userInfo: UserInfo, results: CombinedResults) {
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    const privateKey = process.env.EMAILJS_PRIVATE_KEY;

    if (!serviceId || !templateId || !publicKey || !privateKey) {
        console.error('EmailJS environment variables not configured. Email will not be sent.');
        return { success: false, error: 'EmailJS environment variables not configured.' };
    }

    const assessmentSummaryBlock = `
*RESUMO DO SOCIAL STYLE*
Estilo Dominante: ${getPortugueseStyle(results.socialStyle.dominantStyle)}
Assertividade: ${results.socialStyle.assertivenessScore.toFixed(1)}/5
Responsividade: ${results.socialStyle.responsivenessScore.toFixed(1)}
Estilo Situacional: ${getPortugueseStyle(results.socialStyle.situationalStyle)}
`;
    
    const assessmentDetailsBlock = `
*DETALHES DO QUOCIENTE DE COMUNICAÇÃO (CQ)*
${Object.entries(results.cq.scores).map(([dimension, data]) => 
    `- ${dimension}: ${data.score.toFixed(1)}/5 (${data.rating})`
).join('\n')}
`;

    const templateParams = {
        user_origem: 'Assessment Pulse+',
        user_name: `${userInfo.firstName} ${userInfo.lastName}`,
        user_position: userInfo.role,
        user_company: userInfo.company,
        user_email: userInfo.email,
        user_whatsapp: userInfo.whatsapp,
        assessment_name: 'Perfil de Comunicação',
        timestamp: new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }),
        assessment_summary_block: assessmentSummaryBlock,
        assessment_details_block: assessmentDetailsBlock,
        assessment_tags: 'Pulse+, Assessment, SocialStyle, CQ'
    };

    try {
        const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                service_id: serviceId,
                template_id: templateId,
                user_id: publicKey,
                accessToken: privateKey,
                template_params: templateParams
            }),
        });

        if (response.ok) {
            console.log('Results email sent successfully via EmailJS!');
            return { success: true };
        } else {
            const errorText = await response.text();
            console.error('Failed to send email via EmailJS:', errorText);
            return { success: false, error: errorText };
        }
    } catch (error) {
        console.error('Error sending email:', error);
        return { success: false, error: error instanceof Error ? error.message : 'Unknown fetch error' };
    }
}


// =================================================================
// Main Assessment Calculation Function
// =================================================================
export async function getAssessmentResults(
  answers: Record<string, string>,
  userInfo: UserInfo,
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
        return; // Skip unanswered questions if any
      }

      if (question.assessment === 'SocialStyle') {
        if (question.category === 'Assertividade') {
          ssScores.assertiveness.push(parseInt(answer, 10));
        } else if (question.category === 'Responsividade') {
          ssScores.responsiveness.push(parseInt(answer, 10));
        } else if (question.category.startsWith('Situações Comportamentais')) {
          const style = answer as SocialStyle;
          if (ssScores.styles[style] !== undefined) {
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
        let originalScore = 0; 

        if(dim === 'Situações Comportamentais (CQ)') {
            originalScore = total;
            const minPossible = 5 * 1; // 5 questions, min score 1
            const maxPossible = 5 * 5; // 5 questions, max score 5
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
    const combinedResults: CombinedResults = { socialStyle, cq };

    // Fire-and-forget email sending
    sendResultsByEmail(userInfo, combinedResults).catch(console.error);

    return combinedResults;

  } catch (e) {
    console.error('Error getting assessment results:', e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error: `Failed to calculate assessment results. ${errorMessage}` };
  }
}
