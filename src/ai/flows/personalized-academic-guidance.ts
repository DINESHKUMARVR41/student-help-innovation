'use server';
/**
 * @fileOverview A personalized academic guidance AI agent.
 *
 * - generatePersonalizedGuidance - A function that generates personalized academic guidance.
 * - PersonalizedGuidanceInput - The input type for the generatePersonalizedGuidance function.
 * - PersonalizedGuidanceOutput - The return type for the generatePersonalizedGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedGuidanceInputSchema = z.object({
  studentName: z.string().describe('The name of the student.'),
  weakSubjects: z
    .string()
    .describe(
      'A comma-separated list of subjects the student is struggling with.'
    ),
  currentGrade: z.string().describe('The current grade of the student.'),
  studyHabits: z.string().describe('Description of the student study habits'),
});
export type PersonalizedGuidanceInput = z.infer<typeof PersonalizedGuidanceInputSchema>;

const PersonalizedGuidanceOutputSchema = z.object({
  recommendations: z.string().describe('Personalized recommendations for the student.'),
});
export type PersonalizedGuidanceOutput = z.infer<typeof PersonalizedGuidanceOutputSchema>;

export async function generatePersonalizedGuidance(
  input: PersonalizedGuidanceInput
): Promise<PersonalizedGuidanceOutput> {
  return personalizedGuidanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedGuidancePrompt',
  input: {schema: PersonalizedGuidanceInputSchema},
  output: {schema: PersonalizedGuidanceOutputSchema},
  prompt: `You are a personal academic advisor.

You will provide personalized recommendations to the student to improve their grades.

Student Name: {{{studentName}}}
Weak Subjects: {{{weakSubjects}}}
Current Grade: {{{currentGrade}}}
Study Habits: {{{studyHabits}}}

Recommendations:`,
});

const personalizedGuidanceFlow = ai.defineFlow(
  {
    name: 'personalizedGuidanceFlow',
    inputSchema: PersonalizedGuidanceInputSchema,
    outputSchema: PersonalizedGuidanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
