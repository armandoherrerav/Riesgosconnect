'use server';
/**
 * @fileOverview A Genkit flow for analyzing and classifying risk based on identified vulnerabilities.
 *
 * - analyzeRisk - A function that handles the risk analysis process.
 * - AnalyzeRiskInput - The input type for the analyzeRisk function.
 * - AnalyzeRiskOutput - The return type for the analyzeRisk function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RiskLevelSchema = z.enum(['Bajo', 'Medio Bajo', 'Medio Alto', 'Alto']).describe('The calculated risk level.');

const VulnerabilityInputSchema = z.object({
  id: z.string().describe('Unique identifier for the vulnerability.'),
  description: z.string().describe('A detailed description of the identified vulnerability.'),
  module: z.string().describe('The inspection module where the vulnerability was found (e.g., Perimeter, Illumination).'),
  score: z.number().int().min(1).max(5).describe('Initial score for the checklist item, from 1 (low) to 5 (high).'),
  observation: z.string().optional().describe('Any additional observations regarding the vulnerability.'),
  photoDataUri: z.string().optional().describe(
    "Optional photo of the vulnerability, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
  ),
});

const FiveByFiveMatrixOutputSchema = z.object({
  probability: z.number().int().min(1).max(5).describe('Probability score on a 1-5 scale (1=Very Low, 5=Very High).'),
  impact: z.number().int().min(1).max(5).describe('Impact score on a 1-5 scale (1=Very Low, 5=Very High).'),
  riskScore: z.number().describe('Calculated risk score (Probability * Impact).'),
  riskLevel: RiskLevelSchema,
}).describe('Risk analysis using the 5x5 Probability-Impact Matrix.');

const MoslerMatrixOutputSchema = z.object({
  F: z.number().int().min(1).max(5).describe('Functionality Affected (F) score, 1-5 scale.'),
  S: z.number().int().min(1).max(5).describe('Sensitivity (S) score, 1-5 scale.'),
  P: z.number().int().min(1).max(5).describe('Probability (P) score, 1-5 scale.'),
  E: z.number().int().min(1).max(5).describe('Exposure (E) score, 1-5 scale.'),
  A: z.number().int().min(1).max(5).describe('Appetite (A) score, 1-5 scale, representing the organization\'s willingness to accept this risk.'),
  V: z.number().int().min(1).max(5).describe('Vulnerability (V) score, 1-5 scale, representing the inherent weakness.'),
  I: z.number().describe('Importance (I = F * S).'),
  D: z.number().describe('Dependence (D = P * E).'),
  C: z.number().describe('Criticity (C = I + D).'),
  PR: z.number().describe('Potential Risk (PR = A * V).'),
  ER: z.number().describe('Estimated Risk (ER = C + PR).'),
  riskLevel: RiskLevelSchema,
}).describe('Risk analysis using the refined Mosler Matrix.');

const AnalyzedVulnerabilityOutputSchema = z.object({
  vulnerabilityId: z.string().describe('The ID of the analyzed vulnerability.'),
  fiveByFiveAnalysis: FiveByFiveMatrixOutputSchema,
  moslerAnalysis: MoslerMatrixOutputSchema,
}).describe('Detailed risk analysis for a single vulnerability.');

export const AnalyzeRiskInputSchema = z.object({
  vulnerabilities: z.array(VulnerabilityInputSchema).describe('A list of identified vulnerabilities to analyze.'),
}).describe('Input for the analyzeRisk flow, containing a list of vulnerabilities.');
export type AnalyzeRiskInput = z.infer<typeof AnalyzeRiskInputSchema>;

export const AnalyzeRiskOutputSchema = z.object({
  analyzedVulnerabilities: z.array(AnalyzedVulnerabilityOutputSchema),
}).describe('Output of the analyzeRisk flow, containing detailed risk analysis for each vulnerability.');
export type AnalyzeRiskOutput = z.infer<typeof AnalyzeRiskOutputSchema>;

export async function analyzeRisk(input: AnalyzeRiskInput): Promise<AnalyzeRiskOutput> {
  return analyzeRiskFlow(input);
}

// Helper function to classify risk score into defined levels
const riskLevelClassify = (score: number, maxScore: number): z.infer<typeof RiskLevelSchema> => {
  const normalizedScore = score / maxScore;
  if (normalizedScore <= 0.25) return 'Bajo';
  if (normalizedScore <= 0.5) return 'Medio Bajo';
  if (normalizedScore <= 0.75) return 'Medio Alto';
  return 'Alto';
};

// Prompt for analyzing a single vulnerability
const analyzeVulnerabilityPrompt = ai.definePrompt({
  name: 'analyzeVulnerabilityPrompt',
  input: {
    schema: VulnerabilityInputSchema,
  },
  output: {
    schema: z.object({
        fiveByFiveProbability: z.number().int().min(1).max(5).describe('Probability score for 5x5 matrix (1=Very Low, 5=Very High).'),
        fiveByFiveImpact: z.number().int().min(1).max(5).describe('Impact score for 5x5 matrix (1=Very Low, 5=Very High).'),
        moslerF: z.number().int().min(1).max(5).describe('Mosler Functionality Affected (F) score, 1-5 scale.'),
        moslerS: z.number().int().min(1).max(5).describe('Mosler Sensitivity (S) score, 1-5 scale.'),
        moslerP: z.number().int().min(1).max(5).describe('Mosler Probability (P) score, 1-5 scale.'),
        moslerE: z.number().int().min(1).max(5).describe('Mosler Exposure (E) score, 1-5 scale.'),
        moslerA: z.number().int().min(1).max(5).describe('Mosler Appetite (A) score, 1-5 scale.'),
        moslerV: z.number().int().min(1).max(5).describe('Mosler Vulnerability (V) score, 1-5 scale, representing the inherent weakness.'),
    }).describe('Intermediate output for risk factor scores.'),
  },
  prompt: `You are an expert risk analyst. Your task is to analyze a given physical security vulnerability and assign numerical scores for its various risk factors based on industry best practices and the provided context.\n\nVulnerability Details:\n- ID: {{{id}}}\n- Description: {{{description}}}\n- Module: {{{module}}}\n- Initial Score (1-5): {{{score}}}\n{{#if observation}}- Observation: {{{observation}}}{{/if}}\n{{#if photoDataUri}}- Photo: {{media url=photoDataUri}}{{/if}}\n\nFor the 5x5 Probability-Impact Matrix, assign scores from 1 (lowest) to 5 (highest):\n- Probability (likelihood of the vulnerability being exploited):\n    1: Very Low (extremely unlikely)\n    2: Low (unlikely)\n    3: Medium (possible)\n    4: High (likely)\n    5: Very High (almost certain)\n- Impact (severity of consequences if exploited):\n    1: Very Low (negligible)\n    2: Low (minor disruption)\n    3: Medium (significant disruption, moderate financial loss)\n    4: High (major disruption, significant financial loss, reputational damage)\n    5: Very High (catastrophic, severe financial and reputational damage, operational shutdown)\n\nFor the Mosler Matrix, assign scores from 1 (lowest) to 5 (highest) for each factor. Mosler factors definitions:\n- F (Functionality Affected): The extent to which the functionality or service is affected if the vulnerability is exploited.\n    1: Minimal functionality affected.\n    2: Minor parts of functionality affected.\n    3: Moderate parts of functionality affected, but core remains.\n    4: Major parts of functionality affected, core at risk.\n    5: Complete loss of functionality.\n- S (Sensitivity): The sensitivity of the information or assets exposed by the vulnerability.\n    1: Public information, non-critical assets.\n    2: Internal, non-confidential information, low-value assets.\n    3: Confidential internal information, moderate-value assets.\n    4: Highly confidential information, high-value assets.\n    5: Top secret/critical information, mission-critical assets.\n- P (Probability): The likelihood of the vulnerability being exploited. (Same scale as 5x5 Probability)\n- E (Exposure): The degree to which the asset or system is exposed to the threat.\n    1: Very limited exposure, isolated system.\n    2: Limited exposure, internal network.\n    3: Moderate exposure, accessible by some external parties.\n    4: High exposure, publicly accessible, well-known vulnerability.\n    5: Very high exposure, critical asset, easily exploitable.\n- A (Appetite): The organization's risk appetite for this specific type of vulnerability.\n    1: Very Low Appetite (risk must be avoided at all costs).\n    2: Low Appetite (risk should be minimized).\n    3: Medium Appetite (risk can be accepted if benefits outweigh costs).\n    4: High Appetite (willing to accept significant risk for potential gain).\n    5: Very High Appetite (aggressive risk-taking).\n- V (Vulnerability): The inherent weakness or flaw that makes exploitation possible, reflecting the initial assessment score.\n    1: Minor weakness, difficult to exploit.\n    2: Moderate weakness, requires some skill to exploit.\n    3: Significant weakness, moderately easy to exploit.\n    4: Major weakness, relatively easy to exploit.\n    5: Critical weakness, trivial to exploit.\n\nDerive the scores based on the `description`, `module`, and `score`. Be precise.\n`,
});

const analyzeRiskFlow = ai.defineFlow(
  {
    name: 'analyzeRiskFlow',
    inputSchema: AnalyzeRiskInputSchema,
    outputSchema: AnalyzeRiskOutputSchema,
  },
  async (input) => {
    const analyzedVulnerabilities: z.infer<typeof AnalyzedVulnerabilityOutputSchema>[] = [];

    for (const vulnerability of input.vulnerabilities) {
      const { output } = await analyzeVulnerabilityPrompt(vulnerability);

      if (!output) {
        throw new Error(`Failed to get risk factor scores for vulnerability ${vulnerability.id}`);
      }

      // Calculate 5x5 Matrix
      const fiveByFiveRiskScore = output.fiveByFiveProbability * output.fiveByFiveImpact;
      const fiveByFiveRiskLevel = riskLevelClassify(fiveByFiveRiskScore, 25); // Max score for 5x5 is 5*5=25

      // Calculate Mosler Matrix
      const moslerI = output.moslerF * output.moslerS;
      const moslerD = output.moslerP * output.moslerE;
      const moslerC = moslerI + moslerD;
      const moslerPR = output.moslerA * output.moslerV;
      const moslerER = moslerC + moslerPR;
      const moslerRiskLevel = riskLevelClassify(moslerER, 75); // Max score for Mosler ER is (5*5) + (5*5) + (5*5) = 75

      analyzedVulnerabilities.push({
        vulnerabilityId: vulnerability.id,
        fiveByFiveAnalysis: {
          probability: output.fiveByFiveProbability,
          impact: output.fiveByFiveImpact,
          riskScore: fiveByFiveRiskScore,
          riskLevel: fiveByFiveRiskLevel,
        },
        moslerAnalysis: {
          F: output.moslerF,
          S: output.moslerS,
          P: output.moslerP,
          E: output.moslerE,
          A: output.moslerA,
          V: output.moslerV,
          I: moslerI,
          D: moslerD,
          C: moslerC,
          PR: moslerPR,
          ER: moslerER,
          riskLevel: moslerRiskLevel,
        },
      });
    }

    return { analyzedVulnerabilities };
  }
);
