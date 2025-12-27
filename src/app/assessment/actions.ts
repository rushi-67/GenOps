"use server";
import { generatePersonalizedQuests, type GeneratePersonalizedQuestsInput } from "@/ai/flows/generate-personalized-quests";

export async function generatePersonalizedQuestsAction(input: GeneratePersonalizedQuestsInput) {
  // In a real app, you would save the output to the user's database record.
  // For this example, we'll just log it.
  const result = await generatePersonalizedQuests(input);
  console.log("Generated Quests:", result);
  return result;
}
