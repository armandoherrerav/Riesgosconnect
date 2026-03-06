
"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { Camera, MapPin, CheckCircle2, Loader2, Plus, Trash2, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

interface ChecklistItem {
  id: string
  name: string
  description: string
  gpsCoordinates?: {
    latitude: number
    longitude: number
  }
}

interface ItemEntry {
  id: string
  locationName: string
  status: string
  score: number
  observations: string
  coords?: { lat: number, lng: number }
  photoUrl?: string
}

interface ModuleSectionProps {
  title: string
  items: ChecklistItem[]
  onUpdate: (itemId: string, data: any) => void
}

export function ModuleSection({ title, items, onUpdate }: ModuleSectionProps) {
  const { toast } = useToast()
  const [loadingGps, setLoadingGps] = useState<string | null>(null)
  
  // State to manage multiple entries per checklist item
  const [entries, setEntries] = useState<Record<string, ItemEntry[]>>(() => {
    const initial: Record<string, ItemEntry[]> = {}
    items.forEach(item => {
      initial[item.id] = [{
        id: 'default-' + item.id,
        locationName: '',
        status: 'OK',
        score: 5,
        observations: ''
      }]
    })
    return initial
  })

  const handleAddEntry = (itemId: string) => {
    const newEntry: ItemEntry = {
      id: Math.random().toString(36).substr(2, 9),
      locationName: '',
      status: 'OK',
      score: 5,
      observations: ''
    }
    
    const updatedModuleEntries = [...(entries[itemId] || []), newEntry]
    const nextEntries = {
      ...entries,
      [itemId]: updatedModuleEntries
    }
    
    setEntries(nextEntries)
    onUpdate(itemId, { entries: updatedModuleEntries })

    toast({
      title: "Nueva área añadida",
      description: "Se ha agregado una nueva ubicación para este ítem.",
    })
  }

  const handleRemoveEntry = (itemId: string, entryId: string) => {
    if (entries[itemId].length <= 1) return
    
    const updatedModuleEntries = entries[itemId].filter(e => e.id !== entryId)
    const nextEntries = {
      ...entries,
      [itemId]: updatedModuleEntries
    }
    
    setEntries(nextEntries)
    onUpdate(itemId, { entries: updatedModuleEntries })
  }

  const handleUpdateEntry = (itemId: string, entryId: string, data: Partial<ItemEntry>) => {
    const updatedModuleEntries = entries[itemId].map(entry => 
      entry.id === entryId ? { ...entry, ...data } : entry
    )
    
    const nextEntries = {
      ...entries,
      [itemId]: updatedModuleEntries
    }
    
    setEntries(nextEntries)
    onUpdate(itemId, { entries: updatedModuleEntries })
  }

  const handleGetLocation = (itemId: string, entryId: string) => {
    const loadingKey = `${itemId}-${entryId}`
    setLoadingGps(loadingKey)
    
    if (!navigator.geolocation) {
      toast({
        variant: "destructive",
        title: "No soportado",
        description: "Tu navegador no soporta geolocalización.",
      })
      setLoadingGps(null)
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newCoords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        }
        
        handleUpdateEntry(itemId, entryId, { coords: newCoords })
        setLoadingGps(null)
        
        toast({
          title: "Ubicación exacta capturada",
          description: `Lat: ${newCoords.lat.toFixed(6)}, Lng: ${newCoords.lng.toFixed(6)}`,
        })
      },
      (error) => {
        console.error("Error obteniendo ubicación:", error)
        setLoadingGps(null)
        toast({
          variant: "destructive",
          title: "Error de ubicación",
          description: "No se pudo obtener la ubicación exacta. Verifique los permisos de GPS.",
        })
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    )
  }

  return (
    <Card className="glass-panel border-white/5 overflow-hidden">
      <CardHeader className="bg-primary/5 border-b border-white/5">
        <CardTitle className="text-xl flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-primary" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0 md:p-6 space-y-12">
        {items.map((item) => (
          <div key={item.id} className="p-4 md:p-0 space-y-6 pb-12 border-b border-white/5 last:border-0 last:pb-0">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h4 className="font-bold text-xl text-primary/90">{item.name}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => handleAddEntry(item.id)}
                className="border-primary/20 hover:bg-primary/10 text-primary self-start md:self-center"
              >
                <Plus className="mr-2 h-4 w-4" />
                Añadir Área/Ubicación
              </Button>
            </div>

            <div className="space-y-6">
              {entries[item.id]?.map((entry, index) => (
                <div 
                  key={entry.id} 
                  className={cn(
                    "p-6 rounded-2xl bg-white/5 border border-white/5 relative group/entry transition-all animate-in fade-in slide-in-from-right-2 duration-300",
                    entries[item.id].length > 1 && "ring-1 ring-primary/10"
                  )}
                >
                  {entries[item.id].length > 1 && (
                    <div className="absolute -top-3 left-4 px-2 bg-background border border-primary/20 rounded text-[10px] font-bold text-primary uppercase tracking-widest">
                      Entrada {index + 1}
                    </div>
                  )}

                  <div className="flex flex-col gap-6">
                    <div className="grid md:grid-cols-2 gap-6 items-start">
                      <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                          <Building2 className="h-3 w-3" /> Nombre del Área / Ubicación
                        </Label>
                        <Input 
                          placeholder="Ej: Parqueadero Edificio 1, Parqueadero Proveedores..." 
                          className="bg-background/50 border-white/10"
                          value={entry.locationName}
                          onChange={(e) => handleUpdateEntry(item.id, entry.id, { locationName: e.target.value })}
                        />
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <Label className="text-xs uppercase tracking-wider text-muted-foreground">Estado de Inspección</Label>
                        <RadioGroup 
                          value={entry.status} 
                          className="flex gap-3 md:gap-4"
                          onValueChange={(val) => handleUpdateEntry(item.id, entry.id, { status: val })}
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="OK" id={`${entry.id}-ok`} className="text-risk-bajo border-risk-bajo" />
                            <Label htmlFor={`${entry.id}-ok`} className="text-risk-bajo text-xs cursor-pointer">OK</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Deficient" id={`${entry.id}-def`} className="text-risk-medio-bajo border-risk-medio-bajo" />
                            <Label htmlFor={`${entry.id}-def`} className="text-risk-medio-bajo text-xs cursor-pointer">Defic.</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Critical" id={`${entry.id}-crit`} className="text-risk-alto border-risk-alto" />
                            <Label htmlFor={`${entry.id}-crit`} className="text-risk-alto text-xs cursor-pointer">Crít.</Label>
                          </div>
                        </RadioGroup>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 items-center">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Calificación de Riesgo</Label>
                          <span className={cn(
                            "font-bold text-lg",
                            entry.score >= 4 ? "text-risk-bajo" : entry.score >= 2 ? "text-risk-medio-bajo" : "text-risk-alto"
                          )}>{entry.score}</span>
                        </div>
                        <Slider 
                          value={[entry.score]} 
                          max={5} 
                          min={1} 
                          step={1} 
                          className="w-full"
                          onValueChange={(val) => handleUpdateEntry(item.id, entry.id, { score: val[0] })}
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <Button variant="secondary" size="sm" className="flex-1 h-11 bg-white/5 hover:bg-white/10 border border-white/5">
                          <Camera className="mr-2 h-4 w-4" />
                          Capturar Evidencia
                        </Button>
                        <Button 
                          variant={entry.coords ? "default" : "outline"} 
                          size="icon" 
                          className={cn("h-11 w-11 transition-all shrink-0", entry.coords && "bg-accent text-accent-foreground")}
                          onClick={() => handleGetLocation(item.id, entry.id)}
                          disabled={loadingGps === `${item.id}-${entry.id}`}
                        >
                          {loadingGps === `${item.id}-${entry.id}` ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <MapPin className="h-4 w-4" />
                          )}
                        </Button>
                        {entries[item.id].length > 1 && (
                          <Button 
                            variant="destructive" 
                            size="icon" 
                            className="h-11 w-11 shrink-0 opacity-40 hover:opacity-100 transition-opacity"
                            onClick={() => handleRemoveEntry(item.id, entry.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>

                    {entry.coords && (
                      <div className="flex items-center gap-2 text-[10px] font-mono text-accent bg-accent/10 px-3 py-1.5 rounded-lg border border-accent/20 w-fit">
                        <MapPin className="h-3 w-3" />
                        COORDENADA EXACTA: {entry.coords.lat.toFixed(6)}, {entry.coords.lng.toFixed(6)}
                      </div>
                    )}

                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground">Observaciones de Campo</Label>
                      <Textarea 
                        placeholder="Describa hallazgos, vulnerabilidades o detalles específicos del área..." 
                        className="bg-background/30 border-white/5 min-h-[100px] resize-none focus:bg-background/50 transition-all"
                        value={entry.observations}
                        onChange={(e) => handleUpdateEntry(item.id, entry.id, { observations: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
