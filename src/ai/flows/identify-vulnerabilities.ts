'use server';
/**
 * @fileOverview This file implements a Genkit flow for identifying physical vulnerabilities
 * from a completed inspection checklist. It takes structured inspection data as input,
 * analyzes items marked as 'Deficient' or 'Critical' or with low scores, and outputs
 * a categorized list of identified vulnerabilities with descriptions and severity scores.
 *
 * - identifyVulnerabilities - The main function to trigger the vulnerability identification process.
 * - IdentifyVulnerabilitiesInput - The input type for the identifyVulnerabilities function.
 * - VulnerabilityIdentificationOutput - The return type for the identifyVulnerabilities function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const InspectionItemSchema = z.object({
  name: z.string().describe('The name of the inspection item.'),
  status: z.enum(['OK', 'Deficient', 'Critical']).describe('The status of the inspection item.'),
  score: z.number().int().min(1).max(5).describe('A score from 1 (worst) to 5 (best) for the item.'),
  observations: z.string().describe('Detailed observations for the inspection item.'),
  photoDataUri: z.string().optional().describe(
    "An optional photo of the item, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
  ),
  gpsCoordinates: z.object({
    latitude: z.number(),
    longitude: z.number(),
  }).optional().describe('Optional GPS coordinates where the photo was taken.'),
});

const InspectionModuleSchema = z.object({
  name: z.string().describe('The name of the inspection module (e.g., Perimeter, Illumination, Access Control).'),
  items: z.array(InspectionItemSchema).describe('A list of inspection items within this module.'),
});

const IdentifyVulnerabilitiesInputSchema = z.object({
  inspectionId: z.string().describe('The unique identifier for the inspection.'),
  modules: z.array(InspectionModuleSchema).describe('The completed inspection checklist organized by modules.'),
});
export type IdentifyVulnerabilitiesInput = z.infer<typeof IdentifyVulnerabilitiesInputSchema>;

const VulnerabilityCategorySchema = z.enum([
  'Physical Access',
  'Equipment Failure',
  'Operational Weakness',
  'Environmental Risk',
  'Critical Entry Point',
  'Surveillance Gap',
  'Illumination Defect',
  'Other',
]).describe('The category of the identified vulnerability.');

const IdentifiedVulnerabilitySchema = z.object({
  module: z.string().describe('The name of the module where the vulnerability was identified.'),
  vulnerability: z.string().describe('A concise name or title for the identified vulnerability.'),
  description: z.string().describe('A detailed description of the vulnerability, explaining its nature and potential impact.'),
  category: VulnerabilityCategorySchema.describe('The category of the vulnerability.'),
  severityScore: z.number().int().min(1).max(5).describe('An AI-assigned severity score for the vulnerability, from 1 (minor) to 5 (critical).'),
});

const VulnerabilityIdentificationOutputSchema = z.object({
  identifiedVulnerabilities: z.array(IdentifiedVulnerabilitySchema).describe('A list of physical vulnerabilities identified from the inspection checklist.'),
});
export type VulnerabilityIdentificationOutput = z.infer<typeof VulnerabilityIdentificationOutputSchema>;

export async function identifyVulnerabilities(input: IdentifyVulnerabilitiesInput): Promise<VulnerabilityIdentificationOutput> {
  return identifyVulnerabilitiesFlow(input);
}

const vulnerabilityIdentificationPrompt = ai.definePrompt({
  name: 'vulnerabilityIdentificationPrompt',
  input: { schema: IdentifyVulnerabilitiesInputSchema },
  output: { schema: VulnerabilityIdentificationOutputSchema },
  prompt: `You are an expert security analyst specializing in physical security assessments.
Your task is to analyze a completed inspection checklist and identify potential physical vulnerabilities.

Focus on items with 'Deficient' or 'Critical' status, or a score of 2 or less (on a scale of 1-5).
For each identified vulnerability:
- Provide a concise name or title.
- Write a detailed description explaining the nature of the vulnerability and its potential impact.
- Categorize the vulnerability from the following options: Physical Access, Equipment Failure, Operational Weakness, Environmental Risk, Critical Entry Point, Surveillance Gap, Illumination Defect, Other.
- Assign a severity score from 1 (minor vulnerability) to 5 (critical vulnerability).

The inspection covers various modules, including but not limited to: Perimeter, Illumination, Access Control, Surveillance, Intrusion Detection, Environmental, and Operational Procedures.

---
Inspection ID: {{{inspectionId}}}

Completed Inspection Checklist:

{{#each modules}}
### Module: {{{name}}}
{{#each items}}
Item: {{{name}}}
Status: {{{status}}}
Score: {{{score}}}
Observations: {{{observations}}}
{{#if photoDataUri}}Photo: {{media url=photoDataUri}}{{/if}}
---
{{/each}}
{{/each}}

Please identify all vulnerabilities in a structured JSON array format according to the output schema.`,
});

const identifyVulnerabilitiesFlow = ai.defineFlow(
  {
    name: 'identifyVulnerabilitiesFlow',
    inputSchema: IdentifyVulnerabilitiesInputSchema,
    outputSchema: VulnerabilityIdentificationOutputSchema,
  },
  async (input) => {
    const { output } = await vulnerabilityIdentificationPrompt(input);
    return output!;
  },
);
