
"use client"

import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, ShieldAlert, Navigation, Layers, Search } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useState, useMemo } from "react"
import dynamic from "next/dynamic"
import { Input } from "@/components/ui/input"

// Load Leaflet dynamically to avoid SSR errors
const MapView = dynamic(() => import("@/components/map/map-view"), { 
  ssr: false,
  loading: () => <div className="h-full w-full bg-slate-900 flex items-center justify-center text-muted-foreground">Cargando mapa interactivo...</div>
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
            <Button variant="outline" size="sm"><Layers className="mr-2 h-4 w-4" /> Capas</Button>
            <Button size="sm" className="bg-primary" onClick={handleMyLocation}>
              <Navigation className="mr-2 h-4 w-4" /> Mi Ubicación
            </Button>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 space-y-6">
          <div className="grid lg:grid-cols-4 gap-6 h-[calc(100vh-180px)]">
            <div className="lg:col-span-3 relative rounded-2xl border border-white/10 overflow-hidden shadow-2xl bg-slate-900">
              <MapView 
                hotspots={mockHotspots} 
                onSelectSpot={handleSelectSpot} 
                center={mapCenter} 
              />
              
              {/* Coordinates Indicator */}
              <div className="absolute bottom-6 left-6 bg-black/60 backdrop-blur-md border border-white/10 p-3 rounded-lg text-xs font-mono z-[1000] pointer-events-none">
                <p className="text-muted-foreground uppercase tracking-tighter mb-1">Centro del Mapa</p>
                <p className="text-primary">{mapCenter[0].toFixed(4)}° N, {mapCenter[1].toFixed(4)}° W</p>
              </div>
            </div>

            <div className="space-y-6">
              <Card className="glass-panel border-white/5 h-full">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <ShieldAlert className="h-5 w-5 text-accent" />
                    Detalles de Ubicación
                  </CardTitle>
                  <CardDescription>Puntos de vulnerabilidad detectados.</CardDescription>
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
                          <p className="text-xs text-muted-foreground uppercase tracking-widest">Coordenadas Exactas</p>
                          <div className="flex items-center gap-2 text-sm font-mono text-primary">
                            <Navigation className="h-3 w-3" />
                            {selectedSpot.coords}
                          </div>
                        </div>
                        <Button className="w-full mt-4" size="sm">
                          Ver Inspección Detallada
                        </Button>
                      </div>
                      
                      <div className="p-4 rounded-xl border border-dashed border-white/10 text-center space-y-2">
                        <p className="text-sm text-muted-foreground">Próxima auditoría programada:</p>
                        <p className="font-bold">15 de Junio, 2024</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <p className="text-sm text-muted-foreground italic mb-4">Selecciona un marcador en el mapa para ver los detalles.</p>
                      <div className="space-y-2">
                        <p className="text-xs font-bold uppercase text-muted-foreground">Hotspots Recientes</p>
                        {mockHotspots.map(spot => (
                          <button 
                            key={spot.id}
                            onClick={() => handleSelectSpot(spot)}
                            className="w-full text-left p-3 rounded-lg hover:bg-white/5 border border-transparent hover:border-white/10 transition-all flex justify-between items-center"
                          >
                            <span className="text-sm font-medium">{spot.name}</span>
                            <Badge variant="outline" className="text-[10px] scale-90">{spot.risk}</Badge>
                          </button>
                        ))}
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
