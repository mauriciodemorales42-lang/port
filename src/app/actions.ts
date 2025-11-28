
'use server';

import { z } from 'zod';
import { analyzePortfolio, type AnalyzePortfolioOutput } from '@/ai/flows/ai-powered-portfolio-analyzer';

const AnalyzePortfolioSchema = z.object({
  portfolioDescription: z.string().min(10, { message: "Please provide a more detailed portfolio description." }),
  targetAudience: z.string().min(10, { message: "Please describe the target audience in more detail." }),
});

type AnalysisResult = {
    success: true;
    data: AnalyzePortfolioOutput;
} | {
    success: false;
    error: string;
}

export async function handlePortfolioAnalysis(values: z.infer<typeof AnalyzePortfolioSchema>): Promise<AnalysisResult> {
  const validatedFields = AnalyzePortfolioSchema.safeParse(values);

  if (!validatedFields.success) {
    return {
      success: false,
      error: "Invalid input provided.",
    };
  }
  
  try {
    const result = await analyzePortfolio(validatedFields.data);
    return { success: true, data: result };
  } catch (error) {
    console.error("Error analyzing portfolio:", error);
    return { success: false, error: 'An unexpected error occurred while analyzing the portfolio. Please try again later.' };
  }
}
