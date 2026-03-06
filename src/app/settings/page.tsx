"use client"

import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  User, 
  ShieldCheck, 
  Share2, 
  Gift, 
  Copy, 
  Check, 
  Bell, 
  Lock, 
  Palette, 
  Award,
  Users,
  ExternalLink
} from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export default function SettingsPage() {
  const { toast } = useToast()
  const [copied, setCopied] = useState(false)
  const referralCode = "RIESGOS-ALEX-2024"
  const referralLink = `https://riesgosconnect.app/signup?ref=${referralCode}`

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink)
    setCopied(true)
    toast({
      title: "Enlace Copiado",
      description: "Tu link de referidos está listo para ser compartido.",
    })
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-white/5 sticky top-0 bg-background/80 backdrop-blur-md z-30">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-xl font-headline font-semibold">Configuración del Sistema</h1>
          </div>
        </header>
        
        <main className="flex-1 p-6 md:p-10 space-y-8 max-w-5xl mx-auto w-full">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold">Panel de Control de Usuario</h2>
            <p className="text-muted-foreground">Gestiona tu perfil profesional, preferencias y programa de crecimiento.</p>
          </div>

          <Tabs defaultValue="referrals" className="space-y-6">
            <TabsList className="bg-white/5 border border-white/10 p-1 h-auto grid grid-cols-2 md:grid-cols-4 gap-1">
              <TabsTrigger value="profile" className="data-[state=active]:bg-primary py-2.5">
                <User className="h-4 w-4 mr-2" /> Mi Perfil
              </TabsTrigger>
              <TabsTrigger value="referrals" className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground py-2.5">
                <Share2 className="h-4 w-4 mr-2" /> Programa Referidos
              </TabsTrigger>
              <TabsTrigger value="notifications" className="data-[state=active]:bg-primary py-2.5">
                <Bell className="h-4 w-4 mr-2" /> Notificaciones
              </TabsTrigger>
              <TabsTrigger value="security" className="data-[state=active]:bg-primary py-2.5">
                <Lock className="h-4 w-4 mr-2" /> Seguridad
              </TabsTrigger>
            </TabsList>

            {/* SECCIÓN DE REFERIDOS - ESTRATEGIA DE CRECIMIENTO */}
            <TabsContent value="referrals" className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="md:col-span-2 glass-panel border-white/10 bg-gradient-to-br from-accent/10 to-transparent">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-2xl font-headline font-bold flex items-center gap-2">
                          <Gift className="h-6 w-6 text-accent" />
                          Gana con Riesgos Connect
                        </CardTitle>
                        <CardDescription>Refiere a otros inspectores y obtén beneficios exclusivos.</CardDescription>
                      </div>
                      <Badge variant="outline" className="bg-accent/20 text-accent border-accent/30 animate-pulse">
                        PROGRAMA ELITE
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    <div className="space-y-4">
                      <Label className="text-xs uppercase font-bold tracking-widest text-muted-foreground">Tu Enlace Personal de Invitación</Label>
                      <div className="flex gap-2">
                        <Input 
                          readOnly 
                          value={referralLink} 
                          className="bg-background/50 border-white/10 font-mono text-xs"
                        />
                        <Button 
                          onClick={copyToClipboard}
                          className={copied ? "bg-green-600 hover:bg-green-700" : "bg-accent text-accent-foreground hover:bg-accent/90"}
                        >
                          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                      {[
                        { label: "Referidos Totales", val: "12", icon: Users },
                        { label: "Créditos Ganados", val: "$240", icon: Award },
                        { label: "Nivel de Socio", val: "Plata", icon: ShieldCheck },
                      ].map((stat, i) => (
                        <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <stat.icon className="h-3 w-3" />
                            <span className="text-[10px] font-bold uppercase">{stat.label}</span>
                          </div>
                          <p className="text-xl font-bold">{stat.val}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-panel border-white/10">
                  <CardHeader>
                    <CardTitle className="text-lg">Próximo Regalo</CardTitle>
                    <CardDescription>Faltan 3 referidos para tu próxima meta.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-primary/10 border border-primary/20 space-y-4">
                      <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                        <Award className="h-8 w-8 text-primary" />
                      </div>
                      <div className="text-center space-y-1">
                        <p className="text-sm font-bold">Certificación Premium Gratis</p>
                        <p className="text-[10px] text-muted-foreground leading-relaxed">Desbloquea todos los módulos de auditoría avanzada por un año.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] font-bold uppercase">
                        <span>Progreso</span>
                        <span className="text-primary">70%</span>
                      </div>
                      <Progress value={70} className="h-2" />
                    </div>
                    <Button variant="outline" className="w-full border-white/10 text-xs">
                      Ver Historial de Regalos
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="glass-panel border-white/5 bg-white/5">
                  <CardHeader>
                    <CardTitle className="text-sm">¿Cómo funciona?</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      "Comparte tu link con colegas del sector.",
                      "Cuando se registren y realicen su primera inspección...",
                      "Ambos reciben créditos para la plataforma y medallas de reconocimiento."
                    ].map((step, i) => (
                      <div key={i} className="flex gap-3 items-start">
                        <div className="w-5 h-5 rounded-full bg-accent/20 text-accent flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">{i+1}</div>
                        <p className="text-xs text-muted-foreground">{step}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
                <Card className="glass-panel border-white/5 bg-white/5">
                  <CardHeader>
                    <CardTitle className="text-sm">Beneficios Corporativos</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Si eres parte de una organización de seguridad, puedes generar enlaces de equipo para centralizar los beneficios y mejorar la visibilidad de tu marca en los reportes generados.
                    </p>
                    <Button variant="link" className="p-0 text-accent text-xs h-auto">
                      Saber más sobre cuentas de equipo <ExternalLink className="ml-1 h-3 w-3" />
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* SECCIÓN DE PERFIL */}
            <TabsContent value="profile">
              <Card className="glass-panel border-white/10">
                <CardHeader>
                  <CardTitle>Perfil del Inspector</CardTitle>
                  <CardDescription>Esta información aparecerá en la portada de tus reportes técnicos.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nombre Completo</Label>
                      <Input id="name" defaultValue="Alex Rodriguez" className="bg-background/50 border-white/10" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="title">Título Profesional / Especialidad</Label>
                      <Input id="title" defaultValue="Auditor de Seguridad Física Senior" className="bg-background/50 border-white/10" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Correo Electrónico Corporativo</Label>
                      <Input id="email" defaultValue="alex.rodriguez@riesgosconnect.com" className="bg-background/50 border-white/10" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cert">Número de Certificación</Label>
                      <Input id="cert" defaultValue="ASIS-CPP-74829" className="bg-background/50 border-white/10" />
                    </div>
                  </div>
                  <div className="pt-4 flex justify-end">
                    <Button className="bg-primary shadow-lg shadow-primary/20">Guardar Cambios de Perfil</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notifications">
              <Card className="glass-panel border-white/10">
                <CardHeader>
                  <CardTitle>Canales de Comunicación</CardTitle>
                  <CardDescription>Configura cómo deseas recibir las alertas de riesgos críticos.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                      <div className="space-y-0.5">
                        <p className="text-sm font-bold">Alertas de IA</p>
                        <p className="text-xs text-muted-foreground">Notificaciones cuando el motor de riesgo detecte un ER &gt; 200.</p>
                      </div>
                      <div className="h-6 w-11 bg-primary rounded-full relative"><div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full shadow-sm" /></div>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                      <div className="space-y-0.5">
                        <p className="text-sm font-bold">Reportes por Email</p>
                        <p className="text-xs text-muted-foreground">Envío automático de copia PDF al finalizar análisis.</p>
                      </div>
                      <div className="h-6 w-11 bg-primary rounded-full relative"><div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full shadow-sm" /></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
