
"use client"

import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, ShieldAlert, Navigation, Layers, ZoomIn, ZoomOut } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

const mockHotspots = [
  { id: 1, name: "Perímetro Norte", risk: "Alto", x: "35%", y: "20%", coords: "38.9072, -77.0369" },
  { id: 2, name: "Acceso Puerta 4", risk: "Medio Alto", x: "65%", y: "45%", coords: "38.9080, -77.0350" },
  { id: 3, name: "Subestación Eléctrica", risk: "Crítico", x: "20%", y: "75%", coords: "38.9065, -77.0380" },
]

export default function MapPage() {
  const [selectedSpot, setSelectedSpot] = useState<any>(null)

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-4 border-b border-white/5 sticky top-0 bg-background/80 backdrop-blur-md z-20">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-xl font-headline font-semibold">Site Map & Geolocation</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm"><Layers className="mr-2 h-4 w-4" /> Layers</Button>
            <Button size="sm" className="bg-primary"><Navigation className="mr-2 h-4 w-4" /> My Location</Button>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 space-y-6">
          <div className="grid lg:grid-cols-4 gap-6 h-[calc(100vh-180px)]">
            <div className="lg:col-span-3 relative bg-slate-900 rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
              {/* Mock Map Background */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-40 grayscale"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5ce?auto=format&fit=crop&q=80&w=2000')` }}
              />
              
              {/* Grid Lines Overlay */}
              <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, #ffffff10 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

              {/* Hotspots */}
              {mockHotspots.map((spot) => (
                <button
                  key={spot.id}
                  className="absolute group transition-transform hover:scale-125"
                  style={{ left: spot.x, top: spot.y }}
                  onClick={() => setSelectedSpot(spot)}
                >
                  <div className={`p-2 rounded-full shadow-lg ${
                    spot.risk === 'Alto' || spot.risk === 'Crítico' ? 'bg-red-500 animate-pulse' : 'bg-orange-500'
                  }`}>
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-black/80 backdrop-blur-md px-2 py-1 rounded text-[10px] text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                    {spot.name}
                  </div>
                </button>
              ))}

              {/* Map Controls */}
              <div className="absolute bottom-6 right-6 flex flex-col gap-2">
                <Button size="icon" variant="secondary" className="rounded-full shadow-lg"><ZoomIn className="h-4 w-4" /></Button>
                <Button size="icon" variant="secondary" className="rounded-full shadow-lg"><ZoomOut className="h-4 w-4" /></Button>
              </div>

              {/* Coordinates Indicator */}
              <div className="absolute bottom-6 left-6 bg-black/60 backdrop-blur-md border border-white/10 p-3 rounded-lg text-xs font-mono">
                <p className="text-muted-foreground uppercase tracking-tighter mb-1">Cursor Location</p>
                <p className="text-primary">38.9072° N, 77.0369° W</p>
              </div>
            </div>

            <div className="space-y-6">
              <Card className="glass-panel border-white/5 h-full">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <ShieldAlert className="h-5 w-5 text-accent" />
                    Hotspots Details
                  </CardTitle>
                  <CardDescription>Selected site vulnerabilities on the map.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {selectedSpot ? (
                    <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                      <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
                        <div className="flex justify-between items-start">
                          <h3 className="font-bold text-lg">{selectedSpot.name}</h3>
                          <Badge className={selectedSpot.risk === 'Crítico' ? 'bg-red-600' : 'bg-orange-600'}>
                            {selectedSpot.risk}
                          </Badge>
                        </div>
                        <div className="space-y-2">
                          <p className="text-xs text-muted-foreground uppercase tracking-widest">Exact Coordinates</p>
                          <div className="flex items-center gap-2 text-sm font-mono text-primary">
                            <Navigation className="h-3 w-3" />
                            {selectedSpot.coords}
                          </div>
                        </div>
                        <Button className="w-full mt-4" size="sm">
                          View Inspection Data
                        </Button>
                      </div>
                      
                      <div className="p-4 rounded-xl border border-dashed border-white/10 text-center space-y-2">
                        <p className="text-sm text-muted-foreground">Next audit scheduled:</p>
                        <p className="font-bold">June 15, 2024</p>
                      </div>
                    </div>
                  ) : (
                    <div className="h-64 flex flex-col items-center justify-center text-center p-6 border border-dashed border-white/10 rounded-xl">
                      <MapPin className="h-10 w-10 text-muted-foreground mb-4 opacity-20" />
                      <p className="text-sm text-muted-foreground italic">Selecciona un punto en el mapa para ver la ubicación exacta y detalles del riesgo.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
