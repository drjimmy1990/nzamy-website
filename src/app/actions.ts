
'use server';

import { z } from 'zod';
import {
  smartConsultationRouting,
  type SmartConsultationInput,
} from '@/ai/flows/smart-consultation-routing';

const inputSchema = z.object({
  query: z.string().min(10),
});

export async function getConsultation(input: SmartConsultationInput) {
  try {
    const validatedInput = inputSchema.parse(input);
    const result = await smartConsultationRouting(validatedInput);
    return { success: true, data: result };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: "Invalid input. Query must be at least 10 characters." };
    }
    console.error('Error in smart consultation routing:', error);
    return { success: false, error: 'An unexpected error occurred while processing your request.' };
  }
}
