
"use client"

import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { 
  ShieldCheck, 
  Download, 
  Printer, 
  MapPin, 
  Calendar, 
  ChevronLeft,
  Building2,
  FileText,
  Clock,
  Camera,
  Search
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function InspectionReportPage() {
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
              <ShieldCheck className="h-6 w-6 text-primary" />
              <div>
                <h1 className="text-sm font-bold uppercase tracking-wider">Reporte de Inspección de Campo</h1>
                <p className="text-xs text-muted-foreground font-mono">{id}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handlePrint}>
              <Printer className="mr-2 h-4 w-4" /> Imprimir
            </Button>
            <Button size="sm" onClick={handlePrint} className="bg-primary shadow-lg shadow-primary/20">
              <Download className="mr-2 h-4 w-4" /> Descargar PDF de Inspección
            </Button>
          </div>
        </div>

        {/* DOCUMENTO DE INSPECCIÓN */}
        <Card className="bg-white text-slate-900 shadow-2xl border-0 rounded-none md:rounded-lg overflow-hidden report-container">
          <CardContent className="p-0">
            {/* PORTADA */}
            <div className="bg-slate-900 p-16 text-white min-h-[500px] flex flex-col justify-between">
              <div className="space-y-4">
                <ShieldCheck className="h-12 w-12 text-primary" />
                <h2 className="text-5xl font-bold font-headline">Auditoría Física de Seguridad</h2>
                <Badge className="bg-primary/20 text-primary border-primary/20">Entregable 1: Inspección de Campo</Badge>
              </div>
              <div className="grid grid-cols-2 gap-12 pt-8 border-t border-white/10">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Cliente</p>
                  <p className="text-xl font-bold">Global Data Center B</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Fecha</p>
                  <p className="text-xl font-bold">24 de Mayo, 2024</p>
                </div>
              </div>
            </div>

            <div className="p-16 space-y-12">
              {/* RESUMEN DE CUMPLIMIENTO */}
              <section className="space-y-6">
                <div className="flex items-center gap-3 border-b-2 border-slate-100 pb-4">
                  <FileText className="h-6 w-6 text-primary" />
                  <h3 className="text-2xl font-bold uppercase tracking-tight">Hallazgos por Módulo</h3>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "Perímetro", val: "Deficiente", score: "2/5", color: "text-red-600" },
                    { label: "Iluminación", val: "OK", score: "4/5", color: "text-green-600" },
                    { label: "Acceso", val: "Crítico", score: "1/5", color: "text-red-600" },
                    { label: "CCTV", val: "Deficiente", score: "3/5", color: "text-orange-600" },
                    { label: "Personal", val: "OK", score: "5/5", color: "text-green-600" },
                    { label: "Emergencias", val: "OK", score: "4/5", color: "text-green-600" },
                    { label: "Documental", val: "OK", score: "4/5", color: "text-green-600" },
                    { label: "IDS", val: "Deficiente", score: "2/5", color: "text-red-600" },
                  ].map((m, i) => (
                    <div key={i} className="p-4 border rounded-xl bg-slate-50">
                      <p className="text-[9px] font-bold text-slate-400 uppercase">{m.label}</p>
                      <div className="flex justify-between items-center"><span className={`text-xs font-bold ${m.color}`}>{m.val}</span><span className="text-[10px] font-mono">{m.score}</span></div>
                    </div>
                  ))}
                </div>
              </section>

              {/* EVIDENCIA FOTOGRÁFICA Y GPS */}
              <section className="space-y-6">
                <div className="flex items-center gap-3 border-b-2 border-slate-100 pb-4">
                  <Camera className="h-6 w-6 text-primary" />
                  <h3 className="text-2xl font-bold uppercase tracking-tight">Evidencia Fotográfica y Georreferenciación</h3>
                </div>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <img src="https://picsum.photos/seed/ev1/600/400" alt="Vulnerabilidad 1" className="rounded-xl border shadow-sm grayscale" />
                    <div className="flex justify-between text-[10px] font-mono text-slate-400">
                      <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> 38.9072, -77.0369</span>
                      <span>ID: E-742-1</span>
                    </div>
                    <p className="text-xs font-medium">Brecha en malla perimetral - Sector Norte.</p>
                  </div>
                  <div className="space-y-3">
                    <img src="https://picsum.photos/seed/ev2/600/400" alt="Vulnerabilidad 2" className="rounded-xl border shadow-sm grayscale" />
                    <div className="flex justify-between text-[10px] font-mono text-slate-400">
                      <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> 38.9080, -77.0350</span>
                      <span>ID: E-742-2</span>
                    </div>
                    <p className="text-xs font-medium">Lector biométrico con bypass detectado.</p>
                  </div>
                </div>
              </section>

              {/* FIRMAS */}
              <section className="pt-24 grid grid-cols-2 gap-24">
                <div className="space-y-4">
                  <div className="h-20 border-b-2 border-slate-900" />
                  <p className="font-bold text-sm uppercase">Firma Inspector</p>
                </div>
                <div className="space-y-4">
                  <div className="h-20 border-b-2 border-slate-900" />
                  <p className="font-bold text-sm uppercase">Recibido por Cliente</p>
                </div>
              </section>
            </div>
          </CardContent>
        </Card>
      </div>
      <style jsx global>{`
        @media print {
          body { background-color: white !important; margin: 0 !important; }
          .no-print { display: none !important; }
          .report-container { box-shadow: none !important; border: none !important; }
        }
      `}</style>
    </div>
  )
}
