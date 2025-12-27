'use server';

/**
 * @fileOverview This file implements the adaptive micro-lessons flow. The flow analyzes user interactions
 *               to detect hesitation and error patterns, then suggests micro-lessons to address weaknesses.
 *
 * @exports adaptiveMicroLessons - A function that orchestrates the adaptive learning process.
 * @exports AdaptiveMicroLessonsInput - The input type for the adaptiveMicroLessons function.
 * @exports AdaptiveMicroLessonsOutput - The return type for the adaptiveMicroLessons function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InteractionSchema = z.object({
  timestamp: z.string().describe('The timestamp of the interaction.'),
  type: z.enum(['question', 'answer']).describe('The type of interaction.'),
  content: z.string().describe('The content of the interaction (e.g., question text, answer text).'),
  correct: z.boolean().optional().describe('Whether the answer was correct (for answer interactions).'),
  hesitationTime: z.number().optional().describe('The time taken to answer in seconds.'),
});

const AdaptiveMicroLessonsInputSchema = z.object({
  studentId: z.string().describe('The unique identifier for the student.'),
  moduleId: z.string().describe('The identifier for the current module.'),
  interactions: z.array(InteractionSchema).describe('An array of recent student interactions.'),
});
export type AdaptiveMicroLessonsInput = z.infer<typeof AdaptiveMicroLessonsInputSchema>;

const MicroLessonSchema = z.object({
  lessonId: z.string().describe('The unique identifier for the micro-lesson.'),
  title: z.string().describe('The title of the micro-lesson.'),
  description: z.string().describe('A brief description of the micro-lesson.'),
  concept: z.string().describe('The specific concept covered by the micro-lesson.'),
});

const AdaptiveMicroLessonsOutputSchema = z.object({
  suggestedMicroLessons: z.array(MicroLessonSchema).describe('An array of micro-lessons suggested for the student.'),
  reason: z.string().describe('The reason why these micro-lessons are suggested.')
});
export type AdaptiveMicroLessonsOutput = z.infer<typeof AdaptiveMicroLessonsOutputSchema>;

export async function adaptiveMicroLessons(input: AdaptiveMicroLessonsInput): Promise<AdaptiveMicroLessonsOutput> {
  return adaptiveMicroLessonsFlow(input);
}

const analyzeInteractionsPrompt = ai.definePrompt({
  name: 'analyzeInteractionsPrompt',
  input: {schema: AdaptiveMicroLessonsInputSchema},
  output: {schema: AdaptiveMicroLessonsOutputSchema},
  prompt: `You are an AI learning assistant that analyzes student interactions to identify knowledge gaps and recommend relevant micro-lessons.

  Analyze the following interactions for student {{studentId}} in module {{moduleId}}:
  {{#each interactions}}
  - Type: {{type}}, Content: {{{content}}}, Correct: {{correct}}, Hesitation Time: {{hesitationTime}} seconds
  {{/each}}

  Based on these interactions, suggest micro-lessons that address specific weaknesses or areas where the student is struggling. Explain the reason for suggesting each micro-lesson.

  Return the micro-lessons in the following JSON format:
  {{json suggestedMicroLessons}}
  Include a "reason" field explaining why each set of micro-lessons is being suggested.
  `,
});

const adaptiveMicroLessonsFlow = ai.defineFlow(
  {
    name: 'adaptiveMicroLessonsFlow',
    inputSchema: AdaptiveMicroLessonsInputSchema,
    outputSchema: AdaptiveMicroLessonsOutputSchema,
  },
  async input => {
    const {output} = await analyzeInteractionsPrompt(input);
    return output!;
  }
);
