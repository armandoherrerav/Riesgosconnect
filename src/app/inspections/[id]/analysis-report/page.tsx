
"use client"

import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { 
  BrainCircuit, 
  Download, 
  Printer, 
  ChevronLeft,
  Activity,
  Zap,
  Target,
  FileText,
  ShieldAlert,
  BarChart3
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { RiskMatrix5x5 } from "@/components/analysis/risk-matrix-5x5"

export default function AnalysisReportPage() {
  const { id } = useParams()
  const router = useRouter()

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Barra de Herramientas */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 bg-background border rounded-xl shadow-sm no-print">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <BrainCircuit className="h-6 w-6 text-primary" />
              <div>
                <h1 className="text-sm font-bold uppercase tracking-wider">Análisis de Riesgos Físicos</h1>
                <p className="text-xs text-muted-foreground font-mono">Basado en Inspección {id}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handlePrint}>
              <Printer className="mr-2 h-4 w-4" /> Imprimir
            </Button>
            <Button size="sm" onClick={handlePrint} className="bg-primary shadow-lg shadow-primary/20">
              <Download className="mr-2 h-4 w-4" /> Exportar Reporte Técnico (PDF)
            </Button>
          </div>
        </div>

        {/* DOCUMENTO TÉCNICO DE ANÁLISIS */}
        <Card className="bg-white text-slate-900 shadow-2xl border-0 rounded-none md:rounded-lg overflow-hidden report-container">
          <CardContent className="p-0">
            {/* PORTADA TÉCNICA */}
            <div className="bg-slate-900 p-16 text-white min-h-[500px] flex flex-col justify-between border-b-8 border-primary">
              <div className="space-y-4">
                <BrainCircuit className="h-16 w-16 text-primary" />
                <h2 className="text-6xl font-bold font-headline leading-tight">Análisis de Riesgos <br/><span className="text-primary">Metodología Mosler</span></h2>
                <Badge className="bg-primary/20 text-primary border-primary/20 px-6 py-2 text-md">Entregable 2: Evaluación Técnica</Badge>
              </div>
              <div className="grid grid-cols-2 gap-12 pt-8 border-t border-white/10">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Activo Principal</p>
                  <p className="text-xl font-bold">Infraestructura Crítica B</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Nivel de Riesgo Global</p>
                  <p className="text-2xl font-bold text-red-500">ALTO (ER: 328)</p>
                </div>
              </div>
            </div>

            <div className="p-16 space-y-16">
              {/* 1. ACTIVOS Y AMENAZAS */}
              <section className="space-y-8">
                <div className="flex items-center gap-3 border-b-2 border-slate-100 pb-4">
                  <Target className="h-6 w-6 text-primary" />
                  <h3 className="text-2xl font-bold uppercase tracking-tight">1. Identificación de Activos y Amenazas</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold text-slate-400 uppercase">Activos Críticos</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Personas (Personal y Contratistas)</li>
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Información (Servidores y Datos)</li>
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Infraestructura Física</li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold text-slate-400 uppercase">Amenazas Evaluadas</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">Intrusión</Badge>
                      <Badge variant="secondary">Sabotaje</Badge>
                      <Badge variant="secondary">Robo</Badge>
                      <Badge variant="secondary">Vandalismo</Badge>
                    </div>
                  </div>
                </div>
              </section>

              {/* 2. MATRIZ MOSLER DETALLADA */}
              <section className="space-y-8">
                <div className="flex items-center gap-3 border-b-2 border-slate-100 pb-4">
                  <BarChart3 className="h-6 w-6 text-primary" />
                  <h3 className="text-2xl font-bold uppercase tracking-tight">2. Evaluación Técnica Mosler</h3>
                </div>
                <Table className="border">
                  <TableHeader className="bg-slate-50">
                    <TableRow>
                      <TableHead className="text-xs font-bold">Vulnerabilidad</TableHead>
                      <TableHead className="text-xs font-bold text-center">F</TableHead>
                      <TableHead className="text-xs font-bold text-center">S</TableHead>
                      <TableHead className="text-xs font-bold text-center">P</TableHead>
                      <TableHead className="text-xs font-bold text-center">E</TableHead>
                      <TableHead className="text-xs font-bold text-center">A</TableHead>
                      <TableHead className="text-xs font-bold text-center">V</TableHead>
                      <TableHead className="text-xs font-bold text-right">ER (C x PR)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium text-sm">Brecha Perímetro Norte</TableCell>
                      <TableCell className="text-center">4</TableCell>
                      <TableCell className="text-center">4</TableCell>
                      <TableCell className="text-center">5</TableCell>
                      <TableCell className="text-center">5</TableCell>
                      <TableCell className="text-center">4</TableCell>
                      <TableCell className="text-center">5</TableCell>
                      <TableCell className="text-right font-bold text-red-600">820</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium text-sm">Falla Lector Biométrico</TableCell>
                      <TableCell className="text-center">5</TableCell>
                      <TableCell className="text-center">3</TableCell>
                      <TableCell className="text-center">4</TableCell>
                      <TableCell className="text-center">3</TableCell>
                      <TableCell className="text-center">3</TableCell>
                      <TableCell className="text-center">4</TableCell>
                      <TableCell className="text-right font-bold text-orange-600">324</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
                <div className="p-4 bg-slate-50 rounded-lg text-[10px] text-slate-500 italic">
                  * F: Función, S: Sustitución, P: Profundidad, E: Extensión, A: Agresión, V: Vulnerabilidad.
                  ER = [(F*S) + (P*E)] * (A*V)
                </div>
              </section>

              {/* 3. MATRIZ 5x5 Y SEVERIDAD */}
              <section className="space-y-8">
                <div className="flex items-center gap-3 border-b-2 border-slate-100 pb-4">
                  <Activity className="h-6 w-6 text-primary" />
                  <h3 className="text-2xl font-bold uppercase tracking-tight">3. Posicionamiento en Matriz de Impacto 5x5</h3>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-12 bg-slate-50 p-8 rounded-2xl">
                  <div className="w-full max-w-sm"><RiskMatrix5x5 probability={4} impact={4} /></div>
                  <div className="space-y-4 flex-1">
                    <h4 className="font-bold text-lg text-red-600">Zona de Riesgo Extremo</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      La combinación de alta probabilidad de intrusión y el impacto severo sobre los activos de información posiciona la infraestructura en un estado crítico que requiere intervención técnica inmediata.
                    </p>
                  </div>
                </div>
              </section>

              {/* 4. PLAN DE ACCIÓN ESTRATÉGICO */}
              <section className="space-y-8 page-break-before">
                <div className="flex items-center gap-3 border-b-2 border-slate-100 pb-4">
                  <Zap className="h-6 w-6 text-primary" />
                  <h3 className="text-2xl font-bold uppercase tracking-tight">4. Plan de Acción y Mitigación</h3>
                </div>
                <Table>
                  <TableHeader className="bg-slate-900 text-white">
                    <TableRow>
                      <TableHead className="text-white">Estrategia</TableHead>
                      <TableHead className="text-white">Recomendación</TableHead>
                      <TableHead className="text-white">Prioridad</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell><Badge className="bg-blue-600">Mitigación</Badge></TableCell>
                      <TableCell className="font-bold">Instalación de malla microondas en perímetro norte</TableCell>
                      <TableCell><Badge className="bg-red-600">CRÍTICA</Badge></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell><Badge className="bg-purple-600">Evitación</Badge></TableCell>
                      <TableCell className="font-bold">Actualización de hardware de control de acceso</TableCell>
                      <TableCell><Badge className="bg-orange-600">ALTA</Badge></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </section>

              {/* CIERRE TÉCNICO */}
              <section className="pt-24 border-t-2 border-slate-100">
                <div className="flex justify-between items-end">
                  <div className="space-y-2">
                    <p className="text-[10px] uppercase font-bold text-slate-400">Generado por Motor de IA</p>
                    <p className="text-sm font-bold">Riesgos Connect Enterprise Edition</p>
                  </div>
                  <div className="text-right space-y-2">
                    <p className="text-[10px] uppercase font-bold text-slate-400">Sello de Certificación</p>
                    <ShieldAlert className="h-12 w-12 text-primary ml-auto" />
                  </div>
                </div>
              </section>
            </div>
          </CardContent>
        </Card>
      </div>
      <style jsx global>{`
        @media print {
          body { background-color: white !important; }
          .no-print { display: none !important; }
          .report-container { box-shadow: none !important; border: none !important; }
          .page-break-before { page-break-before: always; }
        }
      `}</style>
    </div>
  )
}
