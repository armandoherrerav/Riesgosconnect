
"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import { Camera, MapPin, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ChecklistItem {
  id: string
  name: string
  description: string
}

interface ModuleSectionProps {
  title: string
  items: ChecklistItem[]
  onUpdate: (itemId: string, data: any) => void
}

export function ModuleSection({ title, items, onUpdate }: ModuleSectionProps) {
  return (
    <Card className="glass-panel border-white/5 overflow-hidden">
      <CardHeader className="bg-primary/5 border-b border-white/5">
        <CardTitle className="text-xl flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-primary" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-8">
        {items.map((item) => (
          <div key={item.id} className="space-y-4 pb-8 border-b border-white/5 last:border-0 last:pb-0">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-1">
                <h4 className="font-semibold text-lg">{item.name}</h4>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <Label className="text-xs uppercase tracking-wider text-muted-foreground">Status</Label>
                <RadioGroup 
                  defaultValue="OK" 
                  className="flex gap-4"
                  onValueChange={(val) => onUpdate(item.id, { status: val })}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="OK" id={`${item.id}-ok`} className="text-risk-bajo border-risk-bajo" />
                    <Label htmlFor={`${item.id}-ok`} className="text-risk-bajo">OK</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Deficient" id={`${item.id}-def`} className="text-risk-medio-bajo border-risk-medio-bajo" />
                    <Label htmlFor={`${item.id}-def`} className="text-risk-medio-bajo">Deficient</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Critical" id={`${item.id}-crit`} className="text-risk-alto border-risk-alto" />
                    <Label htmlFor={`${item.id}-crit`} className="text-risk-alto">Critical</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label className="text-xs uppercase tracking-wider text-muted-foreground">Score (1-5)</Label>
                <div className="flex items-center gap-4">
                  <Slider 
                    defaultValue={[5]} 
                    max={5} 
                    min={1} 
                    step={1} 
                    className="flex-1"
                    onValueChange={(val) => onUpdate(item.id, { score: val[0] })}
                  />
                  <span className="font-bold text-lg w-8 text-center text-primary">5</span>
                </div>
              </div>

              <div className="flex items-end gap-2">
                <Button variant="secondary" size="sm" className="flex-1 h-10">
                  <Camera className="mr-2 h-4 w-4" />
                  Attach Photo
                </Button>
                <Button variant="outline" size="icon" className="h-10 w-10">
                  <MapPin className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-wider text-muted-foreground">Observations</Label>
              <Textarea 
                placeholder="Enter detailed observations..." 
                className="bg-muted/30 min-h-[80px]"
                onChange={(e) => onUpdate(item.id, { observations: e.target.value })}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
