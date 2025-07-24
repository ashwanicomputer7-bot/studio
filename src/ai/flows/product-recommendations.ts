// Product recommendations based on history and cart contents.

'use server';

/**
 * @fileOverview AI-powered product recommendations flow.
 *
 * - getProductRecommendations - A function that provides product recommendations based on user history and cart.
 * - ProductRecommendationsInput - The input type for the getProductRecommendations function.
 * - ProductRecommendationsOutput - The return type for the getProductRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductRecommendationsInputSchema = z.object({
  browsingHistory: z.array(
    z.string().describe('IDs of products the user has viewed')
  ).describe('The user browsing history as a list of product ids.'),
  shoppingCart: z.array(
    z.string().describe('IDs of products in the user\'s shopping cart.')
  ).describe('The user shopping cart as a list of product ids.'),
});
export type ProductRecommendationsInput = z.infer<typeof ProductRecommendationsInputSchema>;

const ProductRecommendationsOutputSchema = z.object({
  recommendedProductIds: z.array(
    z.string().describe('IDs of products recommended to the user')
  ).describe('A list of product IDs that are recommended to the user.'),
});
export type ProductRecommendationsOutput = z.infer<typeof ProductRecommendationsOutputSchema>;

export async function getProductRecommendations(input: ProductRecommendationsInput): Promise<ProductRecommendationsOutput> {
  return productRecommendationsFlow(input);
}

const productRecommendationsPrompt = ai.definePrompt({
  name: 'productRecommendationsPrompt',
  input: {schema: ProductRecommendationsInputSchema},
  output: {schema: ProductRecommendationsOutputSchema},
  prompt: `You are an expert shopping assistant whose job is to recommend products to users based on their browsing history and the items currently in their shopping cart.

  Given the user's browsing history and shopping cart contents, recommend other products that the user might be interested in purchasing. Return only a list of product IDs.

  Browsing History: {{browsingHistory}}
  Shopping Cart: {{shoppingCart}}`,
});

const productRecommendationsFlow = ai.defineFlow(
  {
    name: 'productRecommendationsFlow',
    inputSchema: ProductRecommendationsInputSchema,
    outputSchema: ProductRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await productRecommendationsPrompt(input);
    return output!;
  }
);
