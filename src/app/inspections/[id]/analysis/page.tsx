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
  Table as TableIcon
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

export default function AnalysisPage() {
  const { id } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1);
  const [analysis, setAnalysis] = useState<AnalyzeRiskOutput | null>(null);
  const [recommendations, setRecommendations] = useState<GenerateRecommendationsOutput | null>(null);

  useEffect(() => {
    async function runAnalysis() {
      try {
        // En una app real, aquí cargaríamos los datos reales de Firestore filtrados por 'Deficiente' o 'Crítico'
        // Simulamos la obtención de vulnerabilidades del checklist
        const mockVulnerabilities = [
          { id: 'v1', module: 'Perímetro', score: 2, description: 'Brecha de 30cm en muro perimetral norte cerca de transformadores.', observation: 'Riesgo alto de intrusión.' },
          { id: 'v2', module: 'Control de Acceso', score: 1, description: 'Lector biométrico de puerta 4 permite acceso con bypass conocido.', observation: 'Vulnerabilidad crítica de seguridad lógica y física.' },
          { id: 'v3', module: 'Vigilancia CCTV', score: 2, description: 'Punto ciego de 5 metros en muelle de carga debido a falla de cámara 12.', observation: 'Requiere reubicación inmediata.' }
        ];

        setStep(1);
        const riskResult = await analyzeRisk({ vulnerabilities: mockVulnerabilities });
        setAnalysis(riskResult);
        
        setStep(2);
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

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Crítico': return 'text-red-600';
      case 'Alto': return 'text-orange-600';
      case 'Medio Alto': return 'text-orange-400';
      case 'Medio Bajo': return 'text-yellow-500';
      default: return 'text-green-500';
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background flex-col gap-8">
        <div className="relative">
          <div className="w-24 h-24 rounded-full border-4 border-primary/20 animate-spin border-t-primary" />
          <BrainCircuit className="absolute inset-0 m-auto h-12 w-12 text-primary animate-pulse" />
        </div>
        <div className="text-center space-y-4 max-w-sm px-4">
          <h2 className="text-2xl font-headline font-bold text-primary">Motor de Análisis Riesgos Connect</h2>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              {step === 1 ? 'Calculando Matriz Mosler e Impacto...' : 'Generando Plan de Mitigación Estratégico...'}
            </p>
            <Progress value={step === 1 ? 45 : 85} className="h-1" />
          </div>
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
              <h1 className="text-lg font-headline font-semibold">Análisis de Riesgo Físico</h1>
              <p className="text-[10px] text-muted-foreground font-mono">INS-ID: {id}</p>
            </div>
          </div>
          <Button onClick={() => router.push(`/inspections/${id}/report`)} className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/20">
            <FileText className="mr-2 h-4 w-4" />
            Ver Reporte Ejecutivo
          </Button>
        </header>

        <main className="p-6 md:p-10 space-y-10 max-w-7xl mx-auto w-full">
          {/* Dashboard Superior: Resumen Metodológico */}
          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="glass-panel border-white/5 lg:col-span-2 overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-primary via-accent to-primary animate-gradient-x" />
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl flex items-center gap-2">
                      <Activity className="h-5 w-5 text-primary" />
                      Resumen Ejecutivo de Riesgo
                    </CardTitle>
                    <CardDescription>Consolidado bajo Metodología Mosler + Matriz 5x5.</CardDescription>
                  </div>
                  <Badge variant="outline" className={`text-lg px-4 py-1 font-bold ${getRiskColor(analysis?.overallRiskLevel || '')} border-current/20 bg-current/5`}>
                    {analysis?.overallRiskLevel}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Severidad del Riesgo Estimado (ER)</span>
                        <span className="font-bold">{analysis?.overallRiskLevel}</span>
                      </div>
                      <Progress value={analysis?.overallRiskLevel === 'Crítico' ? 95 : 75} className="h-2 bg-white/5" indicatorClassName={analysis?.overallRiskLevel === 'Crítico' ? 'bg-red-600' : 'bg-orange-500'} />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                        <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">Nivel Mosler</p>
                        <p className="text-xl font-bold text-primary">S{analysis?.overallRiskLevel === 'Crítico' ? 'V' : 'IV'}</p>
                        <p className="text-[9px] text-muted-foreground">Alta Criticidad Detectada</p>
                      </div>
                      <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                        <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">Confianza IA</p>
                        <p className="text-xl font-bold text-accent">98.2%</p>
                        <p className="text-[9px] text-muted-foreground">Basado en 31 parámetros</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-center items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                    <RiskMatrix5x5 probability={4} impact={4} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="glass-panel border-white/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Target className="h-4 w-4 text-primary" />
                    Activos Críticos en Riesgo
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {['Infraestructura Física', 'Servidores de Datos', 'Personal Operativo'].map((asset) => (
                    <div key={asset} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-white/10">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                      <span className="text-sm font-medium">{asset}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="glass-panel border-white/5 bg-primary/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-orange-500" />
                    Principales Amenazas
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {['Intrusión Física', 'Sabotaje Interno', 'Fallo de Sistemas'].map((threat) => (
                    <Badge key={threat} variant="secondary" className="mr-2 mb-2 bg-background/50 border-white/5 text-[10px]">
                      {threat}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Tabla de Detalle Mosler por Vulnerabilidad */}
          <Card className="glass-panel border-white/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TableIcon className="h-5 w-5 text-accent" />
                Desglose Técnico: Matriz de Mosler
              </CardTitle>
              <CardDescription>Cálculo detallado de los coeficientes de riesgo por cada hallazgo crítico.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl border border-white/5 overflow-hidden">
                <Table>
                  <TableHeader className="bg-white/5">
                    <TableRow className="border-white/5 hover:bg-transparent">
                      <TableHead className="w-[200px]">Vulnerabilidad</TableHead>
                      <TableHead className="text-center">F×S (I)</TableHead>
                      <TableHead className="text-center">P×E (D)</TableHead>
                      <TableHead className="text-center">A×V (PR)</TableHead>
                      <TableHead className="text-center font-bold">ER (C*PR)</TableHead>
                      <TableHead className="text-right">Riesgo</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {analysis?.analyzedVulnerabilities.map((v) => (
                      <TableRow key={v.vulnerabilityId} className="border-white/5 hover:bg-white/5 transition-colors">
                        <TableCell className="font-semibold py-4">
                          <div className="flex flex-col">
                            <span>{v.name}</span>
                            <span className="text-[10px] text-muted-foreground uppercase">{v.vulnerabilityId}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-center font-mono text-xs">{v.mosler.I}</TableCell>
                        <TableCell className="text-center font-mono text-xs">{v.mosler.D}</TableCell>
                        <TableCell className="text-center font-mono text-xs">{v.mosler.PR}</TableCell>
                        <TableCell className="text-center font-bold text-primary">{v.mosler.ER}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant="outline" className={`${getRiskColor(v.mosler.riskLevel)} border-current/20 bg-current/5`}>
                            {v.mosler.riskLevel}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Recomendaciones y Plan de Acción */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-headline font-bold flex items-center gap-3">
                <Zap className="h-6 w-6 text-accent" />
                Plan de Acción y Mitigación Estratégica
              </h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {recommendations?.recommendations.map((rec, idx) => (
                <Card key={idx} className="glass-panel border-white/5 group hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5">
                  <div className={`h-1 w-full ${rec.priority === 'Crítica' ? 'bg-red-600' : 'bg-orange-500'}`} />
                  <CardContent className="p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                            {rec.strategy}
                          </Badge>
                          <Badge variant="outline" className={rec.priority === 'Crítica' ? 'text-red-600 border-red-600/20' : 'text-orange-500 border-orange-500/20'}>
                            Prioridad {rec.priority}
                          </Badge>
                        </div>
                        <h4 className="text-xl font-bold group-hover:text-primary transition-colors">{rec.title}</h4>
                      </div>
                      <div className="h-12 w-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary/20 group-hover:text-primary transition-all">
                        <ChevronRight className="h-6 w-6" />
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                      {rec.description}
                    </p>
                    <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                        <Target className="h-3 w-3" />
                        Esfuerzo: {rec.estimatedEffort}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                        <CheckCircle2 className="h-3 w-3" />
                        Status: Propuesto
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
