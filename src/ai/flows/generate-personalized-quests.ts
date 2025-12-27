// src/ai/flows/generate-personalized-quests.ts
'use server';

/**
 * @fileOverview Generates personalized learning quests based on user responses.
 *
 * This file contains the Genkit flow responsible for analyzing user input from
 * the calibration assessment and constructing a dynamic knowledge graph. The
 * generated knowledge graph is then used to tailor learning quests that match
 * the user's skill level and interests, ensuring an optimal learning experience.
 *
 * @interface GeneratePersonalizedQuestsInput - Defines the input schema for the generatePersonalizedQuests function.
 * @interface GeneratePersonalizedQuestsOutput - Defines the output schema for the generatePersonalizedQuests function.
 * @function generatePersonalizedQuests - The main function that triggers the personalized quest generation flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the personalized quest generation.
const GeneratePersonalizedQuestsInputSchema = z.object({
  userResponses: z
    .string()
    .describe(
      'A string containing the user responses from the initial calibration assessment.'
    ),
  userInterests: z
    .string()
    .describe('A string containing the user interests.'),
});

export type GeneratePersonalizedQuestsInput = z.infer<
  typeof GeneratePersonalizedQuestsInputSchema
>;

// Define the output schema for the personalized quest generation.
const GeneratePersonalizedQuestsOutputSchema = z.object({
  knowledgeGraph: z
    .string()
    .describe(
      'A string representation of the dynamic knowledge graph constructed from user responses.'
    ),
  personalizedQuests: z
    .string()
    .describe(
      'A string containing a list of personalized learning quests tailored to the user.'
    ),
});

export type GeneratePersonalizedQuestsOutput = z.infer<
  typeof GeneratePersonalizedQuestsOutputSchema
>;

// The main function to generate personalized quests.
export async function generatePersonalizedQuests(
  input: GeneratePersonalizedQuestsInput
): Promise<GeneratePersonalizedQuestsOutput> {
  return generatePersonalizedQuestsFlow(input);
}

// Define the prompt for generating personalized quests.
const personalizedQuestsPrompt = ai.definePrompt({
  name: 'personalizedQuestsPrompt',
  input: {schema: GeneratePersonalizedQuestsInputSchema},
  output: {schema: GeneratePersonalizedQuestsOutputSchema},
  prompt: `Based on the user's responses from the calibration assessment and expressed interests, create a dynamic knowledge graph and a list of personalized learning quests.

User Responses: {{{userResponses}}}
User Interests: {{{userInterests}}}

Knowledge Graph:
Personalized Quests:`,
});

// Define the Genkit flow for generating personalized quests.
const generatePersonalizedQuestsFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedQuestsFlow',
    inputSchema: GeneratePersonalizedQuestsInputSchema,
    outputSchema: GeneratePersonalizedQuestsOutputSchema,
  },
  async input => {
    const {output} = await personalizedQuestsPrompt(input);
    return output!;
  }
);
