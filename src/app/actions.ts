'use server';

import { analyzeCommunicationStyle } from '@/ai/flows/analyze-communication-style';
import { evaluateCommunicationQuality } from '@/ai/flows/evaluate-communication-quality';
import { ASSESSMENT_QUESTIONS } from '@/lib/constants';
import type { AggregatedResults, IndividualResult } from '@/lib/types';

export async function getAssessmentResults(
  answers: Record<string, string>
): Promise<AggregatedResults | { error: string }> {
  try {
    const analysisPromises = ASSESSMENT_QUESTIONS.map(async (question) => {
      const answer = answers[question.id];
      if (!answer) {
        // This case should ideally be prevented by client-side validation
        throw new Error(`No answer provided for question ${question.id}`);
      }
      const [styleAnalysis, qualityAnalysis] = await Promise.all([
        analyzeCommunicationStyle({ response: answer }),
        evaluateCommunicationQuality({ response: answer }),
      ]);
      return {
        questionId: question.id,
        questionText: question.text,
        answer,
        styleAnalysis,
        qualityAnalysis,
      };
    });

    const individualResults: IndividualResult[] = await Promise.all(analysisPromises);

    // Aggregate results
    const totalResults = individualResults.length;
    const styleCounts: Record<string, number> = { Assertive: 0, Passive: 0, Aggressive: 0 };
    const totalScores = { clarity: 0, conciseness: 0, coherence: 0, correctness: 0, overall: 0 };
    
    individualResults.forEach(result => {
      const style = result.styleAnalysis.communicationStyle;
      if (style in styleCounts) {
        styleCounts[style]++;
      } else {
        // Handle unexpected styles, maybe initialize them
        styleCounts[style] = 1;
      }
      
      totalScores.clarity += result.qualityAnalysis.clarity;
      totalScores.conciseness += result.qualityAnalysis.conciseness;
      totalScores.coherence += result.qualityAnalysis.coherence;
      totalScores.correctness += result.qualityAnalysis.correctness;
      totalScores.overall += result.qualityAnalysis.overallScore;
    });

    const dominantStyle = Object.entries(styleCounts).reduce((a, b) => (b[1] > a[1] ? b : a))[0];

    const aggregated: AggregatedResults = {
      styleCounts,
      averageScores: {
        clarity: totalScores.clarity / totalResults,
        conciseness: totalScores.conciseness / totalResults,
        coherence: totalScores.coherence / totalResults,
        correctness: totalScores.correctness / totalResults,
        overall: totalScores.overall / totalResults,
      },
      individualResults,
      dominantStyle,
    };

    return aggregated;
  } catch (e) {
    console.error('Error getting assessment results:', e);
    return { error: 'Failed to analyze assessment. Please try again later.' };
  }
}
