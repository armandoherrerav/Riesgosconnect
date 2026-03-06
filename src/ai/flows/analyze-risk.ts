'use server';
/**
 * @fileOverview Un flujo de Genkit para analizar y clasificar el riesgo basado en la metodología Mosler y 5x5.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RiskLevelSchema = z.enum(['Bajo', 'Medio Bajo', 'Medio Alto', 'Alto', 'Crítico']).describe('El nivel de riesgo calculado.');

const VulnerabilityInputSchema = z.object({
  id: z.string().describe('ID de la vulnerabilidad.'),
  description: z.string().describe('Descripción detallada.'),
  module: z.string().describe('Módulo de origen.'),
  score: z.number().int().min(1).max(5).describe('Puntaje inicial del checklist.'),
  observation: z.string().optional().describe('Observaciones del inspector.'),
});

const MoslerAnalysisSchema = z.object({
  F: z.number().int().min(1).max(5).describe('Función (F): Consecuencias en la actividad.'),
  S: z.number().int().min(1).max(5).describe('Sustitución (S): Dificultad para reponer.'),
  P: z.number().int().min(1).max(5).describe('Profundidad (P): Perturbación y daño psicológico.'),
  E: z.number().int().min(1).max(5).describe('Extensión (E): Alcance de los daños.'),
  A: z.number().int().min(1).max(5).describe('Agresión (A): Probabilidad de que ocurra.'),
  V: z.number().int().min(1).max(5).describe('Vulnerabilidad (V): Facilidad de agresión.'),
  I: z.number().describe('Importancia (I = F * S)'),
  D: z.number().describe('Daños (D = P * E)'),
  C: z.number().describe('Criticidad (C = I + D)'),
  PR: z.number().describe('Riesgo Potencial (PR = A * V)'),
  ER: z.number().describe('Riesgo Estimado (ER = C * PR)'),
  riskLevel: RiskLevelSchema,
});

const FiveByFiveAnalysisSchema = z.object({
  probability: z.number().int().min(1).max(5),
  impact: z.number().int().min(1).max(5),
  score: z.number(),
  riskLevel: RiskLevelSchema,
});

const AnalyzedVulnerabilitySchema = z.object({
  vulnerabilityId: z.string(),
  name: z.string(),
  mosler: MoslerAnalysisSchema,
  matrix5x5: FiveByFiveAnalysisSchema,
});

export const AnalyzeRiskInputSchema = z.object({
  vulnerabilities: z.array(VulnerabilityInputSchema),
});
export type AnalyzeRiskInput = z.infer<typeof AnalyzeRiskInputSchema>;

export const AnalyzeRiskOutputSchema = z.object({
  overallRiskLevel: RiskLevelSchema,
  analyzedVulnerabilities: z.array(AnalyzedVulnerabilitySchema),
});
export type AnalyzeRiskOutput = z.infer<typeof AnalyzeRiskOutputSchema>;

export async function analyzeRisk(input: AnalyzeRiskInput): Promise<AnalyzeRiskOutput> {
  return analyzeRiskFlow(input);
}

const moslerClassify = (er: number): z.infer<typeof RiskLevelSchema> => {
  if (er <= 25) return 'Bajo';
  if (er <= 75) return 'Medio Bajo';
  if (er <= 200) return 'Medio Alto';
  if (er <= 400) return 'Alto';
  return 'Crítico';
};

const matrix5x5Classify = (score: number): z.infer<typeof RiskLevelSchema> => {
  if (score <= 4) return 'Bajo';
  if (score <= 9) return 'Medio Bajo';
  if (score <= 15) return 'Medio Alto';
  if (score <= 20) return 'Alto';
  return 'Crítico';
};

const riskAnalysisPrompt = ai.definePrompt({
  name: 'riskAnalysisPrompt',
  input: { schema: VulnerabilityInputSchema },
  output: { 
    schema: z.object({
      F: z.number().int().min(1).max(5),
      S: z.number().int().min(1).max(5),
      P: z.number().int().min(1).max(5),
      E: z.number().int().min(1).max(5),
      A: z.number().int().min(1).max(5),
      V: z.number().int().min(1).max(5),
      prob5x5: z.number().int().min(1).max(5),
      imp5x5: z.number().int().min(1).max(5),
      vulnerabilityName: z.string(),
    })
  },
  prompt: `Eres un experto en seguridad física. Analiza esta vulnerabilidad para el cálculo de Matriz Mosler y Matriz 5x5.
  
  Vulnerabilidad: {{{description}}}
  Módulo: {{{module}}}
  Score inicial (1-5): {{{score}}}
  Observación: {{{observation}}}

  Asigna valores de 1 a 5 para:
  - F (Función): Daño a la operatividad.
  - S (Sustitución): Dificultad de reemplazo.
  - P (Profundidad): Perturbación a la imagen o psicología.
  - E (Extensión): Alcance geográfico/físico del daño.
  - A (Agresión): Probabilidad de ataque.
  - V (Vulnerabilidad): Debilidad del control actual.
  
  Para la Matriz 5x5:
  - Probabilidad de ocurrencia.
  - Impacto en el activo.

  Provee un nombre corto y técnico para esta vulnerabilidad.`,
});

const analyzeRiskFlow = ai.defineFlow(
  {
    name: 'analyzeRiskFlow',
    inputSchema: AnalyzeRiskInputSchema,
    outputSchema: AnalyzeRiskOutputSchema,
  },
  async (input) => {
    const analyzedVulnerabilities: any[] = [];
    let maxER = 0;

    for (const v of input.vulnerabilities) {
      const { output } = await riskAnalysisPrompt(v);
      if (!output) continue;

      const I = output.F * output.S;
      const D = output.P * output.E;
      const C = I + D;
      const PR = output.A * output.V;
      const ER = C * PR;

      const score5x5 = output.prob5x5 * output.imp5x5;

      if (ER > maxER) maxER = ER;

      analyzedVulnerabilities.push({
        vulnerabilityId: v.id,
        name: output.vulnerabilityName,
        mosler: {
          ...output,
          I, D, C, PR, ER,
          riskLevel: moslerClassify(ER)
        },
        matrix5x5: {
          probability: output.prob5x5,
          impact: output.imp5x5,
          score: score5x5,
          riskLevel: matrix5x5Classify(score5x5)
        }
      });
    }

    return {
      overallRiskLevel: moslerClassify(maxER),
      analyzedVulnerabilities,
    };
  }
);
