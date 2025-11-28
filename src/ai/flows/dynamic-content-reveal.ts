'use server';

/**
 * @fileOverview Implements a flow that adapts the reveal of content dynamically based on user scrolling behavior.
 *
 * - `adaptContentReveal` - A function that triggers the content adaptation flow.
 * - `AdaptContentRevealInput` - The input type for the `adaptContentReveal` function.
 * - `AdaptContentRevealOutput` - The return type for the `adaptContentReveal` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptContentRevealInputSchema = z.object({
  scrollPosition: z
    .number()
    .describe('The current vertical scroll position of the user.'),
  contentSection: z
    .string()
    .describe('The HTML content section to be revealed dynamically.'),
  engagementLevel: z
    .enum(['low', 'medium', 'high'])
    .default('medium')
    .describe('The current engagement level of the user.'),
});

export type AdaptContentRevealInput = z.infer<typeof AdaptContentRevealInputSchema>;

const AdaptContentRevealOutputSchema = z.object({
  adaptedContent: z
    .string()
    .describe('The adapted HTML content section with dynamic reveal effects.'),
});

export type AdaptContentRevealOutput = z.infer<typeof AdaptContentRevealOutputSchema>;

export async function adaptContentReveal(input: AdaptContentRevealInput): Promise<AdaptContentRevealOutput> {
  return adaptContentRevealFlow(input);
}

const adaptContentRevealPrompt = ai.definePrompt({
  name: 'adaptContentRevealPrompt',
  input: {schema: AdaptContentRevealInputSchema},
  output: {schema: AdaptContentRevealOutputSchema},
  prompt: `You are an expert web content optimizer.

  Based on the user's scroll position ({{{scrollPosition}}}), engagement level ({{{engagementLevel}}}), and the content section provided ({{{contentSection}}}), adapt the content to dynamically reveal elements and improve user engagement.
  Consider using CSS animations and transitions to create a visually appealing reveal effect as the user scrolls.
  Ensure that the adapted content is valid HTML and maintains the original structure.

  Return the adapted HTML content.
  `,
});

const adaptContentRevealFlow = ai.defineFlow(
  {
    name: 'adaptContentRevealFlow',
    inputSchema: AdaptContentRevealInputSchema,
    outputSchema: AdaptContentRevealOutputSchema,
  },
  async input => {
    const {output} = await adaptContentRevealPrompt(input);
    return output!;
  }
);
