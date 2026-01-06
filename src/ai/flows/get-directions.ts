
'use server';
/**
 * @fileOverview Provides campus navigation directions.
 *
 * - getDirections - Generates step-by-step directions between two points.
 * - GetDirectionsInput - The input type for the getDirections function.
 * - GetDirectionsOutput - The return type for the getDirections function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetDirectionsInputSchema = z.object({
  from: z.string().describe('The starting location.'),
  to: z.string().describe('The destination location.'),
});
export type GetDirectionsInput = z.infer<typeof GetDirectionsInputSchema>;

const GetDirectionsOutputSchema = z.object({
  directions: z.string().describe('A step-by-step guide from the starting point to the destination, including landmarks.'),
});
export type GetDirectionsOutput = z.infer<typeof GetDirectionsOutputSchema>;

export async function getDirections(input: GetDirectionsInput): Promise<GetDirectionsOutput> {
  return getDirectionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getDirectionsPrompt',
  input: {schema: GetDirectionsInputSchema},
  output: {schema: GetDirectionsOutputSchema},
  prompt: `You are a campus navigation assistant for the Chennai Institute of Technology.
  Your goal is to provide clear, step-by-step walking directions to students inside the main academic block.

  The block has three floors: Ground, First, and Second.
  - Ground Floor: Contains Main Entrance, Admin Office, Classrooms G01-G02, Central Library, Physics Lab, Chemistry Lab, Workshop, and stairs.
  - First Floor: Contains CSE Department, Classrooms F01-F04, Computer Labs 1-3, HOD Office (CSE), Faculty Room (CSE), and stairs.
  - Second Floor: Contains ECE Department, Mini Auditorium, Classrooms S01-S04, Electronics Lab, VLSI Lab, DSP Lab, HOD Office (ECE), Faculty Room (ECE), and stairs.

  The main point of vertical travel is the central "Stairs / Lift".

  Generate walking directions from "{{{from}}}" to "{{{to}}}".

  Provide a clear, step-by-step numbered list. Be specific and mention landmarks like hallways, departments, and the stairs.
  For example, if going from Classroom G01 to Computer Lab 1:
  1. Exit Classroom G01 into the main hallway.
  2. Turn right and walk towards the central "Stairs / Lift".
  3. Take the stairs to the First Floor.
  4. On the First Floor, head towards the CSE Department area.
  5. Computer Lab 1 will be on your left.
  `,
});

const getDirectionsFlow = ai.defineFlow(
  {
    name: 'getDirectionsFlow',
    inputSchema: GetDirectionsInputSchema,
    outputSchema: GetDirectionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
