
"use client"

import { cn } from "@/lib/utils"

interface RiskMatrix5x5Props {
  probability: number
  impact: number
}

export function RiskMatrix5x5({ probability, impact }: RiskMatrix5x5Props) {
  const levels = [5, 4, 3, 2, 1]
  const labels = ["Muy Alta", "Alta", "Media", "Baja", "Muy Baja"]

  const getCellColor = (p: number, i: number) => {
    const score = p * i
    if (score >= 15) return "bg-risk-alto/40 border-risk-alto"
    if (score >= 10) return "bg-risk-medio-alto/40 border-risk-medio-alto"
    if (score >= 5) return "bg-risk-medio-bajo/40 border-risk-medio-bajo"
    return "bg-risk-bajo/40 border-risk-bajo"
  }

  return (
    <div className="p-4 space-y-4">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground text-center">Matriz de Riesgo 5x5</h3>
      <div className="relative flex">
        {/* Impact Label Y-axis */}
        <div className="flex flex-col justify-around pr-4">
          {labels.map((label) => (
            <span key={label} className="text-[10px] text-muted-foreground vertical-text font-medium uppercase">{label}</span>
          ))}
        </div>
        
        <div className="grid grid-cols-5 grid-rows-5 gap-1 w-full aspect-square max-w-[300px] mx-auto">
          {levels.map((i) => (
            levels.map((p) => {
              const isActive = p === probability && (6-i) === impact
              return (
                <div 
                  key={`${p}-${i}`}
                  className={cn(
                    "border transition-all duration-500 rounded-sm flex items-center justify-center",
                    getCellColor(p, (6-i)),
                    isActive ? "ring-2 ring-white scale-110 z-10 shadow-lg" : "opacity-40"
                  )}
                >
                  {isActive && <div className="w-2 h-2 bg-white rounded-full animate-pulse" />}
                </div>
              )
            })
          ))}
        </div>
      </div>
      <div className="flex justify-around pl-10">
        {labels.reverse().map((label) => (
          <span key={label} className="text-[10px] text-muted-foreground font-medium uppercase">{label}</span>
        ))}
      </div>
      <div className="flex justify-center gap-10 pt-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-white rounded-full" />
          <span className="text-xs">Detected Risk Position</span>
        </div>
      </div>
    </div>
  )
}
