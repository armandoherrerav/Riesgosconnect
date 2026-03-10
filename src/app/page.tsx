
"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ShieldCheck, ArrowRight, Info } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function LoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulación de autenticación
    setTimeout(() => {
      router.push('/dashboard')
    }, 1200)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4 relative overflow-hidden">
      {/* Elementos visuales de fondo */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/20 rounded-full blur-[128px]" />
      <div className="absolute bottom-0 -right-4 w-72 h-72 bg-accent/20 rounded-full blur-[128px]" />

      <div className="w-full max-w-md space-y-8 z-10">
        <div className="text-center space-y-4">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary shadow-2xl shadow-primary/20">
            <ShieldCheck className="h-10 w-10 text-primary-foreground" />
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl font-headline font-bold">Riesgos<span className="text-accent">Connect</span></h1>
            <p className="text-muted-foreground">Advanced Physical Security Risk Assessment</p>
          </div>
        </div>

        <Card className="glass-panel border-white/5">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-center">Acceso</CardTitle>
            <CardDescription className="text-center">
              Dame el email y password
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Alert className="bg-primary/10 border-primary/20">
              <Info className="h-4 w-4 text-primary" />
              <AlertTitle className="text-xs font-bold uppercase tracking-wider">Acceso de Demostración</AlertTitle>
              <AlertDescription className="text-xs text-muted-foreground">
                Email: <span className="text-foreground font-mono">admin@riesgosconnect.com</span><br />
                Password: <span className="text-foreground font-mono">password123</span>
              </AlertDescription>
            </Alert>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <div className="relative">
                  <Input 
                    id="email" 
                    placeholder="admin@riesgosconnect.com" 
                    type="email" 
                    required 
                    className="bg-muted/50 border-white/10"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link href="#" className="text-xs text-primary hover:underline">¿Olvidaste tu contraseña?</Link>
                </div>
                <div className="relative">
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="••••••••"
                    required 
                    className="bg-muted/50 border-white/10"
                  />
                </div>
              </div>
              <Button 
                type="submit" 
                className="w-full h-12 text-lg font-medium group" 
                disabled={loading}
              >
                {loading ? "Autenticando..." : (
                  <>
                    Sign In
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="text-center space-y-3">
          <p className="text-sm text-muted-foreground">
            Acceso seguro y cifrado solo para personal autorizado.
          </p>
          <div className="pt-2 border-t border-white/5 space-y-1">
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/40 font-bold">
              Operado por: <span className="text-primary/60">Onsidetech</span>
            </p>
            <p className="text-[10px] text-muted-foreground/40 font-medium">
              Soporte: <a href="mailto:contacto@onsidetech.com" className="hover:text-primary transition-colors underline underline-offset-2">contacto@onsidetech.com</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
