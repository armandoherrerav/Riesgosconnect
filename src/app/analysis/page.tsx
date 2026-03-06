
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
  Zap
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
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
    progress: 100
  },
  { 
    id: "INS-741", 
    client: "Central Port Terminal", 
    date: "18-05-2024", 
    risk: "Alto", 
    scoreMosler: 310,
    threats: ["Robo", "Terrorismo"],
    status: "Crítico",
    progress: 85
  },
  { 
    id: "INS-740", 
    client: "Secure Logistics Hub", 
    date: "15-05-2024", 
    risk: "Bajo", 
    scoreMosler: 22,
    threats: ["Incendio"],
    status: "Controlado",
    progress: 100
  }
]

export default function GlobalAnalysisPage() {
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-4 border-b border-white/5 sticky top-0 bg-background/80 backdrop-blur-md z-20">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-xl font-headline font-semibold">Motor de Análisis de Riesgos</h1>
          </div>
          <Button variant="outline" size="sm" className="bg-primary/10 text-primary border-primary/20" asChild>
            <Link href="/inspections/new">
              <BrainCircuit className="mr-2 h-4 w-4" /> Nueva Auditoría IA
            </Link>
          </Button>
        </header>
        
        <main className="flex-1 p-4 md:p-8 space-y-8">
          {/* Banner de Metodología */}
          <Card className="glass-panel border-white/5 bg-gradient-to-r from-primary/5 to-accent/5 overflow-hidden">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2">
                  <h2 className="text-2xl font-headline font-bold">Metodología de 7 Pasos</h2>
                  <p className="text-sm text-muted-foreground max-w-xl">
                    Nuestro motor procesa activos, amenazas y vulnerabilidades mediante la Matriz Mosler mejorada para generar planes de acción estratégicos (Mitigación, Transferencia, Aceptación, Evitación).
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5, 6, 7].map((s) => (
                    <div key={s} className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-[10px] font-bold text-primary">
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="glass-panel border-white/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium text-muted-foreground uppercase">Riesgo Promedio</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-accent">Medio Alto</div>
                <div className="flex items-center text-xs text-red-500 mt-1">
                  <TrendingDown className="h-3 w-3 mr-1" />
                  +5% vs mes anterior
                </div>
              </CardContent>
            </Card>
            <Card className="glass-panel border-white/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium text-muted-foreground uppercase">Activos Críticos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <div className="text-xs text-muted-foreground mt-1">Bajo vigilancia extrema</div>
              </CardContent>
            </Card>
            <Card className="glass-panel border-white/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium text-muted-foreground uppercase">Amenazas Detectadas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-500">8</div>
                <div className="text-xs text-muted-foreground mt-1">Requieren acción inmediata</div>
              </CardContent>
            </Card>
            <Card className="glass-panel border-white/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium text-muted-foreground uppercase">Efectividad Control</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">68%</div>
                <div className="text-xs text-muted-foreground mt-1">En medidas de mitigación</div>
              </CardContent>
            </Card>
          </div>

          <Card className="glass-panel border-white/5">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <div>
                <CardTitle>Historial de Evaluaciones Mosler</CardTitle>
                <CardDescription>Consolidado de riesgos estimados (ER) siguiendo el flujo de 7 pasos.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Filtrar por cliente..." 
                    className="pl-8 h-8 w-64 bg-muted/30 border-white/10 text-xs"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-white/5 hover:bg-transparent">
                    <TableHead>Cliente / Inspección</TableHead>
                    <TableHead>Riesgo Mosler (ER)</TableHead>
                    <TableHead>Nivel Cualitativo</TableHead>
                    <TableHead>Estado Metodología</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Análisis</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {analyzedInspections.filter(i => i.client.toLowerCase().includes(searchTerm.toLowerCase())).map((ins) => (
                    <TableRow key={ins.id} className="border-white/5 hover:bg-white/5 transition-colors">
                      <TableCell className="py-4">
                        <div className="flex flex-col">
                          <span className="font-bold">{ins.client}</span>
                          <span className="text-xs text-muted-foreground font-mono">{ins.id}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="font-mono bg-white/5">
                          {ins.scoreMosler}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={
                          ins.risk === 'Bajo' ? 'risk-badge-bajo' :
                          ins.risk === 'Alto' ? 'risk-badge-alto' :
                          'risk-badge-medio-alto'
                        }>
                          {ins.risk}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1 w-32">
                          <div className="flex justify-between text-[9px] font-bold uppercase tracking-tighter">
                            <span>Fase {Math.ceil(ins.progress / 14)}/7</span>
                            <span>{ins.progress}%</span>
                          </div>
                          <Progress value={ins.progress} className="h-1" />
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-xs">
                          <div className={`h-2 w-2 rounded-full ${ins.status === 'Crítico' ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`} />
                          {ins.status}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/inspections/${ins.id}/analysis`}>
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
