'use server';
/**
 * @fileOverview A Genkit flow that generates prioritized risk mitigation recommendations based on a completed risk analysis.
 *
 * - generateRecommendations - A function that handles the generation of risk mitigation recommendations.
 * - GenerateRecommendationsInput - The input type for the generateRecommendations function.
 * - GenerateRecommendationsOutput - The return type for the generateRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VulnerabilitySchema = z.object({
  id: z.string().describe('Unique identifier for the vulnerability.'),
  description: z.string().describe('Detailed description of the vulnerability.'),
  module: z.string().describe('The inspection module where the vulnerability was identified (e.g., Perimeter, Illumination).'),
  severity: z.enum(['Critical', 'High', 'Medium', 'Low']).describe('Severity of the vulnerability.'),
  score: z.number().min(1).max(5).describe('Score of the vulnerability from 1 (low) to 5 (high).')
});

const RiskAnalysisSummarySchema = z.object({
  overallRiskLevel: z.enum(['Bajo', 'Medio Bajo', 'Medio Alto', 'Alto']).describe('Overall risk level based on the analysis.'),
  moslerScore: z.string().optional().describe('Details of the Mosler Matrix score (e.g., I=FxS, D=PxE, C=I+D, PR=AxV, ER=CxPR).'),
  fiveByFiveMatrixResult: z.string().optional().describe('Result of the 5x5 probability-impact matrix.'),
  keyContributingFactors: z.array(z.string()).optional().describe('Key factors contributing to the overall risk.')
});

const GenerateRecommendationsInputSchema = z.object({
  vulnerabilities: z.array(VulnerabilitySchema).describe('A list of identified physical vulnerabilities from the inspection.'),
  riskAnalysisSummary: RiskAnalysisSummarySchema.describe('A summary of the advanced risk analysis and scoring.')
});
export type GenerateRecommendationsInput = z.infer<typeof GenerateRecommendationsInputSchema>;

const RecommendationSchema = z.object({
  description: z.string().describe('A detailed, actionable recommendation for risk mitigation.'),
  strategy: z.enum(['Transfer', 'Acceptance', 'Avoidance', 'Mitigation']).describe('The suggested risk mitigation strategy.'),
  priority: z.enum(['High', 'Medium', 'Low']).describe('The priority level for implementing this recommendation.'),
  vulnerabilityIdsAddressed: z.array(z.string()).describe('List of IDs of vulnerabilities this recommendation addresses.').optional()
});

const GenerateRecommendationsOutputSchema = z.object({
  recommendations: z.array(RecommendationSchema).describe('A prioritized list of intelligent recommendations for risk mitigation.')
});
export type GenerateRecommendationsOutput = z.infer<typeof GenerateRecommendationsOutputSchema>;

export async function generateRecommendations(input: GenerateRecommendationsInput): Promise<GenerateRecommendationsOutput> {
  return generateRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRiskMitigationRecommendationsPrompt',
  input: { schema: GenerateRecommendationsInputSchema },
  output: { schema: GenerateRecommendationsOutputSchema },
  prompt: `You are an expert risk management consultant for physical security. Your task is to generate intelligent and prioritized recommendations for risk mitigation based on the provided vulnerabilities and risk analysis summary.\n\nFor each recommendation, suggest a primary strategy such as 'Transfer', 'Acceptance', 'Avoidance', or 'Mitigation'. Assign a priority level ('High', 'Medium', 'Low') and clearly link it to the vulnerability or vulnerabilities it addresses. Focus on actionable and comprehensive advice.\n\nRisk Analysis Summary:\nOverall Risk Level: {{{riskAnalysisSummary.overallRiskLevel}}}\n{{#if riskAnalysisSummary.moslerScore}}Mosler Score Details: {{{riskAnalysisSummary.moslerScore}}}\n{{/if}}{{#if riskAnalysisSummary.fiveByFiveMatrixResult}}5x5 Matrix Result: {{{riskAnalysisSummary.fiveByFiveMatrixResult}}}\n{{/if}}{{#if riskAnalysisSummary.keyContributingFactors}}Key Contributing Factors: {{#each riskAnalysisSummary.keyContributingFactors}}- {{{this}}}\n{{/each}}{{/if}}\nIdentified Vulnerabilities:\n{{#each vulnerabilities}}\n- ID: {{this.id}}\n  Description: {{this.description}}\n  Module: {{this.module}}\n  Severity: {{this.severity}}\n  Score: {{this.score}}\n{{/each}}\n\nBased on this information, provide a list of prioritized recommendations:`
});

const generateRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateRecommendationsFlow',
    inputSchema: GenerateRecommendationsInputSchema,
    outputSchema: GenerateRecommendationsOutputSchema
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
