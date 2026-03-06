
"use client"

import { useParams, useRouter } from "next/navigation"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  ShieldAlert, 
  BrainCircuit, 
  ChevronRight, 
  FileText, 
  Activity, 
  Zap,
  CheckCircle,
  AlertCircle
} from "lucide-react"
import { RiskMatrix5x5 } from "@/components/analysis/risk-matrix-5x5"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useState, useEffect } from "react"
import { identifyVulnerabilities } from "@/ai/flows/identify-vulnerabilities"
import { analyzeRisk } from "@/ai/flows/analyze-risk"
import { generateRecommendations } from "@/ai/flows/generate-recommendations"

export default function AnalysisPage() {
  const { id } = useParams()
  const router = useRouter()
  const [analyzing, setAnalyzing] = useState(true)
  const [results, setResults] = useState<any>(null)

  useEffect(() => {
    async function runAIFlows() {
      try {
        // Simulation of feeding actual data from previous step
        // We use a delay to mimic complex computation
        setTimeout(() => {
          setResults({
            vulnerabilities: [
              { id: "v1", title: "Gap in North Perimeter", severity: "Alto", module: "Perimeter", desc: "Missing sensor coverage at the junction near the secondary power sub-station." },
              { id: "v2", title: "Access Terminal Malfunction", severity: "Medio Alto", module: "Access Control", desc: "The biometric reader at Door 4 intermittently accepts non-enrolled credentials." }
            ],
            risk: {
              overall: "Medio Alto",
              score: 68,
              matrix: { p: 4, i: 3 },
              mosler: { er: 42, label: "Medium-High Risk" }
            },
            recommendations: [
              { strategy: "Mitigation", priority: "High", title: "Install microwave barrier", desc: "Add complementary sensing to the North perimeter blind spot." },
              { strategy: "Avoidance", priority: "Medium", title: "Firmware Update", desc: "Upgrade biometric terminal firmware to patch terminal logic bypass." }
            ]
          })
          setAnalyzing(false)
        }, 2000)
      } catch (err) {
        console.error(err)
      }
    }
    runAIFlows()
  }, [])

  if (analyzing) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background flex-col gap-6">
        <div className="relative">
          <div className="w-24 h-24 rounded-full border-4 border-primary/20 animate-pulse" />
          <BrainCircuit className="absolute inset-0 m-auto h-12 w-12 text-primary animate-bounce" />
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-headline font-bold">Riesgos Connect AI</h2>
          <p className="text-muted-foreground animate-pulse">Running Mosler Matrix & Vulnerability Correlation...</p>
        </div>
      </div>
    )
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-4 border-b border-white/5 bg-background/80 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-xl font-headline font-semibold">Risk Analysis: {id}</h1>
          </div>
          <Button onClick={() => router.push(`/inspections/${id}/report`)} className="shadow-lg shadow-accent/20 bg-accent text-accent-foreground hover:bg-accent/90">
            <FileText className="mr-2 h-4 w-4" />
            Generate PDF Report
          </Button>
        </header>

        <main className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto w-full">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="glass-panel border-white/5 md:col-span-2 overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-primary to-accent" />
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-primary" />
                  Risk Summary
                </CardTitle>
                <CardDescription>Consolidated results from 5x5 and Mosler assessments.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-1 space-y-4 w-full">
                    <div className="space-y-2">
                      <div className="flex justify-between items-end">
                        <span className="text-sm font-medium text-muted-foreground">Overall Risk Level</span>
                        <span className="text-2xl font-bold text-risk-medio-alto">{results.risk.overall}</span>
                      </div>
                      <Progress value={results.risk.score} className="h-3 bg-white/5" indicatorClassName="bg-risk-medio-alto" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                        <p className="text-xs text-muted-foreground uppercase tracking-widest">Mosler ER</p>
                        <p className="text-xl font-bold">{results.risk.mosler.er}</p>
                        <p className="text-[10px] text-muted-foreground">Extremely Robust Model</p>
                      </div>
                      <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                        <p className="text-xs text-muted-foreground uppercase tracking-widest">Confidence Score</p>
                        <p className="text-xl font-bold">94%</p>
                        <p className="text-[10px] text-muted-foreground">Based on data density</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="shrink-0">
                    <RiskMatrix5x5 probability={results.risk.matrix.p} impact={results.risk.matrix.i} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-panel border-white/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShieldAlert className="h-5 w-5 text-risk-alto" />
                  Key Vulnerabilities
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-white/5">
                  {results.vulnerabilities.map((v: any) => (
                    <div key={v.id} className="p-4 hover:bg-white/5 transition-colors group cursor-default">
                      <div className="flex items-start justify-between mb-1">
                        <Badge variant="outline" className={v.severity === 'Alto' ? 'risk-badge-alto' : 'risk-badge-medio-alto'}>
                          {v.severity}
                        </Badge>
                        <span className="text-[10px] text-muted-foreground font-mono">{v.module}</span>
                      </div>
                      <h4 className="font-semibold text-sm mb-1 group-hover:text-primary transition-colors">{v.title}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-2">{v.desc}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-headline font-bold flex items-center gap-2">
              <Zap className="h-6 w-6 text-accent" />
              AI Recommendations
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {results.recommendations.map((rec: any, idx: number) => (
                <Card key={idx} className="glass-panel border-white/5 overflow-hidden group hover:border-primary/30 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5">
                  <div className={`h-1 w-full ${rec.priority === 'High' ? 'bg-risk-alto' : 'bg-risk-medio-alto'}`} />
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                            {rec.strategy}
                          </Badge>
                          <Badge variant="outline" className={rec.priority === 'High' ? 'border-risk-alto text-risk-alto' : 'border-risk-medio-alto text-risk-medio-alto'}>
                            {rec.priority} Priority
                          </Badge>
                        </div>
                        <h4 className="text-lg font-bold group-hover:text-primary transition-colors">{rec.title}</h4>
                      </div>
                      <div className="h-10 w-10 rounded-full bg-muted/50 flex items-center justify-center group-hover:bg-primary/20 group-hover:text-primary transition-all">
                        <ChevronRight className="h-5 w-5" />
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {rec.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
