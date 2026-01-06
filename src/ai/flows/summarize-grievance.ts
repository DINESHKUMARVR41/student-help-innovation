'use server';

/**
 * @fileOverview A grievance summarization AI agent.
 *
 * - summarizeGrievance - A function that summarizes a student grievance.
 * - SummarizeGrievanceInput - The input type for the summarizeGrievance function.
 * - SummarizeGrievanceOutput - The return type for the summarizeGrievance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeGrievanceInputSchema = z.object({
  grievanceText: z.string().describe('The text of the student grievance.'),
});
export type SummarizeGrievanceInput = z.infer<typeof SummarizeGrievanceInputSchema>;

const SummarizeGrievanceOutputSchema = z.object({
  summary: z.string().describe('A short summary of the grievance.'),
});
export type SummarizeGrievanceOutput = z.infer<typeof SummarizeGrievanceOutputSchema>;

export async function summarizeGrievance(input: SummarizeGrievanceInput): Promise<SummarizeGrievanceOutput> {
  return summarizeGrievanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeGrievancePrompt',
  input: {schema: SummarizeGrievanceInputSchema},
  output: {schema: SummarizeGrievanceOutputSchema},
  prompt: `You are an expert at summarizing student grievances.

  Please provide a concise summary of the following grievance:

  {{{grievanceText}}}`,
});

const summarizeGrievanceFlow = ai.defineFlow(
  {
    name: 'summarizeGrievanceFlow',
    inputSchema: SummarizeGrievanceInputSchema,
    outputSchema: SummarizeGrievanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
