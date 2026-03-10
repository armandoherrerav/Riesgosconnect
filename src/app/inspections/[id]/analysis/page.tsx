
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
  Target,
  AlertTriangle,
  Users,
  Building2,
  Lock,
  Flame,
  Bomb,
  Wind,
  ShieldCheck,
  AlertCircle,
  Plus,
  Trash2,
  Calendar,
  Download,
  FileSearch,
  CheckCircle2,
  BarChart3,
  TrendingUp,
  MapPin,
  Info,
  Landmark
} from 'lucide-react';
import { RiskMatrix5x5 } from '@/components/analysis/risk-matrix-5x5';
import { useState, useEffect } from 'react';
import { analyzeRisk, type AnalyzeRiskOutput } from '@/ai/flows/analyze-risk';
import { generateRecommendations, type GenerateRecommendationsOutput } from '@/ai/flows/generate-recommendations';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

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
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [activeStep, setActiveStep] = useState(0);
  const [analysis, setAnalysis] = useState<AnalyzeRiskOutput | null>(null);
  const [recommendations, setRecommendations] = useState<GenerateRecommendationsOutput | null>(null);
  const [isBankAudit, setIsBankAudit] = useState(false);

  const [assets, setAssets] = useState<Asset[]>([
    { id: "a1", label: "Personas", icon: Users, desc: "Personal interno, contratistas y visitantes.", selected: true },
    { id: "a2", label: "Información", icon: FileText, desc: "Datos críticos, servidores y archivos.", selected: true },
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
  const [customAsset, setCustomAsset] = useState("");
  const [newVulnName, setNewVulnName] = useState("");

  useEffect(() => {
    async function runAnalysis() {
      try {
        // Detectar si es banco por el ID simulado o el contexto
        if (id?.toString().includes('BANK') || id?.toString().includes('741')) {
          setIsBankAudit(true);
          setThreats(prev => [...prev, { id: "t9", label: "Asalto Armado", icon: ShieldAlert, selected: true }]);
          setAssets(prev => [...prev, { id: "a5", label: "Efectivo", icon: Landmark, desc: "Bóvedas y custodia de valores.", selected: true }]);
        }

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
            description: v.name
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
    { title: "1. Activos", icon: Target, desc: "Identificación de activos críticos" },
    { title: "2. Amenazas", icon: ShieldAlert, desc: "Amenazas físicas detectadas" },
    { title: "3. Vulnerabilidades", icon: AlertCircle, desc: "Hallazgos de campo" },
    { title: "4. Controles", icon: ShieldCheck, desc: "Eficacia de medidas actuales" },
    { title: "5. Matriz 5x5", icon: Activity, desc: "Impacto vs Probabilidad" },
    { title: "6. Mosler", icon: BrainCircuit, desc: "Cálculo técnico de Riesgo" },
    { title: "7. Plan Acción", icon: Zap, desc: "Recomendaciones finales" },
  ];

  const handleToggleAsset = (id: string) => {
    setAssets(assets.map(a => a.id === id ? { ...a, selected: !a.selected } : a));
  };

  const handleAddAsset = () => {
    if (customAsset.trim()) {
      const newAsset = { id: Math.random().toString(), label: customAsset, icon: Building2, desc: "Activo personalizado añadido por el auditor.", selected: true };
      setAssets([...assets, newAsset]);
      setCustomAsset("");
      toast({ title: "Activo añadido", description: "El nuevo activo crítico ha sido registrado." });
    }
  };

  const handleToggleThreat = (id: string) => {
    setThreats(threats.map(t => t.id === id ? { ...t, selected: !t.selected } : t));
  };

  const handleAddThreat = () => {
    if (customThreat.trim()) {
      const newThreat = { id: Math.random().toString(), label: customThreat, icon: AlertTriangle, selected: true };
      setThreats([...threats, newThreat]);
      setCustomThreat("");
      toast({ title: "Amenaza añadida", description: "Se ha registrado una nueva amenaza potencial." });
    }
  };

  const handleAddManualVulnerability = () => {
    if (!newVulnName.trim() || !analysis) return;
    
    const newVuln = {
      vulnerabilityId: `manual-${Math.random().toString(36).substr(2, 9)}`,
      name: newVulnName,
      mosler: {
        F: 3, S: 3, P: 3, E: 3, A: 3, V: 3,
        I: 9, D: 9, C: 18, PR: 9, ER: 162,
        riskLevel: 'Medio Alto' as any
      },
      matrix5x5: {
        probability: 3,
        impact: 3,
        score: 9,
        riskLevel: 'Medio Alto' as any
      }
    };

    setAnalysis({
      ...analysis,
      analyzedVulnerabilities: [...analysis.analyzedVulnerabilities, newVuln as any]
    });
    setNewVulnName("");
    toast({ title: "Vulnerabilidad añadida", description: "El nuevo hallazgo ha sido integrado al análisis Mosler." });
  };

  const updateMoslerValue = (vulnId: string, key: 'F' | 'S' | 'P' | 'E' | 'A' | 'V', val: number) => {
    if (!analysis) return;
    const updated = analysis.analyzedVulnerabilities.map(v => {
      if (v.vulnerabilityId === vulnId) {
        const newMosler = { ...v.mosler, [key]: val };
        const I = newMosler.F * newMosler.S;
        const D = newMosler.P * newMosler.E;
        const C = I + D;
        const PR = newMosler.A * newMosler.V;
        const ER = C * PR;
        
        const moslerClassify = (er: number): any => {
          if (er <= 25) return 'Bajo';
          if (er <= 75) return 'Medio Bajo';
          if (er <= 200) return 'Medio Alto';
          if (er <= 400) return 'Alto';
          return 'Crítico';
        };

        return {
          ...v,
          mosler: { ...newMosler, I, D, C, PR, ER, riskLevel: moslerClassify(ER) }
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
        <div className="text-center space-y-4 px-4">
          <h2 className="text-2xl font-headline font-bold text-primary">Motor de Análisis Técnico</h2>
          <p className="text-sm text-muted-foreground animate-pulse tracking-widest uppercase">Procesando Metodología Mosler...</p>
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
              <h1 className="text-lg font-headline font-semibold flex items-center gap-2">
                {isBankAudit ? <Landmark className="h-4 w-4 text-accent" /> : <Building2 className="h-4 w-4 text-primary" />}
                {isBankAudit ? 'Análisis Especializado SB-940' : 'Análisis de Riesgos Profesionales'}
              </h1>
              <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-tighter">Certificación de Auditoría {id}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={() => router.push(`/inspections/${id}/report`)} className="border-white/10 hidden md:flex">
              <FileSearch className="mr-2 h-4 w-4" /> Inspección Campo
            </Button>
            <Button 
              size="sm" 
              onClick={() => router.push(`/inspections/${id}/analysis-report`)} 
              className="bg-primary text-primary-foreground shadow-lg shadow-primary/30 font-bold px-6 border-none"
            >
              <Download className="mr-2 h-4 w-4" />
              Generar Reporte de Análisis PDF
            </Button>
          </div>
        </header>

        <main className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto w-full">
          {/* Navegación por Pasos Metodológicos */}
          <div className="bg-card/40 border border-white/5 p-2 rounded-2xl overflow-hidden">
            <div className="flex overflow-x-auto no-scrollbar md:grid md:grid-cols-7 gap-2">
              {steps.map((step, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={cn(
                    "flex flex-col items-center gap-2 p-3 rounded-xl border transition-all relative overflow-hidden group min-w-[100px] flex-shrink-0",
                    activeStep === idx 
                      ? "bg-primary/10 border-primary text-primary shadow-lg shadow-primary/10" 
                      : "bg-white/5 border-white/5 text-muted-foreground hover:bg-white/10"
                  )}
                >
                  <step.icon className={cn("h-5 w-5", activeStep === idx ? "text-primary" : "text-muted-foreground group-hover:scale-110 transition-transform")} />
                  <span className="text-[9px] font-bold uppercase tracking-tighter text-center">{step.title.split('. ')[1]}</span>
                  {activeStep === idx && <div className="absolute bottom-0 left-0 w-full h-1 bg-primary" />}
                </button>
              ))}
            </div>
          </div>

          <div className="min-h-[500px] animate-in fade-in duration-500">
            {/* CABECERA DEL PASO ACTUAL */}
            <div className="mb-6 space-y-1">
              <h2 className="text-2xl font-headline font-bold text-foreground">{steps[activeStep].title.split('. ')[1]}</h2>
              <p className="text-sm text-muted-foreground">{steps[activeStep].desc}</p>
            </div>

            {activeStep === 0 && (
              <div className="space-y-6">
                <Card className="glass-panel border-white/5">
                  <CardContent className="p-6 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {assets.map((asset) => (
                      <div 
                        key={asset.id} 
                        onClick={() => handleToggleAsset(asset.id)}
                        className={cn(
                          "p-5 rounded-2xl border transition-all cursor-pointer space-y-3 group relative overflow-hidden",
                          asset.selected ? "bg-primary/10 border-primary/40" : "bg-white/5 border-white/5 opacity-60 hover:opacity-100"
                        )}
                      >
                        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-2", asset.selected ? "bg-primary/20 text-primary" : "bg-white/5 text-muted-foreground")}>
                          <asset.icon className="h-5 w-5" />
                        </div>
                        <h4 className="font-bold text-sm tracking-tight">{asset.label}</h4>
                        <p className="text-[10px] text-muted-foreground leading-relaxed">{asset.desc}</p>
                        <Checkbox checked={asset.selected} className="absolute top-4 right-4" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
                <div className="flex gap-4 p-6 rounded-2xl bg-white/5 border border-white/5 items-center">
                  <Input 
                    placeholder="Añadir otro activo crítico (ej: Flota Vehicular, Maquinaria...)" 
                    className="bg-transparent border-white/10"
                    value={customAsset}
                    onChange={(e) => setCustomAsset(e.target.value)}
                  />
                  <Button size="sm" onClick={handleAddAsset} className="bg-primary/20 text-primary border border-primary/20">
                    <Plus className="h-4 w-4 mr-2" /> Añadir Activo
                  </Button>
                </div>
              </div>
            )}

            {activeStep === 1 && (
              <div className="space-y-6">
                <Card className="glass-panel border-white/5">
                  <CardContent className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                    {threats.map((threat) => (
                      <div 
                        key={threat.id} 
                        onClick={() => handleToggleThreat(threat.id)}
                        className={cn(
                          "p-4 rounded-xl border flex items-center gap-3 transition-all cursor-pointer group",
                          threat.selected ? "bg-accent/10 border-accent/40" : "bg-white/5 border-white/5 opacity-60"
                        )}
                      >
                        <threat.icon className={cn("h-5 w-5", threat.selected ? "text-accent" : "text-muted-foreground")} />
                        <span className="text-xs font-semibold uppercase tracking-tighter">{threat.label}</span>
                        <Checkbox checked={threat.selected} className="ml-auto" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
                <div className="flex gap-4 p-6 rounded-2xl bg-white/5 border border-white/5 items-center">
                  <Input 
                    placeholder="Añadir amenaza personalizada (ej: Espionaje, Ciber-ataque...)" 
                    className="bg-transparent border-white/10"
                    value={customThreat}
                    onChange={(e) => setCustomThreat(e.target.value)}
                  />
                  <Button size="sm" onClick={handleAddThreat} variant="outline" className="border-accent/20 text-accent">
                    <Plus className="h-4 w-4 mr-2" /> Añadir Amenaza
                  </Button>
                </div>
              </div>
            )}

            {activeStep === 2 && (
              <Card className="glass-panel border-white/5">
                <CardHeader>
                  <CardTitle className="text-lg">Vulnerabilidades de Campo</CardTitle>
                  <CardDescription>Hallazgos detectados automáticamente desde la inspección previa.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {analysis?.analyzedVulnerabilities.map((v) => (
                    <div key={v.vulnerabilityId} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                      <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center shrink-0">
                        <ShieldAlert className="h-4 w-4 text-red-500" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm">{v.name}</h4>
                          <Badge variant="outline" className="text-[9px] uppercase">{v.mosler.riskLevel}</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">Módulo: {v.name.split(' ')[0]}</p>
                      </div>
                      <Button variant="ghost" size="icon" className="ml-auto text-muted-foreground hover:text-red-500">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <div className="flex gap-4 items-center pt-4">
                    <Input 
                      placeholder="Nombre de vulnerabilidad manual..." 
                      className="bg-muted/30 border-white/10"
                      value={newVulnName}
                      onChange={(e) => setNewVulnName(e.target.value)}
                    />
                    <Button onClick={handleAddManualVulnerability} className="bg-primary/20 text-primary border border-primary/20">
                      <Plus className="mr-2 h-4 w-4" /> Añadir Vulnerabilidad
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeStep === 4 && (
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="bg-white/5 border border-white/5 p-8 rounded-3xl">
                  <RiskMatrix5x5 probability={4} impact={4} />
                </div>
                <Card className="glass-panel border-white/5 h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-accent" /> Resumen de Severidad
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-muted-foreground">
                        <span>Probabilidad Acumulada</span>
                        <span className="text-red-500">ALTA (4/5)</span>
                      </div>
                      <Progress value={80} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-muted-foreground">
                        <span>Impacto Acumulado</span>
                        <span className="text-red-500">SEVERO (4/5)</span>
                      </div>
                      <Progress value={80} className="h-2" />
                    </div>
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
                      <p className="text-xs text-red-400 leading-relaxed font-medium">
                        La zona roja indica que el control actual es insuficiente ante la probabilidad de ocurrencia. Se requiere acción inmediata.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeStep === 5 && (
              <div className="space-y-8">
                {analysis?.analyzedVulnerabilities.map((v) => (
                  <Card key={v.vulnerabilityId} className="glass-panel border-white/5 overflow-hidden">
                    <div className="bg-primary/5 p-4 flex justify-between items-center border-b border-white/5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                          <BrainCircuit className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-bold text-lg tracking-tight">{v.name}</h4>
                          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Matriz Mosler / Evaluación ER</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-muted-foreground uppercase font-bold">Riesgo Estimado (ER)</p>
                        <span className="text-3xl font-black text-primary">{v.mosler.ER}</span>
                      </div>
                    </div>
                    <CardContent className="p-8">
                      <div className="grid md:grid-cols-3 gap-12">
                        {[
                          { label: "F (Función)", key: 'F', val: v.mosler.F, desc: "Daño a la operatividad" },
                          { label: "S (Sustitución)", key: 'S', val: v.mosler.S, desc: "Dificultad de reemplazo" },
                          { label: "P (Profundidad)", key: 'P', val: v.mosler.P, desc: "Impacto psicológico" },
                          { label: "E (Extensión)", key: 'E', val: v.mosler.E, desc: "Alcance físico" },
                          { label: "A (Agresión)", key: 'A', val: v.mosler.A, desc: "Probabilidad de ataque" },
                          { label: "V (Vulnerabilidad)", key: 'V', val: v.mosler.V, desc: "Debilidad del control" },
                        ].map((c) => (
                          <div key={c.key} className="space-y-4 group">
                            <div className="flex justify-between items-end">
                              <div className="space-y-1">
                                <span className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">{c.label}</span>
                                <p className="text-[10px] text-muted-foreground">{c.desc}</p>
                              </div>
                              <span className="text-xl font-mono font-bold text-accent">{c.val}</span>
                            </div>
                            <Slider 
                              value={[c.val]} 
                              min={1} 
                              max={5} 
                              step={1}
                              onValueChange={([val]) => updateMoslerValue(v.vulnerabilityId, c.key as any, val)}
                              className="cursor-pointer"
                            />
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-5 gap-4 pt-10 mt-10 border-t border-white/5 text-center">
                        <div className="p-3 rounded-xl bg-white/5 space-y-1">
                          <span className="text-[9px] uppercase font-bold text-muted-foreground">I (FxS)</span>
                          <p className="text-lg font-bold">{v.mosler.I}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-white/5 space-y-1">
                          <span className="text-[9px] uppercase font-bold text-muted-foreground">D (PxE)</span>
                          <p className="text-lg font-bold">{v.mosler.D}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-white/5 space-y-1">
                          <span className="text-[9px] uppercase font-bold text-muted-foreground">C (I+D)</span>
                          <p className="text-lg font-bold">{v.mosler.C}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-white/5 space-y-1">
                          <span className="text-[9px] uppercase font-bold text-muted-foreground">PR (AxV)</span>
                          <p className="text-lg font-bold">{v.mosler.PR}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-primary/20 border border-primary/30 space-y-1">
                          <span className="text-[9px] uppercase font-bold text-primary">Nivel ER</span>
                          <p className="text-lg font-black text-primary">{v.mosler.riskLevel}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {activeStep === 6 && (
              <div className="grid md:grid-cols-2 gap-6">
                {recommendations?.recommendations.map((rec, idx) => (
                  <Card key={idx} className="glass-panel border-white/5 hover:border-accent/30 transition-all group">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20 uppercase text-[9px]">{rec.strategy}</Badge>
                      <Badge variant="outline" className="text-[8px] opacity-60">PRIORIDAD: {rec.priority}</Badge>
                    </CardHeader>
                    <CardContent className="space-y-4 pt-4">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center shrink-0">
                          <Zap className="h-4 w-4 text-accent" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-bold group-hover:text-accent transition-colors">{rec.title}</h4>
                          <p className="text-xs text-muted-foreground leading-relaxed">{rec.description}</p>
                        </div>
                      </div>
                      <div className="flex justify-between items-center pt-2 border-t border-white/5">
                        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          Sugerido: 30 días
                        </div>
                        <Badge variant="ghost" className="text-[9px] bg-white/5 uppercase">Esfuerzo: {rec.estimatedEffort}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                <Button variant="outline" className="h-full border-dashed border-white/10 text-muted-foreground flex flex-col gap-2 p-8 bg-white/5">
                  <Plus className="h-6 w-6" />
                  <span className="text-xs uppercase font-bold">Añadir Recomendación Manual</span>
                </Button>
              </div>
            )}
          </div>

          {/* NAVEGACIÓN INFERIOR */}
          <div className="flex justify-between items-center pt-12 border-t border-white/5">
            <Button 
              variant="ghost" 
              onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
              disabled={activeStep === 0}
              className="text-muted-foreground"
            >
              Regresar
            </Button>
            <div className="flex gap-4">
              {activeStep < 6 ? (
                <Button onClick={() => setActiveStep(prev => Math.min(6, prev + 1))} className="px-8 bg-primary shadow-lg shadow-primary/20 border-none">
                  Siguiente Paso <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button 
                  className="bg-accent text-accent-foreground px-10 shadow-lg shadow-accent/20 font-bold border-none" 
                  onClick={() => router.push(`/inspections/${id}/analysis-report`)}
                >
                  <Download className="mr-2 h-4 w-4" /> Finalizar y Generar Reporte Técnico
                </Button>
              )}
            </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
