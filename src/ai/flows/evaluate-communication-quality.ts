'use server';

/**
 * @fileOverview A communication quality evaluation AI agent.
 *
 * - evaluateCommunicationQuality - A function that handles the communication quality evaluation process.
 * - EvaluateCommunicationQualityInput - The input type for the evaluateCommunicationQuality function.
 * - EvaluateCommunicationQualityOutput - The return type for the evaluateCommunicationQuality function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EvaluateCommunicationQualityInputSchema = z.object({
  response: z.string().describe('The user response to evaluate.'),
});
export type EvaluateCommunicationQualityInput = z.infer<typeof EvaluateCommunicationQualityInputSchema>;

const EvaluateCommunicationQualityOutputSchema = z.object({
  overallScore: z.number().describe('The overall quality score of the communication (0-100).'),
  clarity: z.number().describe('Score for clarity of the communication (0-100).'),
  conciseness: z.number().describe('Score for conciseness of the communication (0-100).'),
  coherence: z.number().describe('Score for coherence of the communication (0-100).'),
  correctness: z.number().describe('Score for correctness of the communication (0-100).'),
  areasForImprovement: z.string().describe('Specific areas for improvement in the communication.'),
});
export type EvaluateCommunicationQualityOutput = z.infer<typeof EvaluateCommunicationQualityOutputSchema>;

export async function evaluateCommunicationQuality(input: EvaluateCommunicationQualityInput): Promise<EvaluateCommunicationQualityOutput> {
  return evaluateCommunicationQualityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'evaluateCommunicationQualityPrompt',
  input: {schema: EvaluateCommunicationQualityInputSchema},
  output: {schema: EvaluateCommunicationQualityOutputSchema},
  prompt: `You are an expert communication evaluator. Evaluate the quality of the following communication response based on clarity, conciseness, coherence, and correctness. Provide an overall quality score (0-100) and highlight specific areas for improvement.\n\nResponse: {{{response}}}`,
});

const evaluateCommunicationQualityFlow = ai.defineFlow(
  {
    name: 'evaluateCommunicationQualityFlow',
    inputSchema: EvaluateCommunicationQualityInputSchema,
    outputSchema: EvaluateCommunicationQualityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
