
'use client';

import { useParams, useRouter } from 'next/navigation';
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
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
  AlertCircle,
  Plus,
  Trash2,
  Calendar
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

interface Asset {
  id: string;
  label: string;
  icon: any;
  desc: string;
  selected: boolean;
}

interface Threat {
  id: string;
  label: string;
  icon: any;
  selected: boolean;
}

export default function AnalysisPage() {
  const { id } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [activeStep, setActiveStep] = useState(0);
  const [analysis, setAnalysis] = useState<AnalyzeRiskOutput | null>(null);
  const [recommendations, setRecommendations] = useState<GenerateRecommendationsOutput | null>(null);

  // Estados interactivos para el inspector
  const [assets, setAssets] = useState<Asset[]>([
    { id: "a1", label: "Personas", icon: Users, desc: "Personal interno, contratistas y visitantes.", selected: true },
    { id: "a2", label: "Información", icon: Database, desc: "Datos críticos, servidores y archivos.", selected: true },
    { id: "a3", label: "Infraestructura", icon: Building2, desc: "Edificios, equipos y activos físicos.", selected: true },
    { id: "a4", label: "Reputación", icon: ShieldCheck, desc: "Imagen corporativa y confianza.", selected: true }
  ]);

  const [threats, setThreats] = useState<Threat[]>([
    { id: "t1", label: "Intrusión", icon: Lock, selected: true },
    { id: "t2", label: "Vandalismo", icon: AlertTriangle, selected: false },
    { id: "t3", label: "Sabotaje", icon: Zap, selected: true },
    { id: "t4", label: "Incendio", icon: Flame, selected: false },
    { id: "t5", label: "Terrorismo", icon: Bomb, selected: false },
    { id: "t6", label: "Accidentes", icon: Activity, selected: false },
    { id: "t7", label: "Robo", icon: Target, selected: true },
    { id: "t8", label: "Desastres", icon: Wind, selected: false }
  ]);

  const [customThreat, setCustomThreat] = useState("");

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

  const handleToggleAsset = (id: string) => {
    setAssets(assets.map(a => a.id === id ? { ...a, selected: !a.selected } : a));
  };

  const handleToggleThreat = (id: string) => {
    setThreats(threats.map(t => t.id === id ? { ...t, selected: !t.selected } : t));
  };

  const handleAddThreat = () => {
    if (customThreat.trim()) {
      const newThreat = { id: Math.random().toString(), label: customThreat, icon: AlertTriangle, selected: true };
      setThreats([...threats, newThreat]);
      setCustomThreat("");
    }
  };

  const updateMoslerValue = (vulnId: string, key: 'F' | 'S' | 'P' | 'E' | 'A' | 'V', val: number) => {
    if (!analysis) return;
    const updated = analysis.analyzedVulnerabilities.map(v => {
      if (v.vulnerabilityId === vulnId) {
        const newMosler = { ...v.mosler, [key]: val };
        // Recalcular
        const I = newMosler.F * newMosler.S;
        const D = newMosler.P * newMosler.E;
        const C = I + D;
        const PR = newMosler.A * newMosler.V;
        const ER = C * PR;
        
        return {
          ...v,
          mosler: { ...newMosler, I, D, C, PR, ER }
        };
      }
      return v;
    });
    setAnalysis({ ...analysis, analyzedVulnerabilities: updated });
  };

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
              <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-tighter">Inspector: Alex Rodriguez</p>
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
            {/* Paso 1: Activos */}
            {activeStep === 0 && (
              <Card className="glass-panel border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <Target className="h-5 w-5" /> 1. Activos Críticos a Proteger
                  </CardTitle>
                  <CardDescription>Seleccione los activos que forman parte del inventario crítico para esta inspección.</CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-4 gap-4">
                  {assets.map((asset) => (
                    <div 
                      key={asset.id} 
                      onClick={() => handleToggleAsset(asset.id)}
                      className={cn(
                        "p-4 rounded-xl border transition-all cursor-pointer space-y-2 group",
                        asset.selected ? "bg-primary/10 border-primary/50" : "bg-white/5 border-white/5 opacity-60"
                      )}
                    >
                      <asset.icon className={cn("h-6 w-6", asset.selected ? "text-primary" : "text-muted-foreground")} />
                      <h4 className="font-bold">{asset.label}</h4>
                      <p className="text-[10px] text-muted-foreground leading-tight">{asset.desc}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Checkbox checked={asset.selected} />
                        <span className="text-[9px] uppercase font-bold tracking-widest">Incluir</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Paso 2: Amenazas */}
            {activeStep === 1 && (
              <Card className="glass-panel border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-accent">
                    <ShieldAlert className="h-5 w-5" /> 2. Identificación de Amenazas Físicas
                  </CardTitle>
                  <CardDescription>Marque las amenazas latentes para la instalación.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {threats.map((threat) => (
                      <div 
                        key={threat.id} 
                        onClick={() => handleToggleThreat(threat.id)}
                        className={cn(
                          "p-4 rounded-xl border flex items-center gap-3 transition-all cursor-pointer group",
                          threat.selected ? "bg-accent/10 border-accent/50" : "bg-white/5 border-white/5 opacity-60"
                        )}
                      >
                        <threat.icon className={cn("h-5 w-5", threat.selected ? "text-accent" : "text-muted-foreground")} />
                        <span className="text-sm font-medium">{threat.label}</span>
                        <Checkbox checked={threat.selected} className="ml-auto" />
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                    <Input 
                      placeholder="Añadir otra amenaza..." 
                      className="bg-transparent border-white/20"
                      value={customThreat}
                      onChange={(e) => setCustomThreat(e.target.value)}
                    />
                    <Button variant="outline" size="sm" onClick={handleAddThreat}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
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
                  <CardDescription>Resultados automáticos de su checklist. Puede añadir vulnerabilidades manuales aquí.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {analysis?.analyzedVulnerabilities.map((v, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-3">
                      <div className="flex flex-col md:flex-row justify-between gap-4">
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-primary uppercase tracking-widest">{v.mosler.vulnerabilityName || "Hallazgo"}</p>
                          <p className="text-sm">{v.name}</p>
                        </div>
                        <div className="flex gap-2 items-center">
                          <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/20">Crítico</Badge>
                          <Button variant="ghost" size="icon" className="text-muted-foreground">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="w-full border-dashed border-white/20 hover:bg-white/5">
                    <Plus className="mr-2 h-4 w-4" /> Añadir Vulnerabilidad Manual
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Paso 5: Matriz 5x5 */}
            {activeStep === 4 && (
              <Card className="glass-panel border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-primary" /> 5. Probabilidad e Impacto
                  </CardTitle>
                  <CardDescription>Ajuste la posición del riesgo en la matriz para cada vulnerabilidad.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-8">
                  <div className="bg-white/5 p-8 rounded-3xl border border-white/5 w-full max-w-xl">
                    <RiskMatrix5x5 probability={analysis?.analyzedVulnerabilities[0]?.matrix5x5.probability || 3} impact={analysis?.analyzedVulnerabilities[0]?.matrix5x5.impact || 3} />
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Paso 6: Matriz Mosler Interactiva */}
            {activeStep === 5 && (
              <Card className="glass-panel border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BrainCircuit className="h-5 w-5 text-accent" /> 6. Ajuste de Coeficientes Mosler
                  </CardTitle>
                  <CardDescription>Ajuste manualmente los factores F, S, P, E, A, V para calibrar el Riesgo Estimado (ER).</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {analysis?.analyzedVulnerabilities.map((v) => (
                    <div key={v.vulnerabilityId} className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-6">
                      <div className="flex justify-between items-center border-b border-white/5 pb-4">
                        <h4 className="font-bold text-primary">{v.name}</h4>
                        <Badge variant="secondary" className="bg-primary/20 text-primary">ER: {v.mosler.ER}</Badge>
                      </div>
                      
                      <div className="grid md:grid-cols-3 gap-8">
                        {/* Coeficientes F, S, P, E, A, V */}
                        {[
                          { label: "F (Función)", key: 'F', val: v.mosler.F },
                          { label: "S (Sustitución)", key: 'S', val: v.mosler.S },
                          { label: "P (Profundidad)", key: 'P', val: v.mosler.P },
                          { label: "E (Extensión)", key: 'E', val: v.mosler.E },
                          { label: "A (Agresión)", key: 'A', val: v.mosler.A },
                          { label: "V (Vulnerabilidad)", key: 'V', val: v.mosler.V },
                        ].map((c) => (
                          <div key={c.key} className="space-y-3">
                            <div className="flex justify-between text-[10px] uppercase font-bold text-muted-foreground">
                              <span>{c.label}</span>
                              <span className="text-accent">{c.val}</span>
                            </div>
                            <Slider 
                              value={[c.val]} 
                              min={1} 
                              max={5} 
                              step={1}
                              onValueChange={([val]) => updateMoslerValue(v.vulnerabilityId, c.key as any, val)}
                            />
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-5 gap-2 pt-4 text-center border-t border-white/5">
                        <div className="flex flex-col">
                          <span className="text-[9px] text-muted-foreground font-bold">I (F×S)</span>
                          <span className="text-sm font-mono">{v.mosler.I}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[9px] text-muted-foreground font-bold">D (P×E)</span>
                          <span className="text-sm font-mono">{v.mosler.D}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[9px] text-muted-foreground font-bold">C (I+D)</span>
                          <span className="text-sm font-mono">{v.mosler.C}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[9px] text-muted-foreground font-bold">PR (A×V)</span>
                          <span className="text-sm font-mono">{v.mosler.PR}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[9px] text-muted-foreground font-bold">ER Final</span>
                          <span className="text-lg font-bold text-primary">{v.mosler.ER}</span>
                        </div>
                      </div>
                    </div>
                  ))}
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
                  <CardDescription>Estrategias de mitigación priorizadas. Puede editar o añadir acciones.</CardDescription>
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
                  <Button variant="outline" className="h-full border-dashed border-white/20 min-h-[150px]">
                    <Plus className="mr-2 h-4 w-4" /> Añadir Acción Manual
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="flex justify-between items-center pt-8">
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
