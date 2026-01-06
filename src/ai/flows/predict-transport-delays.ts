'use server';
/**
 * @fileOverview Predicts campus transport delays.
 *
 * - predictTransportDelays - Predicts delays and provides alternative route recommendations.
 * - PredictTransportDelaysInput - The input type for the predictTransportDelays function.
 * - PredictTransportDelaysOutput - The return type for the predictTransportDelays function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictTransportDelaysInputSchema = z.object({
  route: z.string().describe('The route for which to predict delays.'),
  currentTime: z.string().describe('The current time, in ISO format.'),
  historicalData: z.string().describe('Historical data for the route.'),
});
export type PredictTransportDelaysInput = z.infer<typeof PredictTransportDelaysInputSchema>;

const PredictTransportDelaysOutputSchema = z.object({
  predictedDelay: z.string().describe('The predicted delay in minutes.'),
  recommendations: z.string().describe('Recommendations to avoid delays, explaining the reasoning based on historical data, time of day, and other factors.'),
});
export type PredictTransportDelaysOutput = z.infer<typeof PredictTransportDelaysOutputSchema>;

export async function predictTransportDelays(input: PredictTransportDelaysInput): Promise<PredictTransportDelaysOutput> {
  return predictTransportDelaysFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictTransportDelaysPrompt',
  input: {schema: PredictTransportDelaysInputSchema},
  output: {schema: PredictTransportDelaysOutputSchema},
  prompt: `You are a transport delay prediction expert for a university campus.

  Your goal is to provide a transparent and helpful prediction for students.

  Given the current time: {{{currentTime}}}, the route: {{{route}}},
  and the following summary of historical data: {{{historicalData}}},

  1.  **Predict the transport delay**. Return a concise prediction like "5-10 minutes" or "On Time".
  2.  **Provide recommendations**. Explain *why* you are making this prediction. For example, "This route often sees congestion during evening peak hours (4:30 PM - 5:30 PM)." or "A campus event today might increase traffic." Then, suggest an action, like leaving a few minutes earlier.
  `,
});

const predictTransportDelaysFlow = ai.defineFlow(
  {
    name: 'predictTransportDelaysFlow',
    inputSchema: PredictTransportDelaysInputSchema,
    outputSchema: PredictTransportDelaysOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
