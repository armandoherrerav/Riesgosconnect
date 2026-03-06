
"use client"

import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, ShieldAlert, Navigation, Layers, Search, Info } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import dynamic from "next/dynamic"
import { Input } from "@/components/ui/input"

// Load Leaflet dynamically to avoid SSR errors
const MapView = dynamic(() => import("@/components/map/map-view"), { 
  ssr: false,
  loading: () => <div className="h-full w-full bg-slate-100 flex items-center justify-center text-slate-400 font-medium">Cargando mapa interactivo...</div>
})

const mockHotspots = [
  { id: 1, name: "Perímetro Norte", risk: "Alto", lat: 38.9072, lng: -77.0369, coords: "38.9072, -77.0369" },
  { id: 2, name: "Acceso Puerta 4", risk: "Medio Alto", lat: 38.9080, lng: -77.0350, coords: "38.9080, -77.0350" },
  { id: 3, name: "Subestación Eléctrica", risk: "Crítico", lat: 38.9065, lng: -77.0380, coords: "38.9065, -77.0380" },
]

export default function MapPage() {
  const [selectedSpot, setSelectedSpot] = useState<any>(null)
  const [mapCenter, setMapCenter] = useState<[number, number]>([38.9072, -77.0369])

  const handleSelectSpot = (spot: any) => {
    setSelectedSpot(spot)
    setMapCenter([spot.lat, spot.lng])
  }

  const handleMyLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setMapCenter([position.coords.latitude, position.coords.longitude])
      })
    }
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-4 border-b border-white/5 sticky top-0 bg-background/80 backdrop-blur-md z-20">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-xl font-headline font-semibold">Mapa Interactivo de Riesgos</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative hidden md:block">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Buscar ubicación..." className="pl-8 h-8 w-64 bg-muted/50 text-xs" />
            </div>
            <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5">
              <Layers className="mr-2 h-4 w-4" /> Capas
            </Button>
            <Button size="sm" className="bg-primary shadow-lg shadow-primary/20" onClick={handleMyLocation}>
              <Navigation className="mr-2 h-4 w-4" /> Mi Ubicación
            </Button>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 space-y-6">
          <div className="grid lg:grid-cols-4 gap-6 h-[calc(100vh-180px)]">
            <div className="lg:col-span-3 relative rounded-2xl border border-white/10 overflow-hidden shadow-2xl bg-white/5">
              <MapView 
                hotspots={mockHotspots} 
                onSelectSpot={handleSelectSpot} 
                center={mapCenter} 
              />
              
              {/* Floating Map Legend */}
              <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm border border-slate-200 p-3 rounded-xl text-xs z-[1000] shadow-xl text-slate-800 space-y-2 pointer-events-auto">
                <p className="font-bold uppercase tracking-tight text-[10px] text-slate-400">Niveles de Riesgo</p>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                    <span>Crítico</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                    <span>Alto</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                    <span>Medio</span>
                  </div>
                </div>
              </div>

              {/* Coordinates Indicator */}
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm border border-slate-200 p-3 rounded-xl text-[10px] font-mono z-[1000] shadow-lg text-slate-800 pointer-events-none">
                <div className="flex items-center gap-2">
                  <MapPin className="h-3 w-3 text-primary" />
                  <span>{mapCenter[0].toFixed(5)}° N, {mapCenter[1].toFixed(5)}° W</span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <Card className="glass-panel border-white/5 h-full overflow-hidden">
                <CardHeader className="border-b border-white/5 bg-primary/5">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <ShieldAlert className="h-5 w-5 text-accent" />
                    Vulnerabilidades
                  </CardTitle>
                  <CardDescription className="text-xs">Puntos detectados en auditoría.</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  {selectedSpot ? (
                    <div className="p-6 space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                      <div className="space-y-1">
                        <div className="flex justify-between items-center">
                          <h3 className="font-bold text-xl">{selectedSpot.name}</h3>
                          <Badge className={
                            selectedSpot.risk === 'Crítico' ? 'bg-red-500' : 
                            selectedSpot.risk === 'Alto' ? 'bg-orange-500' : 'bg-yellow-500'
                          }>
                            {selectedSpot.risk}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">Última actualización: Hace 2 días</p>
                      </div>

                      <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
                        <div className="space-y-1">
                          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Localización</p>
                          <p className="text-sm font-mono text-primary flex items-center gap-2">
                            <Navigation className="h-3 w-3" />
                            {selectedSpot.coords}
                          </p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Detalle</p>
                          <p className="text-sm text-slate-300 leading-relaxed">Punto ciego detectado cerca de la infraestructura crítica de energía.</p>
                        </div>
                      </div>

                      <div className="pt-2">
                        <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" size="sm">
                          <Info className="mr-2 h-4 w-4" />
                          Ver Reporte Completo
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-6 space-y-6">
                      <div className="flex flex-col items-center justify-center py-8 text-center space-y-3 opacity-60">
                        <div className="h-12 w-12 rounded-full bg-white/5 flex items-center justify-center">
                          <MapPin className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <p className="text-sm text-muted-foreground italic">Selecciona un marcador en el mapa para analizar los hallazgos.</p>
                      </div>
                      
                      <div className="space-y-3">
                        <p className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest border-b border-white/5 pb-2">Hallazgos Recientes</p>
                        <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                          {mockHotspots.map(spot => (
                            <button 
                              key={spot.id}
                              onClick={() => handleSelectSpot(spot)}
                              className={`w-full text-left p-3 rounded-xl transition-all flex justify-between items-center group ${
                                selectedSpot?.id === spot.id 
                                  ? 'bg-primary/20 border-primary/30 ring-1 ring-primary/50' 
                                  : 'bg-white/5 border border-transparent hover:border-white/10 hover:bg-white/10'
                              }`}
                            >
                              <div className="flex flex-col gap-0.5">
                                <span className="text-sm font-semibold group-hover:text-primary transition-colors">{spot.name}</span>
                                <span className="text-[10px] text-muted-foreground font-mono">{spot.lat.toFixed(3)}, {spot.lng.toFixed(3)}</span>
                              </div>
                              <Badge variant="outline" className={`text-[9px] h-5 scale-90 ${
                                spot.risk === 'Crítico' ? 'border-red-500/50 text-red-400' : 'border-orange-500/50 text-orange-400'
                              }`}>{spot.risk}</Badge>
                            </button>
                          ))}
                        </div>
                      </div>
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
