'use server';
/**
 * @fileOverview Genera recomendaciones de mitigación basadas en el análisis de riesgos.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendationInputSchema = z.object({
  vulnerabilities: z.array(z.object({
    name: z.string(),
    riskLevel: z.string(),
    description: z.string(),
  })),
  overallRisk: z.string(),
});

const RecommendationOutputSchema = z.object({
  recommendations: z.array(z.object({
    title: z.string(),
    description: z.string(),
    strategy: z.enum(['Mitigación', 'Transferencia', 'Aceptación', 'Evitación']),
    priority: z.enum(['Crítica', 'Alta', 'Media', 'Baja']),
    estimatedEffort: z.enum(['Alto', 'Medio', 'Bajo']),
  })),
});

export type GenerateRecommendationsInput = z.infer<typeof RecommendationInputSchema>;
export type GenerateRecommendationsOutput = z.infer<typeof RecommendationOutputSchema>;

export async function generateRecommendations(input: GenerateRecommendationsInput): Promise<GenerateRecommendationsOutput> {
  return generateRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRiskRecommendations',
  input: { schema: RecommendationInputSchema },
  output: { schema: RecommendationOutputSchema },
  prompt: `Eres un consultor de seguridad física de clase mundial.
  Basado en el nivel de riesgo global "{{{overallRisk}}}" y las siguientes vulnerabilidades:
  {{#each vulnerabilities}}
  - {{{name}}} (Riesgo: {{{riskLevel}}}): {{{description}}}
  {{/each}}

  Genera un plan de acción con recomendaciones específicas.
  Para cada una asigna:
  - Estrategia: Mitigación, Transferencia, Aceptación o Evitación.
  - Prioridad: Crítica, Alta, Media o Baja.
  - Esfuerzo estimado para la organización.`,
});

const generateRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateRecommendationsFlow',
    inputSchema: RecommendationInputSchema,
    outputSchema: RecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
