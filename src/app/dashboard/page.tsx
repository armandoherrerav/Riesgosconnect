"use client"

import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  PlusCircle, 
  TrendingUp, 
  AlertTriangle, 
  FileCheck, 
  Clock,
  ArrowUpRight,
  ShieldAlert,
  Loader2
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useUserProfile } from "@/hooks/use-user-profile"
import { useCollection, useMemoFirebase, useFirestore } from "@/firebase"
import { collection, query, orderBy, limit } from "firebase/firestore"

export default function Dashboard() {
  const { profile, isLoading: isProfileLoading } = useUserProfile()
  const db = useFirestore()

  const inspectionsQuery = useMemoFirebase(() => {
    if (!db || !profile?.companyId) return null
    return query(
      collection(db, 'companies', profile.companyId, 'inspections'),
      orderBy('createdAt', 'desc'),
      limit(5)
    )
  }, [db, profile?.companyId])

  const { data: recentInspections, isLoading: isInspectionsLoading } = useCollection(inspectionsQuery)

  const statsQuery = useMemoFirebase(() => {
    if (!db || !profile?.companyId) return null
    return query(
      collection(db, 'companies', profile.companyId, 'inspections')
    )
  }, [db, profile?.companyId])

  const { data: allInspections } = useCollection(statsQuery)

  const criticalRisks = allInspections?.filter(i => i.overallScore < 2).length || 0
  const pendingReports = allInspections?.filter(i => i.status !== 'Completed').length || 0

  if (isProfileLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b border-white/5">
          <SidebarTrigger />
          <h1 className="text-xl font-headline font-semibold">Panel del {profile?.role === 'gerente' ? 'Gerente' : 'Auditor'}</h1>
        </header>
        
        <main className="flex-1 space-y-6 p-4 md:p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-headline font-bold">Bienvenido, {profile?.name || 'Usuario'}</h2>
              <p className="text-muted-foreground">Gestión de riesgos corporativos para {profile?.companyId}.</p>
            </div>
            <Button asChild className="shadow-lg shadow-primary/20">
              <Link href="/inspections/new">
                <PlusCircle className="mr-2 h-4 w-4" />
                Nueva Inspección
              </Link>
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="glass-panel border-white/5">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Inspecciones Totales</CardTitle>
                <FileCheck className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{allInspections?.length || 0}</div>
                <p className="text-xs text-muted-foreground">Historial acumulado</p>
              </CardContent>
            </Card>
            <Card className="glass-panel border-white/5">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Riesgos Críticos</CardTitle>
                <AlertTriangle className="h-4 w-4 text-risk-alto" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{criticalRisks}</div>
                <p className="text-xs text-muted-foreground">Acción requerida</p>
              </CardContent>
            </Card>
            <Card className="glass-panel border-white/5">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Puntaje Promedio</CardTitle>
                <TrendingUp className="h-4 w-4 text-accent" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {allInspections && allInspections.length > 0 
                    ? (allInspections.reduce((acc, i) => acc + (i.overallScore || 0), 0) / allInspections.length).toFixed(1)
                    : "0.0"} / 5
                </div>
                <p className="text-xs text-muted-foreground">Nivel de cumplimiento global</p>
              </CardContent>
            </Card>
            <Card className="glass-panel border-white/5">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Reportes Pendientes</CardTitle>
                <Clock className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{pendingReports}</div>
                <p className="text-xs text-muted-foreground">Requieren revisión final</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="md:col-span-2 glass-panel border-white/5">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Inspecciones Recientes</CardTitle>
                    <CardDescription>Evaluaciones de campo más recientes en su compañía.</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/inspections">Ver Todas</Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {isInspectionsLoading ? (
                  <div className="flex justify-center p-8">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow className="border-white/5 hover:bg-transparent">
                        <TableHead>Localización</TableHead>
                        <TableHead>Fecha</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead className="text-right">Acción</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {recentInspections && recentInspections.length > 0 ? recentInspections.map((ins) => (
                        <TableRow key={ins.id} className="border-white/5 hover:bg-white/5 transition-colors">
                          <TableCell className="font-medium">
                            <div className="flex flex-col">
                              <span>{ins.location}</span>
                              <span className="text-xs text-muted-foreground font-mono">{ins.id}</span>
                            </div>
                          </TableCell>
                          <TableCell>{new Date(ins.inspectionDate).toLocaleDateString()}</TableCell>
                          <TableCell>
                            <Badge 
                              variant="outline" 
                              className={
                                ins.status === 'Completed' ? 'risk-badge-bajo' : 'risk-badge-medio-bajo'
                              }
                            >
                              {ins.status === 'Completed' ? 'Completada' : 'En Proceso'}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="sm" asChild>
                              <Link href={`/inspections/${ins.id}`}>
                                <ArrowUpRight className="h-4 w-4" />
                              </Link>
                            </Button>
                          </TableCell>
                        </TableRow>
                      )) : (
                        <TableRow>
                          <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                            No hay inspecciones recientes registradas.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>

            <Card className="glass-panel border-white/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShieldAlert className="h-5 w-5 text-primary" />
                  Estado de Cuenta
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 rounded-lg bg-white/5 border border-white/5 space-y-1">
                  <p className="text-sm font-medium">Suscripción Activa</p>
                  <p className="text-xs text-muted-foreground uppercase">Compañía: {profile?.companyId}</p>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/5 space-y-1">
                  <p className="text-sm font-medium">Nivel de Acceso</p>
                  <Badge variant="outline" className="text-[10px] uppercase bg-primary/10 border-primary/20 text-primary">
                    {profile?.role}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}