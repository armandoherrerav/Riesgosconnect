
"use client"

import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Activity, 
  Search, 
  Filter, 
  ShieldAlert, 
  ArrowUpRight,
  TrendingDown,
  BrainCircuit,
  Target,
  ChevronRight,
  ShieldCheck,
  Zap,
  LayoutDashboard,
  Clock,
  ArrowRight,
  Landmark,
  Building2
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const analyzedInspections = [
  { 
    id: "INS-742", 
    client: "Global Data Center B", 
    date: "20-05-2024", 
    risk: "Medio Bajo", 
    scoreMosler: 72,
    threats: ["Intrusión", "Sabotaje"],
    status: "Mitigado",
    progress: 100,
    type: "standard"
  },
  { 
    id: "INS-741", 
    client: "Banco Central Agencia 4", 
    date: "18-05-2024", 
    risk: "Alto", 
    scoreMosler: 310,
    threats: ["Robo", "Terrorismo"],
    status: "Crítico",
    progress: 85,
    type: "bank"
  },
  { 
    id: "INS-740", 
    client: "Secure Logistics Hub", 
    date: "15-05-2024", 
    risk: "Bajo", 
    scoreMosler: 22,
    threats: ["Incendio"],
    status: "Controlado",
    progress: 100,
    type: "standard"
  },
  { 
    id: "INS-739", 
    client: "Produbanco S.A.", 
    date: "12-05-2024", 
    risk: "Medio Alto", 
    scoreMosler: 184,
    threats: ["Asalto"],
    status: "En Evaluación",
    progress: 60,
    type: "bank"
  }
]

