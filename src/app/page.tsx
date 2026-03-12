
"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ShieldCheck, ArrowRight, Info, Loader2 } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useAuth, useUser } from "@/firebase"
import { signInWithEmailAndPassword } from "firebase/auth"
import { useToast } from "@/hooks/use-toast"

export default function LoginPage() {
  const router = useRouter()
  const auth = useAuth()
  const { user, isUserLoading } = useUser()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  useEffect(() => {
    if (user && !isUserLoading) {
      router.push('/dashboard')
    }
  }, [user, isUserLoading, router])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await signInWithEmailAndPassword(auth, email, password)
      toast({
        title: "Sesión iniciada",
        description: "Bienvenido a Riesgos Connect.",
      })
      router.push('/dashboard')
    } catch (error: any) {
      console.error("Login error:", error)
      toast({
        variant: "destructive",
        title: "Error de acceso",
        description: "Credenciales inválidas o error de conexión.",
      })
    } finally {
      setLoading(false)
    }
  }

  if (isUserLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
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
              Ingrese sus credenciales de auditor
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Alert className="bg-primary/10 border-primary/20">
              <Info className="h-4 w-4 text-primary" />
              <AlertTitle className="text-xs font-bold uppercase tracking-wider">Modo Producción</AlertTitle>
              <AlertDescription className="text-xs text-muted-foreground">
                Utilice su cuenta corporativa asignada por el administrador.
              </AlertDescription>
            </Alert>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Correo Electrónico</Label>
                <div className="relative">
                  <Input 
                    id="email" 
                    placeholder="admin@riesgosconnect.com" 
                    type="email" 
                    required 
                    className="bg-muted/50 border-white/10"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Contraseña</Label>
                  <Link href="#" className="text-xs text-primary hover:underline">¿Olvidaste tu contraseña?</Link>
                </div>
                <div className="relative">
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="••••••••"
                    required 
                    className="bg-muted/50 border-white/10"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>
              <Button 
                type="submit" 
                className="w-full h-12 text-lg font-medium group" 
                disabled={loading}
              >
                {loading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    Iniciar Sesión
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="text-center space-y-6">
          <p className="text-sm text-muted-foreground">
            Acceso seguro y cifrado solo para personal autorizado.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-6 border-t border-white/10 text-[11px] font-bold uppercase tracking-[0.15em]">
            <div className="flex items-center gap-2">
              <span className="text-white/50">Operado por:</span>
              <span className="text-white tracking-widest">Onsidetech</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-white/50">Soporte:</span>
              <a 
                href="mailto:contacto@onsidetech.com" 
                className="text-white hover:text-primary transition-colors underline underline-offset-4 decoration-white/20 hover:decoration-primary"
              >
                contacto@onsidetech.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
