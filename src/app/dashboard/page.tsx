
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
  ShieldAlert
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

const recentInspections = [
  { id: "INS-742", client: "Global Data Center B", date: "2024-05-20", risk: "Alto", modules: 7, inspector: "Alex R." },
  { id: "INS-741", client: "Central Port Terminal", date: "2024-05-18", risk: "Medio Bajo", modules: 7, inspector: "Alex R." },
  { id: "INS-740", client: "Secure Logistics Hub", date: "2024-05-15", risk: "Bajo", modules: 7, inspector: "Alex R." },
  { id: "INS-739", client: "Tech Corp HQ", date: "2024-05-12", risk: "Medio Alto", modules: 7, inspector: "Alex R." },
]

export default function Dashboard() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b border-white/5">
          <SidebarTrigger />
          <h1 className="text-xl font-headline font-semibold">Inspector Dashboard</h1>
        </header>
        
        <main className="flex-1 space-y-6 p-4 md:p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-headline font-bold">Welcome back, Alex</h2>
              <p className="text-muted-foreground">You have 2 pending reports and 3 new inspection requests.</p>
            </div>
            <Button asChild className="shadow-lg shadow-primary/20">
              <Link href="/inspections/new">
                <PlusCircle className="mr-2 h-4 w-4" />
                Start New Inspection
              </Link>
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="glass-panel border-white/5">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Inspections</CardTitle>
                <FileCheck className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">128</div>
                <p className="text-xs text-muted-foreground">+12% from last month</p>
              </CardContent>
            </Card>
            <Card className="glass-panel border-white/5">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Critical Risks Found</CardTitle>
                <AlertTriangle className="h-4 w-4 text-risk-alto" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24</div>
                <p className="text-xs text-muted-foreground">Across 8 different clients</p>
              </CardContent>
            </Card>
            <Card className="glass-panel border-white/5">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Security Score</CardTitle>
                <TrendingUp className="h-4 w-4 text-accent" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3.8 / 5</div>
                <p className="text-xs text-muted-foreground">+0.4 improvements avg.</p>
              </CardContent>
            </Card>
            <Card className="glass-panel border-white/5">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending Reports</CardTitle>
                <Clock className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2</div>
                <p className="text-xs text-muted-foreground">Needs final review</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="md:col-span-2 glass-panel border-white/5">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Inspections</CardTitle>
                    <CardDescription>A list of your most recently completed field assessments.</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">View All</Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-white/5 hover:bg-transparent">
                      <TableHead>Client</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Risk Level</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentInspections.map((ins) => (
                      <TableRow key={ins.id} className="border-white/5 hover:bg-white/5 transition-colors">
                        <TableCell className="font-medium">
                          <div className="flex flex-col">
                            <span>{ins.client}</span>
                            <span className="text-xs text-muted-foreground">{ins.id}</span>
                          </div>
                        </TableCell>
                        <TableCell>{ins.date}</TableCell>
                        <TableCell>
                          <Badge 
                            variant="outline" 
                            className={
                              ins.risk === 'Bajo' ? 'risk-badge-bajo' :
                              ins.risk === 'Medio Bajo' ? 'risk-badge-medio-bajo' :
                              ins.risk === 'Medio Alto' ? 'risk-badge-medio-alto' :
                              'risk-badge-alto'
                            }
                          >
                            {ins.risk}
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
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card className="glass-panel border-white/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShieldAlert className="h-5 w-5 text-primary" />
                  System Notifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 rounded-lg bg-white/5 border border-white/5 space-y-1">
                  <p className="text-sm font-medium">GenAI Feature Updated</p>
                  <p className="text-xs text-muted-foreground">The vulnerability analysis tool now includes Mosler-specific logic.</p>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/5 space-y-1">
                  <p className="text-sm font-medium">New Client Onboarding</p>
                  <p className="text-xs text-muted-foreground">Secure Logistics Hub added to your client list.</p>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/5 space-y-1">
                  <p className="text-sm font-medium">Monthly Summary Ready</p>
                  <p className="text-xs text-muted-foreground">Your performance metrics for April have been generated.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
