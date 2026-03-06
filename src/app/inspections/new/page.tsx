"use client"

import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ModuleSection } from "@/components/inspection/module-section"
import { Save, BrainCircuit, ArrowRight, ChevronLeft } from "lucide-react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const MODULE_DATA = {
  "Perimeter": [
    { id: "p1", name: "Physical Fencing", description: "Integrity and height of outer boundary fencing." },
    { id: "p2", name: "Clear Zones", description: "Adequate space on both sides of the perimeter." },
    { id: "p3", name: "Signage", description: "Warning signs present and legible." }
  ],
  "Illumination": [
    { id: "i1", name: "Perimeter Lighting", description: "Continuous lighting around outer boundaries." },
    { id: "i2", name: "Entry Points", description: "Specific lighting at gates and doors." },
    { id: "i3", name: "Emergency Lighting", description: "Backup lighting functionality." }
  ],
  "Access Control": [
    { id: "a1", name: "Entry Records", description: "Validation of logs for personnel entry." },
    { id: "a2", name: "Biometric Systems", description: "Status and accuracy of biometric hardware." },
    { id: "a3", name: "Visitor Management", description: "Process for registering non-employees." }
  ]
}

export default function NewInspection() {
  const router = useRouter()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("Perimeter")
  const [formData, setFormData] = useState<any>({
    clientName: "",
    location: "",
    inspectionId: "", // Inicializado vacío para evitar mismatch de hidratación
    modules: {}
  })

  // Generar el ID aleatorio solo en el cliente después del montaje
  useEffect(() => {
    setFormData((prev: any) => ({
      ...prev,
      inspectionId: `INS-${Math.floor(Math.random() * 900) + 100}`
    }))
  }, [])

  const handleUpdate = (module: string, itemId: string, data: any) => {
    setFormData((prev: any) => ({
      ...prev,
      modules: {
        ...prev.modules,
        [module]: {
          ...(prev.modules[module] || {}),
          [itemId]: { ...(prev.modules[module]?.[itemId] || {}), ...data }
        }
      }
    }))
  }

  const handleAnalysis = () => {
    toast({
      title: "Generating AI Analysis",
      description: "Processing checklist data through risk models...",
    })
    // Mock saving and navigating to analysis
    setTimeout(() => {
      router.push(`/inspections/${formData.inspectionId}/analysis`)
    }, 1500)
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-4 border-b border-white/5 sticky top-0 bg-background/80 backdrop-blur-md z-20">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-xl font-headline font-semibold">
              New Inspection: {formData.inspectionId || "..."}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="hidden md:flex">
              <Save className="mr-2 h-4 w-4" />
              Save Draft
            </Button>
            <Button size="sm" onClick={handleAnalysis} className="shadow-lg shadow-primary/20">
              <BrainCircuit className="mr-2 h-4 w-4" />
              Analyze Risks
            </Button>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 max-w-5xl mx-auto w-full">
          <div className="grid gap-6 mb-8">
            <Card className="glass-panel border-white/5">
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="client">Client Name</Label>
                    <Input 
                      id="client" 
                      placeholder="e.g. Acme Corp Logistics" 
                      className="bg-muted/50"
                      onChange={(e) => setFormData({...formData, clientName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Facility Location</Label>
                    <Input 
                      id="location" 
                      placeholder="e.g. North Sector Warehouse, TX" 
                      className="bg-muted/50"
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="Perimeter" onValueChange={setActiveTab} className="space-y-6">
            <div className="overflow-x-auto pb-2">
              <TabsList className="bg-muted/30 border border-white/5 p-1">
                {Object.keys(MODULE_DATA).map((mod) => (
                  <TabsTrigger 
                    key={mod} 
                    value={mod} 
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    {mod}
                  </TabsTrigger>
                ))}
                <TabsTrigger value="More" disabled className="opacity-50">...</TabsTrigger>
              </TabsList>
            </div>

            {Object.entries(MODULE_DATA).map(([modName, items]) => (
              <TabsContent key={modName} value={modName}>
                <ModuleSection 
                  title={modName} 
                  items={items} 
                  onUpdate={(id, data) => handleUpdate(modName, id, data)}
                />
              </TabsContent>
            ))}
            
            <div className="flex justify-between items-center pt-8">
              <Button variant="ghost" className="text-muted-foreground">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Previous Module
              </Button>
              <Button variant="secondary" className="group">
                Next Module
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </Tabs>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
