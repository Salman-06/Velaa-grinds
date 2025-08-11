'use server';

/**
 * @fileOverview AI-powered chatbot tool to answer common customer queries about product features and maintenance.
 *
 * - productQueryChatbot - A function that handles the chatbot queries and returns appropriate responses.
 * - ProductQueryChatbotInput - The input type for the productQueryChatbot function.
 * - ProductQueryChatbotOutput - The return type for the productQueryChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductQueryChatbotInputSchema = z.object({
  query: z.string().describe('The query from the user regarding Velaa Grinds products.'),
});
export type ProductQueryChatbotInput = z.infer<typeof ProductQueryChatbotInputSchema>;

const ProductQueryChatbotOutputSchema = z.object({
  response: z.string().describe('The response from the AI chatbot.'),
});
export type ProductQueryChatbotOutput = z.infer<typeof ProductQueryChatbotOutputSchema>;

export async function productQueryChatbot(input: ProductQueryChatbotInput): Promise<ProductQueryChatbotOutput> {
  return productQueryChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'productQueryChatbotPrompt',
  input: {schema: ProductQueryChatbotInputSchema},
  output: {schema: ProductQueryChatbotOutputSchema},
  prompt: `You are a chatbot assistant for Velaa Grinds, established in 1983, a manufacturer of Washing Machines and Wet Grinders.

  Answer user queries about product features, maintenance, and other common questions.

  User Query: {{{query}}}
  `,
});

const productQueryChatbotFlow = ai.defineFlow(
  {
    name: 'productQueryChatbotFlow',
    inputSchema: ProductQueryChatbotInputSchema,
    outputSchema: ProductQueryChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
