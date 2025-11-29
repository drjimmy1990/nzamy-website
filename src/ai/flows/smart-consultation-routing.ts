'use server';

/**
 * @fileOverview An AI-powered chat widget that provides initial guidance and routes users to the correct legal service or contact point.
 *
 * - smartConsultationRouting - A function that handles the consultation routing process.
 * - SmartConsultationInput - The input type for the smartConsultationRouting function.
 * - SmartConsultationOutput - The return type for the smartConsultationRouting function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartConsultationInputSchema = z.object({
  query: z
    .string()
    .describe("The user's query or question regarding legal services."),
});
export type SmartConsultationInput = z.infer<typeof SmartConsultationInputSchema>;

const SmartConsultationOutputSchema = z.object({
  route:
    z.string().describe('The recommended service or contact point for the user.'),
  reasoning: z.string().describe('The AI explanation for the routing decision.'),
});
export type SmartConsultationOutput = z.infer<typeof SmartConsultationOutputSchema>;

export async function smartConsultationRouting(
  input: SmartConsultationInput
): Promise<SmartConsultationOutput> {
  return smartConsultationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartConsultationPrompt',
  input: {schema: SmartConsultationInputSchema},
  output: {schema: SmartConsultationOutputSchema},
  prompt: `You are an AI assistant designed to route users to the correct legal service or contact point.

  Based on the user's query, determine the most appropriate service or contact point.
  Explain your reasoning for the routing decision.

  User Query: {{{query}}}

  Respond with a JSON object containing the \"route\" and \"reasoning\" fields.`,
});

const smartConsultationFlow = ai.defineFlow(
  {
    name: 'smartConsultationFlow',
    inputSchema: SmartConsultationInputSchema,
    outputSchema: SmartConsultationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
