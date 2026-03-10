
"use client"

import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Search, 
  Filter, 
  FileText, 
  BrainCircuit, 
  Download,
  Calendar,
  MapPin,
  Clock,
  Landmark,
  Building2
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import Link from "next/link"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

const allInspections = [
  { id: "INS-742", client: "Global Data Center B", location: "Sede Norte", date: "2024-05-20", time: "14:30", inspector: "Alex R.", status: "Completada", risk: "Medio Bajo", type: "standard" },
  { id: "INS-741", client: "Banco Central - Agencia 4", location: "Matriz Quito", date: "2024-05-18", time: "09:15", inspector: "Alex R.", status: "En Análisis", risk: "Alto", type: "bank" },
  { id: "INS-740", client: "Secure Logistics Hub", location: "KM 12", date: "2024-05-15", time: "11:00", inspector: "Alex R.", status: "Borrador", risk: "Bajo", type: "standard" },
  { id: "INS-739", client: "Produbanco S.A.", location: "Agencia Amazonas", date: "2024-05-12", time: "16:45", inspector: "Sarah M.", status: "Completada", risk: "Medio Alto", type: "bank" },
  { id: "INS-738", client: "Industrial Park A", location: "Bodega 4", date: "2024-05-10", time: "08:30", inspector: "John D.", status: "Completada", risk: "Bajo", type: "standard" },
]

export default function MasterInspectionsLog() {
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-white/5 sticky top-0 bg-background/80 backdrop-blur-md z-30">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-xl font-headline font-semibold">Registro Maestro de Auditorías</h1>
          </div>
          <Button variant="outline" size="sm" className="border-white/10 text-[10px] font-bold uppercase tracking-widest">
            <Download className="mr-2 h-3.5 w-3.5" /> Exportar Log de Datos
          </Button>
        </header>
        
        <main className="flex-1 p-6 md:p-10 space-y-8 max-w-7xl mx-auto w-full">
          {/* Métricas del Log */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="glass-panel border-white/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Total Registros</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">1,284</div>
                <p className="text-[10px] text-muted-foreground mt-1">Desde el inicio de operaciones</p>
              </CardContent>
            </Card>
            <Card className="glass-panel border-white/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Últimos 30 Días</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">42</div>
                <p className="text-[10px] text-accent mt-1">+15% incremento actividad</p>
              </CardContent>
            </Card>
            <Card className="glass-panel border-white/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Cumplimiento Auditoría</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">98.2%</div>
                <p className="text-[10px] text-green-500 mt-1">Reportes finalizados a tiempo</p>
              </CardContent>
            </Card>
          </div>

          <Card className="glass-panel border-white/5 overflow-hidden">
            <CardHeader className="p-8 border-b border-white/5">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-xl font-headline font-bold">Trazabilidad Total de Inspecciones</CardTitle>
                  <CardDescription className="text-xs">Visualización cronológica de cada intervención en campo y su estado de análisis técnico.</CardDescription>
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                  <div className="relative flex-1 md:w-80">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Buscar por ID, Cliente, Inspector..." 
                      className="pl-10 bg-white/5 border-white/10 text-xs h-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <Button variant="outline" size="icon" className="border-white/10 h-10 w-10">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="border-white/5 bg-white/5 hover:bg-transparent">
                    <TableHead className="py-4 pl-8 uppercase text-[10px] font-bold tracking-widest">ID / Tipo</TableHead>
                    <TableHead className="uppercase text-[10px] font-bold tracking-widest">Cliente / Sede</TableHead>
                    <TableHead className="uppercase text-[10px] font-bold tracking-widest">Inspector</TableHead>
                    <TableHead className="uppercase text-[10px] font-bold tracking-widest">Estado</TableHead>
                    <TableHead className="uppercase text-[10px] font-bold tracking-widest">Riesgo</TableHead>
                    <TableHead className="text-right pr-8 uppercase text-[10px] font-bold tracking-widest">Acciones de Módulo</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {allInspections.filter(i => 
                    i.client.toLowerCase().includes(searchTerm.toLowerCase()) || 
                    i.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    i.inspector.toLowerCase().includes(searchTerm.toLowerCase())
                  ).map((ins) => (
                    <TableRow key={ins.id} className="border-white/5 hover:bg-white/5 transition-colors group">
                      <TableCell className="py-6 pl-8">
                        <div className="flex flex-col gap-1">
                          <span className="font-mono text-xs font-bold text-primary group-hover:scale-105 transition-transform origin-left">{ins.id}</span>
                          <div className="flex items-center gap-1.5 text-[9px] text-muted-foreground uppercase font-bold tracking-tighter">
                            {ins.type === 'bank' ? (
                              <>
                                <Landmark className="h-3 w-3 text-accent" />
                                SB-2016-940
                              </>
                            ) : (
                              <>
                                <Building2 className="h-3 w-3" />
                                Estándar
                              </>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-bold text-sm tracking-tight">{ins.client}</span>
                          <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                            <MapPin className="h-2.5 w-2.5" /> {ins.location}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">
                            {ins.inspector[0]}
                          </div>
                          <span className="text-xs font-medium">{ins.inspector}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant="secondary" 
                          className={cn(
                            "text-[9px] px-2 py-0.5 font-bold uppercase tracking-widest border",
                            ins.status === 'Completada' ? "bg-green-500/10 text-green-500 border-green-500/20" :
                            ins.status === 'En Análisis' ? "bg-accent/10 text-accent border-accent/20" :
                            "bg-muted text-muted-foreground border-transparent"
                          )}
                        >
                          {ins.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn(
                          "text-[9px] uppercase tracking-tighter font-bold",
                          ins.risk === 'Bajo' ? 'risk-badge-bajo' :
                          ins.risk === 'Alto' ? 'risk-badge-alto' :
                          'risk-badge-medio-alto'
                        )}>
                          {ins.risk}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right pr-8">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm" className="h-8 text-[9px] font-bold uppercase tracking-widest hover:bg-primary/10 hover:text-primary transition-all" asChild>
                            <Link href={`/inspections/${ins.id}/report`}>
                              <FileText className="mr-1.5 h-3.5 w-3.5" /> Campo
                            </Link>
                          </Button>
                          <Button variant="ghost" size="sm" className="h-8 text-[9px] font-bold uppercase tracking-widest hover:bg-accent/10 hover:text-accent transition-all" asChild>
                            <Link href={`/inspections/${ins.id}/analysis`}>
                              <BrainCircuit className="mr-1.5 h-3.5 w-3.5" /> Mosler
                            </Link>
                          </Button>
                        </div>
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
