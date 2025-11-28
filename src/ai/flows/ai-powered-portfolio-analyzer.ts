'use server';

/**
 * @fileOverview An AI-powered portfolio analyzer that identifies the most impressive pieces for each target audience and suggests customizations.
 *
 * - analyzePortfolio - A function that analyzes the portfolio and provides recommendations.
 * - AnalyzePortfolioInput - The input type for the analyzePortfolio function.
 * - AnalyzePortfolioOutput - The return type for the analyzePortfolio function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzePortfolioInputSchema = z.object({
  portfolioDescription: z
    .string()
    .describe('A description of the portfolio, including the types of projects and skills showcased.'),
  targetAudience: z
    .string()
    .describe('A description of the target audience, including their interests and needs.'),
});
export type AnalyzePortfolioInput = z.infer<typeof AnalyzePortfolioInputSchema>;

const AnalyzePortfolioOutputSchema = z.object({
  impressivePieces: z
    .string()
    .describe('A list of the most impressive pieces in the portfolio for the target audience.'),
  customizationSuggestions: z
    .string()
    .describe('Suggestions for customizing the portfolio to better appeal to the target audience.'),
});
export type AnalyzePortfolioOutput = z.infer<typeof AnalyzePortfolioOutputSchema>;

export async function analyzePortfolio(input: AnalyzePortfolioInput): Promise<AnalyzePortfolioOutput> {
  return analyzePortfolioFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzePortfolioPrompt',
  input: {schema: AnalyzePortfolioInputSchema},
  output: {schema: AnalyzePortfolioOutputSchema},
  prompt: `You are a portfolio analysis expert. Your job is to analyze the given portfolio and provide recommendations for a given target audience.

Portfolio Description: {{{portfolioDescription}}}
Target Audience: {{{targetAudience}}}

Based on the portfolio description and target audience, identify the most impressive pieces in the portfolio and suggest ways to customize the portfolio to better appeal to the target audience.

Impressive Pieces:
{{impressivePieces}}

Customization Suggestions:
{{customizationSuggestions}}`,
});

const analyzePortfolioFlow = ai.defineFlow(
  {
    name: 'analyzePortfolioFlow',
    inputSchema: AnalyzePortfolioInputSchema,
    outputSchema: AnalyzePortfolioOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
