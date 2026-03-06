
'use client';

import { useParams, useRouter } from 'next/navigation';
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ShieldAlert,
  BrainCircuit,
  FileText,
  Activity,
  Zap,
  ChevronRight,
  TrendingUp,
  Target,
  AlertTriangle,
  CheckCircle2,
  Table as TableIcon,
  Users,
  Database,
  Building2,
  Lock,
  Flame,
  Bomb,
  Wind,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { RiskMatrix5x5 } from '@/components/analysis/risk-matrix-5x5';
import { useState, useEffect } from 'react';
import { analyzeRisk, type AnalyzeRiskOutput } from '@/ai/flows/analyze-risk';
import { generateRecommendations, type GenerateRecommendationsOutput } from '@/ai/flows/generate-recommendations';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';

export default function AnalysisPage() {
  const { id } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [activeStep, setActiveStep] = useState(0);
  const [analysis, setAnalysis] = useState<AnalyzeRiskOutput | null>(null);
  const [recommendations, setRecommendations] = useState<GenerateRecommendationsOutput | null>(null);

  useEffect(() => {
    async function runAnalysis() {
      try {
        const mockVulnerabilities = [
          { id: 'v1', module: 'Perímetro', score: 2, description: 'Brecha de 30cm en muro perimetral norte cerca de transformadores.', observation: 'Riesgo alto de intrusión.' },
          { id: 'v2', module: 'Control de Acceso', score: 1, description: 'Lector biométrico de puerta 4 permite acceso con bypass conocido.', observation: 'Vulnerabilidad crítica de seguridad lógica y física.' },
          { id: 'v3', module: 'Vigilancia CCTV', score: 2, description: 'Punto ciego de 5 metros en muelle de carga debido a falla de cámara 12.', observation: 'Requiere reubicación inmediata.' }
        ];

        const riskResult = await analyzeRisk({ vulnerabilities: mockVulnerabilities });
        setAnalysis(riskResult);
        
        const recResult = await generateRecommendations({
          overallRisk: riskResult.overallRiskLevel,
          vulnerabilities: riskResult.analyzedVulnerabilities.map(v => ({
            name: v.name,
            riskLevel: v.mosler.riskLevel,
            description: v.mosler.riskLevel
          }))
        });
        setRecommendations(recResult);
        
        setLoading(false);
      } catch (err) {
        console.error('Error en el análisis:', err);
        setLoading(false);
      }
    }
    runAnalysis();
  }, [id]);

  const steps = [
    { title: "1. Activos Críticos", icon: Target, description: "Personas, Información, Infraestructura" },
    { title: "2. Amenazas Físicas", icon: ShieldAlert, description: "Intrusión, Robo, Sabotaje" },
    { title: "3. Vulnerabilidades", icon: AlertCircle, description: "Checklists + Scores" },
    { title: "4. Controles", icon: ShieldCheck, description: "Eficacia de medidas" },
    { title: "5. Impacto (5x5)", icon: Activity, description: "Probabilidad × Severidad" },
    { title: "6. Matriz Mosler", icon: BrainCircuit, description: "Cálculo ER = C × PR" },
    { title: "7. Plan de Acción", icon: Zap, description: "Mitigación y Mitigación" },
  ];

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background flex-col gap-8">
        <div className="relative">
          <div className="w-24 h-24 rounded-full border-4 border-primary/20 animate-spin border-t-primary" />
          <BrainCircuit className="absolute inset-0 m-auto h-12 w-12 text-primary animate-pulse" />
        </div>
        <div className="text-center space-y-4 max-w-sm px-4">
          <h2 className="text-2xl font-headline font-bold text-primary">Motor de Análisis Connect</h2>
          <p className="text-sm text-muted-foreground animate-pulse">Procesando metodología de 7 pasos...</p>
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-white/5 bg-background/80 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <div className="flex flex-col">
              <h1 className="text-lg font-headline font-semibold">Metodología de Análisis de Riesgos</h1>
              <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-tighter">Workflow Profesional de Seguridad Física</p>
            </div>
          </div>
          <Button onClick={() => router.push(`/inspections/${id}/report`)} className="bg-accent text-accent-foreground shadow-lg shadow-accent/20">
            <FileText className="mr-2 h-4 w-4" />
            Reporte Ejecutivo
          </Button>
        </header>

        <main className="p-6 md:p-10 space-y-10 max-w-7xl mx-auto w-full">
          {/* Stepper de Metodología */}
          <div className="grid grid-cols-7 gap-2">
            {steps.map((step, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={cn(
                  "flex flex-col items-center gap-2 p-3 rounded-xl border transition-all",
                  activeStep === idx 
                    ? "bg-primary/10 border-primary text-primary shadow-lg shadow-primary/5" 
                    : "bg-white/5 border-white/5 text-muted-foreground hover:bg-white/10"
                )}
              >
                <step.icon className={cn("h-5 w-5", activeStep === idx ? "text-primary" : "text-muted-foreground")} />
                <span className="text-[9px] font-bold uppercase tracking-tighter text-center hidden md:block">{step.title}</span>
              </button>
            ))}
          </div>

          <div className="grid gap-8">
            {/* Paso 1 y 2: Activos y Amenazas */}
            {activeStep === 0 && (
              <Card className="glass-panel border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <Target className="h-5 w-5" /> 1. Identificación de Activos Críticos
                  </CardTitle>
                  <CardDescription>Definición de lo que protegemos: Personas, Información, Infraestructura y Reputación.</CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-4 gap-4">
                  {[
                    { label: "Personas", icon: Users, desc: "Personal interno, contratistas y visitantes." },
                    { label: "Información", icon: Database, desc: "Datos críticos, servidores y archivos." },
                    { label: "Infraestructura", icon: Building2, desc: "Edificios, equipos y activos físicos." },
                    { label: "Reputación", icon: ShieldCheck, desc: "Imagen corporativa y confianza." }
                  ].map((asset) => (
                    <div key={asset.label} className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2 group hover:border-primary/50 transition-colors">
                      <asset.icon className="h-6 w-6 text-primary" />
                      <h4 className="font-bold">{asset.label}</h4>
                      <p className="text-[10px] text-muted-foreground leading-tight">{asset.desc}</p>
                      <Badge variant="secondary" className="bg-primary/10 text-primary text-[9px]">Protección Crítica</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {activeStep === 1 && (
              <Card className="glass-panel border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-accent">
                    <ShieldAlert className="h-5 w-5" /> 2. Identificación de Amenazas Físicas
                  </CardTitle>
                  <CardDescription>Eventos potenciales que pueden comprometer los activos.</CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-4 gap-4">
                  {[
                    { label: "Intrusión", icon: Lock },
                    { label: "Vandalismo", icon: AlertTriangle },
                    { label: "Sabotaje", icon: Zap },
                    { label: "Incendio", icon: Flame },
                    { label: "Terrorismo", icon: Bomb },
                    { label: "Accidentes", icon: Activity },
                    { label: "Robo", icon: Target },
                    { label: "Desastres", icon: Wind }
                  ].map((threat) => (
                    <div key={threat.label} className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3 hover:bg-white/10 transition-colors cursor-pointer group">
                      <threat.icon className="h-5 w-5 text-accent" />
                      <span className="text-sm font-medium">{threat.label}</span>
                      <div className="ml-auto w-3 h-3 rounded-full border border-white/20 group-hover:bg-accent transition-colors" />
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Paso 3 y 4: Vulnerabilidades y Controles */}
            {(activeStep === 2 || activeStep === 3) && (
              <Card className="glass-panel border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-orange-500" /> 
                    {activeStep === 2 ? "3. Evaluación de Vulnerabilidades" : "4. Evaluación de Controles Existentes"}
                  </CardTitle>
                  <CardDescription>Análisis derivado automáticamente del checklist de inspección.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analysis?.analyzedVulnerabilities.map((v, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/5 flex flex-col md:flex-row justify-between gap-4">
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-primary uppercase tracking-widest">{v.mosler.vulnerabilityName || "Vulnerabilidad Detectada"}</p>
                          <p className="text-sm">{v.name}</p>
                        </div>
                        <div className="flex gap-2 items-center">
                          <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/20">Hallazgo Crítico</Badge>
                          <Badge variant="outline" className="border-red-500/20 text-red-400">Control Deficiente</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Paso 5: Matriz 5x5 */}
            {activeStep === 4 && (
              <Card className="glass-panel border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-primary" /> 5. Análisis de Impacto y Probabilidad
                  </CardTitle>
                  <CardDescription>Matriz automática basada en Probabilidad × Severidad.</CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <div className="bg-white/5 p-8 rounded-3xl border border-white/5 w-full max-w-xl">
                    <RiskMatrix5x5 probability={4} impact={4} />
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Paso 6: Matriz Mosler */}
            {activeStep === 5 && (
              <Card className="glass-panel border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-500 overflow-hidden">
                <div className="h-1.5 bg-gradient-to-r from-primary via-accent to-primary animate-gradient-x" />
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BrainCircuit className="h-5 w-5 text-accent" /> 6. Cálculo Automático Matriz Mosler
                  </CardTitle>
                  <CardDescription>Cálculo de Riesgo Estimado (ER = C × PR) para cada vulnerabilidad.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader className="bg-white/5">
                      <TableRow className="border-white/5">
                        <TableHead>Hallazgo</TableHead>
                        <TableHead className="text-center">Importancia (I)</TableHead>
                        <TableHead className="text-center">Daños (D)</TableHead>
                        <TableHead className="text-center">Criticidad (C)</TableHead>
                        <TableHead className="text-center">R. Potencial (PR)</TableHead>
                        <TableHead className="text-center font-bold">ER Final</TableHead>
                        <TableHead className="text-right">Riesgo</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {analysis?.analyzedVulnerabilities.map((v, idx) => (
                        <TableRow key={idx} className="border-white/5 hover:bg-white/5 transition-colors">
                          <TableCell className="font-bold py-4">{v.name}</TableCell>
                          <TableCell className="text-center font-mono text-xs">{v.mosler.I}</TableCell>
                          <TableCell className="text-center font-mono text-xs">{v.mosler.D}</TableCell>
                          <TableCell className="text-center font-mono text-xs">{v.mosler.C}</TableCell>
                          <TableCell className="text-center font-mono text-xs">{v.mosler.PR}</TableCell>
                          <TableCell className="text-center font-bold text-primary">{v.mosler.ER}</TableCell>
                          <TableCell className="text-right">
                            <Badge className={cn(
                              "text-[10px]",
                              v.mosler.riskLevel === 'Crítico' ? 'bg-red-600' : 'bg-orange-500'
                            )}>
                              {v.mosler.riskLevel}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )}

            {/* Paso 7: Plan de Acción */}
            {activeStep === 6 && (
              <Card className="glass-panel border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-accent" /> 7. Recomendaciones y Plan de Acción
                  </CardTitle>
                  <CardDescription>Estrategias de mitigación priorizadas por severidad.</CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-4">
                  {recommendations?.recommendations.map((rec, idx) => (
                    <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-4 hover:border-primary/40 transition-all">
                      <div className="flex justify-between items-start">
                        <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/20">
                          {rec.strategy}
                        </Badge>
                        <Badge variant="outline" className="text-[9px] border-white/10 uppercase">
                          Esfuerzo: {rec.estimatedEffort}
                        </Badge>
                      </div>
                      <h4 className="font-bold text-lg">{rec.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{rec.description}</p>
                      <div className="flex items-center gap-2 pt-2 border-t border-white/5 text-[10px] text-muted-foreground">
                        <Calendar className="h-3 w-3" /> Sugerido: Inmediato
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>

          <div className="flex justify-between items-center">
            <Button 
              variant="outline" 
              onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
              disabled={activeStep === 0}
              className="border-white/10"
            >
              Paso Anterior
            </Button>
            <div className="flex items-center gap-1">
              {steps.map((_, idx) => (
                <div key={idx} className={cn(
                  "h-1.5 w-8 rounded-full transition-all",
                  activeStep === idx ? "bg-primary" : activeStep > idx ? "bg-primary/30" : "bg-white/10"
                )} />
              ))}
            </div>
            {activeStep < 6 ? (
              <Button onClick={() => setActiveStep(prev => Math.min(6, prev + 1))}>
                Siguiente Paso <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button className="bg-accent text-accent-foreground" onClick={() => router.push(`/inspections/${id}/report`)}>
                Generar Reporte Final
              </Button>
            )}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