export default function GlobalAnalysisPage() {
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-white/5 sticky top-0 bg-background/80 backdrop-blur-md z-20">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-xl font-headline font-semibold">Motor de Análisis de Riesgos</h1>
          </div>
          <Button variant="outline" size="sm" className="bg-primary/10 text-primary border-primary/20 font-bold" asChild>
            <Link href="/inspections/new">
              <BrainCircuit className="mr-2 h-4 w-4" /> Nueva Auditoría IA
            </Link>
          </Button>
        </header>
        
        <main className="flex-1 p-6 md:p-10 space-y-10 max-w-7xl mx-auto w-full">
          {/* Banner de Metodología */}
          <Card className="glass-panel border-white/10 bg-gradient-to-br from-primary/10 via-background to-accent/5 overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32 group-hover:bg-primary/20 transition-all duration-700" />
            <CardContent className="p-8 relative z-10">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
                    <ShieldCheck className="h-4 w-4" /> Metodología de 7 Pasos
                  </div>
                  <h2 className="text-3xl font-headline font-bold">Proceso Mosler Mejorado</h2>
                  <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
                    Nuestro motor procesa activos, amenazas y vulnerabilidades corporativas y bancarias (SB-940) para generar planes de acción estratégicos.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 p-2 bg-white/5 rounded-full border border-white/5">
                  {[1, 2, 3, 4, 5, 6, 7].map((s) => (
                    <div key={s} className="w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-[10px] font-bold text-primary shadow-lg shadow-primary/5">
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Riesgo Promedio", val: "Medio Alto", icon: Activity, color: "text-accent", trend: "+5% vs mes anterior", trendColor: "text-red-500" },
              { label: "Activos Críticos", val: "12", icon: Target, color: "text-white", trend: "Bajo vigilancia extrema", trendColor: "text-muted-foreground" },
              { label: "Amenazas Detectadas", val: "8", icon: ShieldAlert, color: "text-red-500", trend: "Acción inmediata requerida", trendColor: "text-red-400" },
              { label: "Efectividad Control", val: "68%", icon: Zap, color: "text-primary", trend: "En medidas de mitigación", trendColor: "text-muted-foreground" },
            ].map((stat, i) => (
              <Card key={i} className="glass-panel border-white/5 hover:border-white/10 transition-all">
                <CardHeader className="pb-2">
                  <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                    <stat.icon className="h-3 w-3" /> {stat.label}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className={cn("text-3xl font-bold tracking-tight", stat.color)}>{stat.val}</div>
                  <div className={cn("flex items-center text-[10px] mt-2 font-medium uppercase tracking-tighter", stat.trendColor)}>
                    {stat.trend}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="glass-panel border-white/5 shadow-2xl overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 p-8 border-b border-white/5">
              <div className="space-y-1">
                <CardTitle className="text-xl font-headline font-bold">Historial de Evaluaciones Técnicas</CardTitle>
                <CardDescription className="text-xs">Consolidado de riesgos estimados (ER) incluyendo auditorías especializadas SB-940.</CardDescription>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Buscar por cliente o ID..." 
                    className="pl-10 h-10 w-72 bg-muted/20 border-white/10 text-xs focus:bg-muted/30 transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button variant="outline" size="icon" className="border-white/10 h-10 w-10">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="border-white/5 hover:bg-transparent bg-white/5">
                    <TableHead className="py-4 pl-8 uppercase text-[10px] font-bold tracking-widest">Cliente / Tipo</TableHead>
                    <TableHead className="uppercase text-[10px] font-bold tracking-widest text-center">Riesgo Mosler (ER)</TableHead>
                    <TableHead className="uppercase text-[10px] font-bold tracking-widest text-center">Nivel Cualitativo</TableHead>
                    <TableHead className="uppercase text-[10px] font-bold tracking-widest text-center">Progreso Metodología</TableHead>
                    <TableHead className="uppercase text-[10px] font-bold tracking-widest text-center">Estado Operativo</TableHead>
                    <TableHead className="text-right pr-8 uppercase text-[10px] font-bold tracking-widest">Ver Análisis</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {analyzedInspections.filter(i => i.client.toLowerCase().includes(searchTerm.toLowerCase())).map((ins) => (
                    <TableRow key={ins.id} className="border-white/5 hover:bg-white/5 transition-colors group">
                      <TableCell className="py-6 pl-8">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-bold text-sm tracking-tight group-hover:text-primary transition-colors">{ins.client}</span>
                          <div className="flex items-center gap-1.5 text-[9px] text-muted-foreground font-bold uppercase tracking-tighter">
                            {ins.type === 'bank' ? (
                              <Badge variant="outline" className="h-4 px-1.5 border-accent/30 text-accent text-[8px] bg-accent/5">
                                <Landmark className="h-2 w-2 mr-1" /> SB-940
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="h-4 px-1.5 border-white/10 text-muted-foreground text-[8px]">
                                <Building2 className="h-2 w-2 mr-1" /> ESTÁNDAR
                              </Badge>
                            )}
                            <span className="font-mono">{ins.id}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge variant="secondary" className="font-mono text-xs bg-white/5 border border-white/10 px-3 py-1">
                          {ins.scoreMosler}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge variant="outline" className={cn(
                          "px-3 py-1 text-[10px] font-bold uppercase tracking-widest",
                          ins.risk === 'Bajo' ? 'risk-badge-bajo' :
                          ins.risk === 'Alto' ? 'risk-badge-alto' :
                          'risk-badge-medio-alto'
                        )}>
                          {ins.risk}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex flex-col gap-1.5 w-32 mx-auto">
                          <div className="flex justify-between text-[9px] font-bold uppercase tracking-tighter text-muted-foreground">
                            <span>Fase {Math.ceil(ins.progress / 14)}/7</span>
                            <span>{ins.progress}%</span>
                          </div>
                          <Progress value={ins.progress} className="h-1 bg-white/5" />
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-2 text-xs font-medium">
                          <div className={cn("h-2 w-2 rounded-full", ins.status === 'Crítico' ? 'bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'bg-green-500')} />
                          {ins.status}
                        </div>
                      </TableCell>
                      <TableCell className="text-right pr-8">
                        <Button variant="ghost" size="icon" className="hover:bg-primary/20 hover:text-primary transition-all" asChild>
                          <Link href={`/inspections/${ins.id}/analysis`}>
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="p-8 bg-white/5 border-t border-white/5 flex justify-center">
                <Button variant="link" className="text-xs text-muted-foreground hover:text-primary">
                  Cargar más registros de auditoría <ChevronRight className="ml-1 h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
