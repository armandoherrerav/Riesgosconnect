
"use client"

import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Users, 
  Plus, 
  Search, 
  Filter, 
  Building2, 
  ShieldCheck, 
  BarChart3, 
  ArrowUpRight,
  MoreHorizontal,
  Mail,
  Phone,
  Calendar,
  ExternalLink,
  ShieldAlert,
  Target,
  Loader2
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { useState } from "react"
import Link from "next/link"
import { useUserProfile } from "@/hooks/use-user-profile"
import { useCollection, useMemoFirebase, useFirestore } from "@/firebase"
import { collection, query, orderBy, where } from "firebase/firestore"

export default function ClientsPage() {
  const { profile, isLoading: isProfileLoading } = useUserProfile()
  const db = useFirestore()
  const [searchTerm, setSearchTerm] = useState("")

  const clientsQuery = useMemoFirebase(() => {
    if (!db || !profile?.companyId) return null
    return query(
      collection(db, 'companies', profile.companyId, 'clients'),
      orderBy('name', 'asc')
    )
  }, [db, profile?.companyId])

  const { data: clients, isLoading: isClientsLoading } = useCollection(clientsQuery)

  if (isProfileLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  const filteredClients = clients?.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-white/5 sticky top-0 bg-background/80 backdrop-blur-md z-30">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-xl font-headline font-semibold">Portafolio de Clientes</h1>
          </div>
          <Button className="bg-primary shadow-lg shadow-primary/20">
            <Plus className="mr-2 h-4 w-4" /> Nuevo Cliente Corporativo
          </Button>
        </header>
        
        <main className="flex-1 p-6 md:p-10 space-y-10 max-w-7xl mx-auto w-full">
          {/* Dashboard de Clientes */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Clientes Activos", val: clients?.length || 0, icon: Users, color: "text-primary" },
              { label: "Cumplimiento Prom.", val: "82%", icon: ShieldCheck, color: "text-accent" },
              { label: "Sedes en Riesgo", val: "3", icon: ShieldAlert, color: "text-red-500" },
              { label: "Auditorías este Mes", val: "12", icon: BarChart3, color: "text-white" },
            ].map((stat, i) => (
              <Card key={i} className="glass-panel border-white/5 bg-gradient-to-br from-white/5 to-transparent">
                <CardHeader className="pb-2">
                  <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                    <stat.icon className={cn("h-3 w-3", stat.color)} /> {stat.label}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold tracking-tight">{stat.val}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Buscador y Filtros */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Buscar por cliente, contacto o ID..." 
                className="pl-10 h-11 bg-white/5 border-white/10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <Button variant="outline" className="border-white/10 flex-1 md:flex-none">
                <Filter className="mr-2 h-4 w-4" /> Filtros Avanzados
              </Button>
              <Button variant="outline" className="border-white/10 flex-1 md:flex-none">
                < Calendar className="mr-2 h-4 w-4" /> Agenda Global
              </Button>
            </div>
          </div>

          {/* Cuadrícula de Clientes */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {isClientsLoading ? (
              <div className="col-span-full flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : filteredClients && filteredClients.length > 0 ? (
              filteredClients.map((client) => (
                <Card key={client.id} className="glass-panel border-white/5 overflow-hidden group hover:border-primary/40 transition-all duration-300">
                  <div className="h-1 bg-white/5 group-hover:bg-primary/50 transition-all" />
                  <CardHeader className="pb-4">
                    <div className="flex justify-between items-start">
                      <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary mb-2">
                        <Building2 className="h-6 w-6" />
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48 bg-card border-white/10">
                          <DropdownMenuItem asChild>
                            <Link href={`/reports/${client.id}`} className="cursor-pointer">
                              <Target className="mr-2 h-4 w-4" /> Ver Historial
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href="/inspections/new" className="cursor-pointer">
                              <Plus className="mr-2 h-4 w-4" /> Nueva Auditoría
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuSeparator className="bg-white/5" />
                          <DropdownMenuItem className="text-red-400">Archivar Cliente</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <CardTitle className="text-xl font-headline font-bold group-hover:text-primary transition-colors">{client.name}</CardTitle>
                    <CardDescription className="text-xs truncate">{client.address || "Dirección no especificada"}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Contacto */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{client.contactPerson || "Contacto N/A"}</span>
                      </div>
                      <div className="flex flex-col gap-2">
                        {client.contactEmail && (
                          <a href={`mailto:${client.contactEmail}`} className="text-xs text-muted-foreground hover:text-primary flex items-center gap-2 transition-colors">
                            <Mail className="h-3 w-3" /> {client.contactEmail}
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="pt-2">
                      <Button variant="secondary" className="w-full group/btn" asChild>
                        <Link href={`/reports/${client.id}`}>
                          Gestionar Auditorías
                          <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-muted-foreground border-2 border-dashed border-white/5 rounded-3xl">
                No se encontraron clientes registrados para su organización.
              </div>
            )}
            
            <button className="flex flex-col items-center justify-center p-8 rounded-3xl border-2 border-dashed border-white/5 hover:border-primary/40 hover:bg-primary/5 transition-all group">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Plus className="h-8 w-8 text-muted-foreground group-hover:text-primary" />
              </div>
              <span className="text-sm font-bold text-muted-foreground group-hover:text-primary">Vincular Nueva Cuenta</span>
              <p className="text-xs text-muted-foreground/60 mt-1 text-center max-w-[200px]">Añade una nueva organización al panel de auditoría.</p>
            </button>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
