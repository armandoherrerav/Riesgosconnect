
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
  Target
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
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
    status: "Mitigado"
  },
  { 
    id: "INS-741", 
    client: "Central Port Terminal", 
    date: "18-05-2024", 
    risk: "Alto", 
    scoreMosler: 310,
    threats: ["Robo", "Terrorismo"],
    status: "Crítico"
  },
  { 
    id: "INS-740", 
    client: "Secure Logistics Hub", 
    date: "15-05-2024", 
    risk: "Bajo", 
    scoreMosler: 22,
    threats: ["Incendio"],
    status: "Controlado"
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
          <Button variant="outline" size="sm" className="bg-primary/10 text-primary border-primary/20">
            <BrainCircuit className="mr-2 h-4 w-4" /> Ejecutar Auditoría IA
          </Button>
        </header>
        
        <main className="flex-1 p-4 md:p-8 space-y-6">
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
                <CardDescription>Consolidado de riesgos estimados (ER) por inspección finalizada.</CardDescription>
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
                <Button variant="outline" size="sm" className="h-8 border-white/10">
                  <Filter className="h-3 w-3" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-white/5 hover:bg-transparent">
                    <TableHead>Cliente / Inspección</TableHead>
                    <TableHead>Riesgo Mosler (ER)</TableHead>
                    <TableHead>Nivel Cualitativo</TableHead>
                    <TableHead>Amenazas Principales</TableHead>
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
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="font-mono bg-white/5">
                            {ins.scoreMosler}
                          </Badge>
                        </div>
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
                        <div className="flex flex-wrap gap-1">
                          {ins.threats.map(t => (
                            <span key={t} className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded border border-primary/20">
                              {t}
                            </span>
                          ))}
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

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="glass-panel border-white/5">
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <Target className="h-4 w-4 text-primary" />
                  Distribución de Amenazas Físicas
                </CardTitle>
              </CardHeader>
              <CardContent className="h-[200px] flex items-center justify-center text-muted-foreground italic text-xs">
                Visualización de mapa térmico de amenazas disponible en versión Pro.
              </CardContent>
            </Card>
            <Card className="glass-panel border-white/5">
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4 text-accent" />
                  Alertas de Vulnerabilidad Crítica
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 space-y-1">
                  <p className="text-xs font-bold text-red-400">Punto Ciego Detectado - INS-741</p>
                  <p className="text-[10px] text-muted-foreground leading-tight">Vulnerabilidad de alta criticidad en perímetro norte.</p>
                </div>
                <div className="p-3 rounded-lg bg-orange-500/10 border border-orange-500/20 space-y-1">
                  <p className="text-xs font-bold text-orange-400">Fallo IDS Sector 4 - INS-742</p>
                  <p className="text-[10px] text-muted-foreground leading-tight">Sensores magnéticos inactivos en muelle de carga.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
