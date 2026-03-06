
"use client"

import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { 
  ShieldCheck, 
  Download, 
  Share2, 
  Printer, 
  MapPin, 
  Calendar, 
  User, 
  ChevronLeft,
  Activity,
  AlertTriangle,
  Building2,
  FileText,
  Target,
  Clock
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { RiskMatrix5x5 } from "@/components/analysis/risk-matrix-5x5"

export default function ReportPage() {
  const { id } = useParams()
  const router = useRouter()

  const handleDownloadPDF = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Barra de Herramientas - Oculta en impresión */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 bg-background border rounded-xl shadow-sm no-print">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-primary" />
              <div>
                <h1 className="text-sm font-bold uppercase tracking-wider">Reporte de Auditoría</h1>
                <p className="text-xs text-muted-foreground font-mono">{id}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleDownloadPDF}>
              <Printer className="mr-2 h-4 w-4" /> Imprimir / PDF
            </Button>
            <Button size="sm" onClick={handleDownloadPDF} className="bg-primary shadow-lg shadow-primary/20">
              <Download className="mr-2 h-4 w-4" /> Descargar PDF Ejecutivo
            </Button>
          </div>
        </div>

        {/* CONTENEDOR DEL REPORTE (A4 Simulado) */}
        <Card className="bg-white text-slate-900 shadow-2xl border-0 rounded-none md:rounded-lg overflow-hidden report-container">
          <CardContent className="p-0">
            {/* PORTADA PROFESIONAL */}
            <div className="bg-slate-900 p-16 text-white flex flex-col justify-between min-h-[600px] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -mr-32 -mt-32" />
              
              <div className="flex justify-between items-start relative z-10">
                <div className="space-y-2">
                  <div className="h-12 w-12 bg-primary rounded-xl flex items-center justify-center mb-4">
                    <ShieldCheck className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-headline font-bold">Riesgos Connect</h2>
                  <p className="text-slate-400 uppercase tracking-[0.2em] text-xs font-medium">Auditoría de Seguridad Física</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-mono text-slate-400">ID DE CONTROL</p>
                  <p className="text-2xl font-mono font-bold text-primary">{id}</p>
                </div>
              </div>
              
              <div className="space-y-8 relative z-10">
                <div className="space-y-4">
                  <Badge className="bg-primary/20 text-primary border-primary/20 hover:bg-primary/20 px-4 py-1 text-xs uppercase tracking-widest font-bold">Confidencial</Badge>
                  <h3 className="text-6xl font-headline font-bold leading-tight">Informe Ejecutivo de <br/><span className="text-primary">Vulnerabilidades y Riesgos</span></h3>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-12 pt-8 border-t border-white/10">
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Cliente</p>
                    <p className="text-xl font-bold">Global Data Center B</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Instalación</p>
                    <p className="text-xl font-bold">Sector 4 - Ashburn</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Fecha Emisión</p>
                    <p className="text-xl font-bold">24 de Mayo, 2024</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CONTENIDO DEL CUERPO DEL REPORTE */}
            <div className="p-16 space-y-16">
              
              {/* 1. RESUMEN EJECUTIVO */}
              <section className="space-y-6">
                <div className="flex items-center gap-3 border-b-2 border-slate-100 pb-4">
                  <FileText className="h-6 w-6 text-primary" />
                  <h3 className="text-2xl font-bold uppercase tracking-tight">1. Resumen Ejecutivo</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-12">
                  <p className="text-slate-600 leading-relaxed text-sm">
                    La presente auditoría técnica evalúa la postura de seguridad física de la instalación bajo la metodología de 7 pasos. Se han identificado brechas críticas en el perímetro norte y vulnerabilidades lógicas en los sistemas de control de acceso que requieren mitigación inmediata para evitar intrusiones no autorizadas.
                  </p>
                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Nivel de Riesgo Global</p>
                      <p className="text-3xl font-bold text-red-600">Medio Alto</p>
                    </div>
                    <AlertTriangle className="h-10 w-10 text-red-600 opacity-20" />
                  </div>
                </div>
              </section>

              {/* 2. ANÁLISIS TÉCNICO MOSLER & 5x5 */}
              <section className="space-y-8">
                <div className="flex items-center gap-3 border-b-2 border-slate-100 pb-4">
                  <Activity className="h-6 w-6 text-primary" />
                  <h3 className="text-2xl font-bold uppercase tracking-tight">2. Análisis de Riesgos (Metodología)</h3>
                </div>
                
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Posicionamiento 5x5</h4>
                    <div className="border rounded-2xl p-4 bg-slate-50">
                      <RiskMatrix5x5 probability={4} impact={4} />
                    </div>
                  </div>
                  <div className="space-y-6">
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Factores Mosler (ER)</h4>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 border-b">
                        <span className="text-sm font-medium">I (Importancia: FxS)</span>
                        <span className="font-mono font-bold">16</span>
                      </div>
                      <div className="flex justify-between items-center p-3 border-b">
                        <span className="text-sm font-medium">D (Daño: PxE)</span>
                        <span className="font-mono font-bold">25</span>
                      </div>
                      <div className="flex justify-between items-center p-3 border-b">
                        <span className="text-sm font-medium">C (Criticidad: I+D)</span>
                        <span className="font-mono font-bold">41</span>
                      </div>
                      <div className="flex justify-between items-center p-3 border-b text-primary">
                        <span className="text-sm font-bold">ER (Riesgo Estimado: CxPR)</span>
                        <span className="font-mono font-bold text-xl">328</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400 italic">Cálculo basado en ER = C x PR, donde PR = A x V. Un valor mayor a 200 indica riesgo Medio-Alto.</p>
                  </div>
                </div>
              </section>

              {/* 3. DESGLOSE POR MÓDULOS */}
              <section className="space-y-6">
                <div className="flex items-center gap-3 border-b-2 border-slate-100 pb-4">
                  <Building2 className="h-6 w-6 text-primary" />
                  <h3 className="text-2xl font-bold uppercase tracking-tight">3. Auditoría por Módulos</h3>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "Perímetro", val: "Deficiente", score: "2/5", color: "text-red-600" },
                    { label: "Iluminación", val: "OK", score: "4/5", color: "text-green-600" },
                    { label: "Acceso", val: "Crítico", score: "1/5", color: "text-red-600" },
                    { label: "CCTV", val: "Deficiente", score: "3/5", color: "text-orange-600" },
                    { label: "Personal", val: "OK", score: "5/5", color: "text-green-600" },
                    { label: "Emergencias", val: "OK", score: "4/5", color: "text-green-600" },
                    { label: "Documentación", val: "OK", score: "4/5", color: "text-green-600" },
                    { label: "IDS", val: "Deficiente", score: "2/5", color: "text-red-600" },
                  ].map((m, i) => (
                    <div key={i} className="p-4 border rounded-xl space-y-1 bg-slate-50">
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{m.label}</p>
                      <div className="flex justify-between items-center">
                        <span className={`text-xs font-bold ${m.color}`}>{m.val}</span>
                        <span className="text-[10px] font-mono">{m.score}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4. EVIDENCIA FOTOGRÁFICA Y GPS */}
              <section className="space-y-6">
                <div className="flex items-center gap-3 border-b-2 border-slate-100 pb-4">
                  <MapPin className="h-6 w-6 text-primary" />
                  <h3 className="text-2xl font-bold uppercase tracking-tight">4. Registro de Evidencia de Campo</h3>
                </div>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <img 
                      src="https://picsum.photos/seed/ev1/600/400" 
                      alt="Vulnerabilidad 1" 
                      className="rounded-xl border shadow-sm grayscale"
                    />
                    <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                      <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> 38.9072, -77.0369</span>
                      <span>Capture ID: E-742-1</span>
                    </div>
                    <p className="text-xs font-medium">Brecha en malla perimetral - Sector Norte.</p>
                  </div>
                  <div className="space-y-3">
                    <img 
                      src="https://picsum.photos/seed/ev2/600/400" 
                      alt="Vulnerabilidad 2" 
                      className="rounded-xl border shadow-sm grayscale"
                    />
                    <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                      <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> 38.9080, -77.0350</span>
                      <span>Capture ID: E-742-2</span>
                    </div>
                    <p className="text-xs font-medium">Lector biométrico con bypass de seguridad activa.</p>
                  </div>
                </div>
              </section>

              {/* 5. RECOMENDACIONES Y PLAN DE ACCIÓN */}
              <section className="space-y-6 page-break-before">
                <div className="flex items-center gap-3 border-b-2 border-slate-100 pb-4">
                  <Target className="h-6 w-6 text-primary" />
                  <h3 className="text-2xl font-bold uppercase tracking-tight">5. Plan de Acción Estratégico</h3>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50 border-slate-200">
                      <TableHead className="text-xs font-bold uppercase text-slate-500">Prioridad</TableHead>
                      <TableHead className="text-xs font-bold uppercase text-slate-500">Recomendación</TableHead>
                      <TableHead className="text-xs font-bold uppercase text-slate-500">Estrategia</TableHead>
                      <TableHead className="text-right text-xs font-bold uppercase text-slate-500">Esfuerzo</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow className="border-slate-100">
                      <TableCell><Badge className="bg-red-600 hover:bg-red-600 rounded-sm">Crítica</Badge></TableCell>
                      <TableCell className="font-bold text-sm">Instalación de barrera de microondas en Perímetro Norte</TableCell>
                      <TableCell className="text-sm">Mitigación</TableCell>
                      <TableCell className="text-right text-sm">Alto</TableCell>
                    </TableRow>
                    <TableRow className="border-slate-100">
                      <TableCell><Badge className="bg-orange-600 hover:bg-orange-600 rounded-sm">Alta</Badge></TableCell>
                      <TableCell className="font-bold text-sm">Actualización masiva de firmware en lectores de acceso</TableCell>
                      <TableCell className="text-sm">Evitación</TableCell>
                      <TableCell className="text-right text-sm">Medio</TableCell>
                    </TableRow>
                    <TableRow className="border-slate-100">
                      <TableCell><Badge className="bg-slate-400 hover:bg-slate-400 rounded-sm">Baja</Badge></TableCell>
                      <TableCell className="font-bold text-sm">Reubicación de cámara 12 por obstrucción de follaje</TableCell>
                      <TableCell className="text-sm">Mitigación</TableCell>
                      <TableCell className="text-right text-sm">Bajo</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </section>

              {/* CIERRE Y FIRMAS */}
              <section className="pt-24 space-y-12">
                <div className="grid grid-cols-2 gap-24">
                  <div className="space-y-4">
                    <div className="h-24 w-full border-b-2 border-slate-900 flex items-end pb-2">
                      <p className="text-sm font-handwriting italic text-slate-400">Firma Inspector</p>
                    </div>
                    <div>
                      <p className="font-bold text-sm uppercase">Alex Rodriguez</p>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Inspector de Seguridad Líder</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-24 w-full border-b-2 border-slate-900 flex items-end pb-2">
                      <p className="text-sm italic text-slate-400">Sello o Firma Autorizada</p>
                    </div>
                    <div>
                      <p className="font-bold text-sm uppercase">Recibido por Cliente</p>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Gerente de Instalaciones</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center pt-12 border-t text-[9px] text-slate-400 uppercase tracking-widest font-bold">
                  <p>© 2024 Riesgos Connect - Sistema de Auditoría Digital</p>
                  <p>Documento generado electrónicamente el 24/05/2024</p>
                </div>
              </section>
            </div>
          </CardContent>
        </Card>
      </div>

      <style jsx global>{`
        @media print {
          body {
            background-color: white !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          .no-print {
            display: none !important;
          }
          .report-container {
            box-shadow: none !important;
            border: none !important;
            width: 100% !important;
            max-width: none !important;
          }
          .page-break-before {
            page-break-before: always;
          }
          @page {
            margin: 0;
            size: auto;
          }
        }
        .report-container {
          min-height: 297mm;
        }
      `}</style>
    </div>
  )
}
