'use server';

/**
 * @fileOverview An AI agent that suggests complementary accessories based on items in the shopping bag or wishlist.
 *
 * - suggestComplementaryAccessories - A function that takes a list of item descriptions and suggests accessories.
 * - SuggestComplementaryAccessoriesInput - The input type for the suggestComplementaryAccessories function.
 * - SuggestComplementaryAccessoriesOutput - The return type for the suggestComplementaryAccessories function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestComplementaryAccessoriesInputSchema = z.object({
  items: z
    .array(z.string())
    .describe('A list of descriptions of items in the shopping bag or wishlist.'),
  customerData: z.string().optional().describe('Customer data, including past purchases and preferences.'),
  fashionData: z.string().optional().describe('Current fashion trends and data.'),
});
export type SuggestComplementaryAccessoriesInput = z.infer<typeof SuggestComplementaryAccessoriesInputSchema>;

const SuggestComplementaryAccessoriesOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('A list of suggested accessories that complement the items.'),
});
export type SuggestComplementaryAccessoriesOutput = z.infer<typeof SuggestComplementaryAccessoriesOutputSchema>;

export async function suggestComplementaryAccessories(input: SuggestComplementaryAccessoriesInput): Promise<SuggestComplementaryAccessoriesOutput> {
  return suggestComplementaryAccessoriesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestComplementaryAccessoriesPrompt',
  input: {schema: SuggestComplementaryAccessoriesInputSchema},
  output: {schema: SuggestComplementaryAccessoriesOutputSchema},
  prompt: `You are a personal stylist with expertise in fashion and accessories.
  Based on the items in the user's shopping bag or wishlist, suggest accessories that would complement their style.
  Consider current fashion trends and customer preferences to provide relevant suggestions.

  Items: {{#each items}}{{{this}}}\n{{/each}}

  {{#if customerData}}
  Customer Data: {{{customerData}}}
  {{/if}}

  {{#if fashionData}}
  Fashion Data: {{{fashionData}}}
  {{/if}}

  Suggest accessories that would enhance the overall look and provide a cohesive style.
`,
});

const suggestComplementaryAccessoriesFlow = ai.defineFlow(
  {
    name: 'suggestComplementaryAccessoriesFlow',
    inputSchema: SuggestComplementaryAccessoriesInputSchema,
    outputSchema: SuggestComplementaryAccessoriesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
