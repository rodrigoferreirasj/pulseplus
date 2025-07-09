'use server';

/**
 * @fileOverview Analyzes user responses to categorize their communication style.
 *
 * - analyzeCommunicationStyle - A function that handles the analysis of communication style.
 * - AnalyzeCommunicationStyleInput - The input type for the analyzeCommunicationStyle function.
 * - AnalyzeCommunicationStyleOutput - The return type for the analyzeCommunicationStyle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCommunicationStyleInputSchema = z.object({
  response: z.string().describe('The user response to analyze.'),
});
export type AnalyzeCommunicationStyleInput = z.infer<typeof AnalyzeCommunicationStyleInputSchema>;

const AnalyzeCommunicationStyleOutputSchema = z.object({
  communicationStyle: z
    .string()
    .describe(
      'The categorized communication style (e.g., assertive, passive, aggressive).'
    ),
  reasoning: z.string().describe('The reasoning behind the categorization.'),
});
export type AnalyzeCommunicationStyleOutput = z.infer<typeof AnalyzeCommunicationStyleOutputSchema>;

export async function analyzeCommunicationStyle(
  input: AnalyzeCommunicationStyleInput
): Promise<AnalyzeCommunicationStyleOutput> {
  return analyzeCommunicationStyleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeCommunicationStylePrompt',
  input: {schema: AnalyzeCommunicationStyleInputSchema},
  output: {schema: AnalyzeCommunicationStyleOutputSchema},
  prompt: `Analyze the following user response and categorize their communication style. Possible communication styles are: assertive, passive, and aggressive. Provide a brief explanation for your categorization.

Response: {{{response}}}

Format your response as a JSON object with 'communicationStyle' and 'reasoning' fields.`,
});

const analyzeCommunicationStyleFlow = ai.defineFlow(
  {
    name: 'analyzeCommunicationStyleFlow',
    inputSchema: AnalyzeCommunicationStyleInputSchema,
    outputSchema: AnalyzeCommunicationStyleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
