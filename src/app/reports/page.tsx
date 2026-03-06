
"use client"

import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  FileText, 
  Search, 
  Filter, 
  Calendar, 
  AlertCircle, 
  CheckCircle2,
  Clock,
  ArrowRight,
  Users
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useState } from "react"

const mockClients = [
  { 
    id: "CLI-001", 
    name: "Global Data Center B", 
    lastInspection: "2024-05-20", 
    nextUpdate: "2024-11-20",
    status: "Al día",
    pendingRecommendations: 2,
    totalReports: 12
  },
  { 
    id: "CLI-002", 
    name: "Central Port Terminal", 
    lastInspection: "2023-11-15", 
    nextUpdate: "2024-05-15",
    status: "Requiere Actualización",
    pendingRecommendations: 5,
    totalReports: 8
  },
  { 
    id: "CLI-003", 
    name: "Secure Logistics Hub", 
    lastInspection: "2024-01-10", 
    nextUpdate: "2024-07-10",
    status: "Próximo a vencimiento",
    pendingRecommendations: 1,
    totalReports: 4
  }
]

export default function ReportsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-4 border-b border-white/5 sticky top-0 bg-background/80 backdrop-blur-md z-20">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-xl font-headline font-semibold">Gestión de Reportes por Cliente</h1>
          </div>
        </header>
        
        <main className="flex-1 p-4 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row gap-4 items-end justify-between">
            <div className="w-full md:max-w-sm space-y-2">
              <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Buscar Cliente</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Nombre de empresa o ID..." 
                  className="pl-10 bg-muted/30 border-white/10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="border-white/10">
                <Filter className="mr-2 h-4 w-4" /> Filtros
              </Button>
              <Button variant="outline" size="sm" className="border-white/10">
                <Calendar className="mr-2 h-4 w-4" /> Exportar Historial
              </Button>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {mockClients.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase())).map((client) => (
              <Card key={client.id} className="glass-panel border-white/5 overflow-hidden group hover:border-primary/30 transition-all">
                <CardHeader className="pb-4 border-b border-white/5 bg-white/5">
                  <div className="flex justify-between items-start mb-2">
                    <Users className="h-5 w-5 text-primary" />
                    <Badge 
                      variant="outline" 
                      className={
                        client.status === 'Al día' ? 'risk-badge-bajo' :
                        client.status === 'Requiere Actualización' ? 'risk-badge-alto animate-pulse' :
                        'risk-badge-medio-bajo'
                      }
                    >
                      {client.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">{client.name}</CardTitle>
                  <CardDescription className="text-xs font-mono">{client.id}</CardDescription>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Última Inspección</p>
                      <p className="text-sm font-medium flex items-center gap-1.5">
                        <Calendar className="h-3 w-3 text-accent" />
                        {client.lastInspection}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Próxima Revisión</p>
                      <p className="text-sm font-medium flex items-center gap-1.5">
                        <Clock className="h-3 w-3 text-primary" />
                        {client.nextUpdate}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-white/5 border border-white/5 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-muted-foreground">Seguimiento de Hallazgos</span>
                      <span className="font-bold text-accent">{client.pendingRecommendations} Pendientes</span>
                    </div>
                    <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-accent" style={{ width: '60%' }} />
                    </div>
                  </div>

                  <Button asChild className="w-full shadow-lg shadow-primary/10" variant="secondary">
                    <Link href={`/reports/${client.id}`}>
                      Ver Historial y Cumplimiento
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
