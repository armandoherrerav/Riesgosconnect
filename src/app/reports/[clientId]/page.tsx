
"use client"

import { useParams } from "next/navigation"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  ChevronLeft, 
  History, 
  ShieldCheck, 
  ShieldAlert, 
  ArrowUpRight,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  XCircle,
  FileDown
} from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default function ClientReportsDetail() {
  const { clientId } = useParams()

  const inspections = [
    { id: "INS-742", date: "20-05-2024", risk: "Medio Bajo", corrected: 3, pending: 1, auditor: "Alex R.", status: "Actual" },
    { id: "INS-610", date: "15-11-2023", risk: "Alto", corrected: 2, pending: 4, auditor: "John D.", status: "Histórico" },
    { id: "INS-420", date: "10-05-2023", risk: "Medio Alto", corrected: 5, pending: 0, auditor: "Alex R.", status: "Histórico" },
  ]

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-4 border-b border-white/5 sticky top-0 bg-background/80 backdrop-blur-md z-20">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/reports"><ChevronLeft className="h-5 w-5" /></Link>
            </Button>
            <h1 className="text-xl font-headline font-semibold">Historial: Global Data Center B</h1>
          </div>
          <Button size="sm" className="bg-accent text-accent-foreground">
            <FileDown className="mr-2 h-4 w-4" /> Consolidado Anual
          </Button>
        </header>

        <main className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto w-full">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="glass-panel border-white/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase">Ciclo de Revisión</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold flex items-center gap-2">
                  <History className="h-5 w-5 text-primary" />
                  Semestral
                </div>
                <p className="text-xs text-green-500 mt-1 flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" />
                  Próxima revisión en 184 días
                </p>
              </CardContent>
            </Card>

            <Card className="glass-panel border-white/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase">Tasa de Mitigación</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-accent" />
                  75%
                </div>
                <p className="text-xs text-muted-foreground mt-1">+15% respecto al ciclo anterior</p>
              </CardContent>
            </Card>

            <Card className="glass-panel border-white/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase">Estado de Cumplimiento</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  Certificado
                </div>
                <p className="text-xs text-muted-foreground mt-1">Cumple con ISO 27001 (Física)</p>
              </CardContent>
            </Card>
          </div>

          <Card className="glass-panel border-white/5">
            <CardHeader>
              <CardTitle>Cronología de Inspecciones y Verificación</CardTitle>
              <CardDescription>Seguimiento de hallazgos detectados vs. corregidos por periodo.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-white/5">
                    <TableHead>Periodo / ID</TableHead>
                    <TableHead>Estado Riesgo</TableHead>
                    <TableHead>Hallazgos Corregidos</TableHead>
                    <TableHead>Observaciones Pendientes</TableHead>
                    <TableHead>Auditor</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inspections.map((ins) => (
                    <TableRow key={ins.id} className="border-white/5 hover:bg-white/5 transition-colors">
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-bold">{ins.date}</span>
                          <span className="text-xs text-muted-foreground font-mono">{ins.id}</span>
                          {ins.status === 'Actual' && <Badge className="w-fit mt-1 h-4 text-[9px] bg-primary">Última</Badge>}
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
                        <div className="flex items-center gap-2 text-green-500 font-medium">
                          <CheckCircle2 className="h-4 w-4" />
                          {ins.corrected}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-red-400 font-medium">
                          {ins.pending > 0 ? (
                            <>
                              <ShieldAlert className="h-4 w-4" />
                              {ins.pending} críticas
                            </>
                          ) : (
                            <span className="text-muted-foreground italic text-xs">Sin pendientes</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{ins.auditor}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/inspections/${ins.id}/report`}>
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
            <Card className="glass-panel border-white/5 bg-red-500/5">
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2 text-red-400">
                  <XCircle className="h-4 w-4" />
                  Hallazgos Recurrentes (Sin Corregir)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 rounded-lg border border-red-500/20 bg-red-500/5 space-y-1">
                  <p className="text-sm font-bold">Falla en Terminal Puerta 4</p>
                  <p className="text-xs text-muted-foreground">Detectado hace 12 meses. Sigue aceptando credenciales sin bypass.</p>
                </div>
                <div className="p-3 rounded-lg border border-red-500/20 bg-red-500/5 space-y-1">
                  <p className="text-sm font-bold">Punto Ciego Perímetro Norte</p>
                  <p className="text-xs text-muted-foreground">Recomendación de barrera microondas pendiente de implementación.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-panel border-white/5 bg-green-500/5">
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2 text-green-400">
                  <CheckCircle2 className="h-4 w-4" />
                  Mejoras Confirmadas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 rounded-lg border border-green-500/20 bg-green-500/5 space-y-1">
                  <p className="text-sm font-bold">Iluminación LED Perimetral</p>
                  <p className="text-xs text-muted-foreground">Cobertura al 100% verificada en inspección INS-742.</p>
                </div>
                <div className="p-3 rounded-lg border border-green-500/20 bg-green-500/5 space-y-1">
                  <p className="text-sm font-bold">Nuevo Protocolo de Visitantes</p>
                  <p className="text-xs text-muted-foreground">Implementado y auditado con éxito.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
