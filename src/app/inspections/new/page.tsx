
"use client"

import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ModuleSection } from "@/components/inspection/module-section"
import { 
  Save, 
  BrainCircuit, 
  ArrowRight, 
  ChevronLeft, 
  MapPin, 
  Calendar, 
  Camera, 
  Loader2, 
  CheckCircle,
  Building2,
  Landmark,
  ShieldCheck,
  Zap,
  Lock,
  FileText
} from "lucide-react"
import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const NORMAL_MODULE_DATA = {
  "Perímetro Externo y Barreras Físicas": [
    { id: "p1", name: "Integridad Estructural", description: "Cercas y muros (grietas, corrosión, estabilidad)." },
    { id: "p2", name: "Altura Normativa", description: "Altura mínima de 2.40 m recomendada." },
    { id: "p3", name: "Brechas y Escalada", description: "Ausencia de huecos o puntos de apoyo para escalada." },
    { id: "p4", name: "Disuasivos Superiores", description: "Concertina, alambre de púas o disuasivos superiores." },
    { id: "p5", name: "Puertas y Portones", description: "Material acero 1¾\", marcos, bisagras y anti-apalancamiento." },
    { id: "p6", name: "Protección de Accesos", description: "Rejas o mallas en ventanas y accesos a techos." },
    { id: "p7", name: "Muelles y Carga", description: "Sellos de seguridad y barreras en entradas de servicio." },
    { id: "p8", name: "Vegetación", description: "Paisajismo no obstruye cámaras ni visibilidad perimetral." },
    { id: "p9", name: "Señalética de Seguridad", description: "Letreros de propiedad privada y zonas de peligro." },
    { id: "p10", name: "Prueba de Resistencia", description: "Inspección 360° con prueba física de integridad estructural." }
  ],
  "Iluminación de Seguridad": [
    { id: "i1", name: "Niveles en Áreas Críticas", description: "Mínimo 20 lux recomendado en entradas, estacionamientos y perímetro." },
    { id: "i2", name: "Cobertura Uniforme", description: "Ausencia de puntos ciegos o sombras significativas en el área protegida." },
    { id: "i3", name: "Luces de Emergencia", description: "Prueba de funcionamiento de luces de respaldo y sistemas de corte de energía." },
    { id: "i4", name: "Iluminación Perimetral", description: "Estado de reflectores LED, sensores de movimiento y proyectores exteriores." },
    { id: "i5", name: "Estado de Luminarias", description: "Mantenimiento físico: lámparas fundidas, limpieza de lentes y daños estructurales." },
    { id: "i6", name: "Accesos y Muelles", description: "Iluminación específica y funcional en puntos de carga, descarga y entradas peatonales." },
    { id: "i7", name: "Control Automático", description: "Funcionamiento correcto de fotocélulas, temporizadores de encendido o domótica." },
    { id: "i8", name: "Verificación Nocturna", description: "Simulación de condiciones de baja luz o auditoría de visibilidad nocturna real." }
  ],
  "Control de Acceso y Credencialización": [
    { id: "a1", name: "Sistema de Credencialización", description: "Evaluación de tarjetas, biometría, código QR y validación de identidad." },
    { id: "a2", name: "Procedimientos Anti-Tailgating", description: "Control de seguimiento cercano y protocolos para evitar entradas múltiples." },
    { id: "a3", name: "Vehículos y Visitantes", description: "Registro, inspección física y uso de sellos de seguridad en accesos." },
    { id: "a4", name: "Barreras Físicas de Acceso", description: "Funcionamiento de puertas, torniquetes, molinetes y barreras vehiculares." },
    { id: "a5", name: "Cerraduras Electrónicas", description: "Estado de lectores y cerraduras electrónicas en puntos críticos." },
    { id: "a6", name: "Protección de Áreas Críticas", description: "Seguridad en servidores, archivos confidenciales y almacenes de alto valor." },
    { id: "a7", name: "Listas de Personal", description: "Registro actualizado de entrada/salida y listas de personal autorizado." },
    { id: "a8", name: "Verificación en Tiempo Real", description: "Capacidad de validación de credenciales contra base de datos en vivo." },
    { id: "a9", name: "Gestión de Credenciales", description: "Procedimientos para emisión, reporte de pérdida y revocación inmediata." },
    { id: "a10", name: "Accesos Temporales", description: "Control de contratistas, proveedores y personal de mantenimiento externo." }
  ],
  "Sistemas de Vigilancia y Alarmas": [
    { id: "sv1", name: "Cobertura de Cámaras", description: "CCTV / VMS completo, verificación de ángulos y zonas ciegas." },
    { id: "sv2", name: "Calidad de Grabación", description: "Resolución mínima 1080p, FPS estables y modo noche funcional." },
    { id: "sv3", name: "Monitoreo en Tiempo Real", description: "Funcionamiento del centro de control operativo y visualización continua." },
    { id: "sv4", name: "Almacenamiento de Imágenes", description: "Historial mínimo de 30 días y sistemas de redundancia activos." },
    { id: "sv5", name: "Sensores e IDS", description: "Prueba de sensores de movimiento y contactos magnéticos (ej. Edificio 1)." },
    { id: "sv6", name: "Detección Perimetral", description: "Rotura de vidrios y otros sensores específicos de protección perimetral." },
    { id: "sv7", name: "Activación de Alarmas", description: "Prueba de activación real de alarmas locales y remotas." },
    { id: "sv8", name: "Comunicación de Respuesta", description: "Enlace operativo entre centro de control y personal de respuesta rápida." },
    { id: "sv9", name: "Tiempos de Respuesta", description: "Verificación de protocolos y tiempo de respuesta (máx. 5 min)." },
    { id: "sv10", name: "Mantenimiento Funcional", description: "Certificación de prueba funcional de todo el sistema electrónico." }
  ],
  "Personal de Seguridad (Fuerza de Guardias)": [
    { id: "s1", name: "Capacitación y Entrenamiento (TH)", description: "Registros actualizados de capacitación (Nivel I y II, emergencias, uso de equipo)." },
    { id: "s2", name: "Antecedentes y Contratación (TH)", description: "Verificación de antecedentes y cumplimiento de políticas de contratación." },
    { id: "s3", name: "Pólizas de Seguro (TH)", description: "Pólizas de seguro vigentes del personal y responsabilidad civil." },
    { id: "s4", name: "Manual de Puesto (Servicio)", description: "Consignas específicas actualizadas y firmadas por el personal de turno." },
    { id: "s5", name: "Patrullajes y Supervisión (Servicio)", description: "Frecuencia y aleatoriedad de patrullajes (bitácoras con hora y ruta)." },
    { id: "s6", name: "Equipo y Uniforme (Servicio)", description: "Estado y funcionamiento de radios, linternas, chalecos y uniformidad." },
    { id: "s7", name: "Respuesta a Incidentes (Servicio)", description: "Conocimiento de procedimientos de respuesta y uso proporcional de la fuerza." },
    { id: "s8", name: "Turnos y Cobertura (Servicio)", description: "Esquema de rotación de turnos y garantía de cobertura 24/7." },
    { id: "s9", name: "Evaluación de Desempeño (Servicio)", description: "Supervisión directa en campo y métricas de desempeño operativo." },
    { id: "s10", name: "Control de Áreas Sensibles (Servicio)", description: "Protocolos de acceso del personal de seguridad a zonas críticas y servidores." }
  ],
  "Incendios/Emergencias": [
    { id: "e1", name: "Extintores", description: "Inspección de fecha de recarga, tipo, ubicación y señalización." },
    { id: "e2", name: "Sistemas de Detección y Supresión", description: "Prueba funcional de detectores de humo, calor y sistemas de rociadores." },
    { id: "e3", name: "Rutas de Evacuación", description: "Señalización visible y puntos de reunión claramente definidos." },
    { id: "e4", name: "Planes de Emergencia", description: "Protocolos actualizados para incendios, bombas, intrusión armada y desastres." },
    { id: "e5", name: "Simulacros", description: "Registros de simulacros realizados y evaluación detallada de resultados." },
    { id: "e6", name: "Equipos de Emergencia", description: "Estado de botiquines de primeros auxilios y otros equipos de respuesta." },
    { id: "e7", name: "Respaldo de Energía", description: "Prueba de UPS y generadores dedicados a sistemas de seguridad física." },
    { id: "e8", name: "Salidas de Emergencia", description: "Verificación de que estén funcionales y totalmente libres de obstrucciones." },
    { id: "e9", name: "Protección de Activos", description: "Protección contra fuego para documentos físicos y activos críticos." },
    { id: "e10", name: "Coordinación Externa", description: "Planes de contingencia y coordinación con bomberos y policía nacional." }
  ],
  "Gestión Documental": [
    { id: "g1", name: "Manuales y Procedimientos", description: "Manuales de procedimientos y órdenes generales actualizadas." },
    { id: "g2", name: "Reportes de Incidentes", description: "Reportes de incidentes y registros de mantenimiento (últimos 12 meses)." },
    { id: "g3", name: "Antecedentes y Contratación", description: "Políticas de verificación de antecedentes y contratación." },
    { id: "g4", name: "Cumplimiento Normativo", description: "Cumplimiento de normas locales, ISO 31000 y protección de datos." },
    { id: "g5", name: "Privacidad y Videovigilancia", description: "Privacidad en videovigilancia (avisos legales y consentimiento)." },
    { id: "g6", name: "Registro de Mantenimiento Sistemas", description: "Registro de mantenimiento de todos los sistemas de seguridad." },
    { id: "g7", name: "Seguimiento de Recomendaciones", description: "Evaluación de riesgos anterior y seguimiento de recomendaciones previas." },
    { id: "g8", name: "Activos Críticos Protegidos", description: "Documentación de activos críticos protegidos." },
    { id: "g9", name: "Continuidad del Negocio", description: "Plan de continuidad del negocio y respaldo de información física." },
    { id: "g10", name: "Auditoría Interna", description: "Auditoría interna de cumplimiento (última revisión)." }
  ]
}

const BANK_MODULE_DATA = {
  "Bóvedas y Seguridad de Efectivo (SB-2016-940)": [
    { id: "b1", name: "Estructura de Bóveda", description: "Resistencia de muros, piso y techo según normas de seguridad bancaria." },
    { id: "b2", name: "Puerta Acorazada", description: "Mecanismo de cierre, temporizador y estado físico de la puerta principal de bóveda." },
    { id: "b3", name: "Sensores Sísmicos", description: "Funcionamiento de detectores de vibración y térmicos en paredes de bóveda." },
    { id: "b4", name: "Doble Custodia", description: "Procedimientos de apertura que exijan la presencia de dos funcionarios." },
    { id: "b5", name: "Cajas de Seguridad", description: "Estado de cerraduras y acceso restringido al área de cofres de clientes." }
  ],
  "Transporte de Valores y Áreas de Transferencia": [
    { id: "tv1", name: "Esclusas Vehiculares", description: "Funcionamiento de portones interconectados para ingreso de blindados." },
    { id: "tv2", name: "Área de Transferencia", description: "Segregación física del área de carga/descarga de efectivo." },
    { id: "tv3", name: "Comunicación Blindado-Agencia", description: "Protocolos de identificación y enlace radial/telefónico." },
    { id: "tv4", name: "Iluminación en Desembarque", description: "Niveles de luz óptimos para maniobras de seguridad en parqueo de blindados." }
  ],
  "Taquillas y Atención al Público": [
    { id: "tp1", name: "Vidrios Blindados", description: "Nivel de resistencia (mínimo nivel IIIA) y estado de anclajes." },
    { id: "tp2", name: "Pasavalores y Comunicación", description: "Integridad de bandejas pasavalores y sistemas de intercomunicación." },
    { id: "tp3", name: "Pulsadores de Asalto", description: "Ubicación y prueba silenciosa de botones de pánico en cada ventanilla." },
    { id: "tp4", name: "Áreas de Espera", description: "Visibilidad desde cámaras y control de uso de dispositivos móviles." }
  ],
  "Sistemas Electrónicos y Monitoreo Bancario": [
    { id: "seb1", name: "Central de Alarmas", description: "Panel de control oculto, respaldo de batería y doble vía de comunicación." },
    { id: "seb2", name: "CCTV - Resolución Bancaria", description: "Cámaras 1080p mínimo, grabación de rostros en ingresos y cajas." },
    { id: "seb3", name: "Almacenamiento Legal", description: "Capacidad de grabación mínima de 30 días (según Resolución 940)." },
    { id: "seb4", name: "Enlace ECU911 / Policía", description: "Conexión directa y certificada del sistema de alarma con autoridades." }
  ],
  "Personal de Seguridad Armada": [
    { id: "psa1", name: "Credenciales COSP", description: "Acreditaciones vigentes del personal de seguridad privada." },
    { id: "psa2", name: "Armamento Autorizado", description: "Permisos de tenencia/porte y estado físico de las armas." },
    { id: "psa3", name: "Capacitación en Agencias", description: "Certificados de entrenamiento específico para sector financiero." },
    { id: "psa4", name: "Chalecos Balísticos", description: "Fecha de caducidad y nivel de protección normativa." }
  ],
  "Cumplimiento Resolución SB-2016-940": [
    { id: "csb1", name: "Plan de Seguridad Aprobado", description: "Documento vigente y validado por la Superintendencia de Bancos." },
    { id: "csb2", name: "Bitácoras de Novedades", description: "Registros manuales o digitales de eventos de seguridad diarios." },
    { id: "csb3", name: "Simulacros de Asalto", description: "Evidencia de realización de simulacros semestrales obligatorios." },
    { id: "csb4", name: "Mantenimiento Preventivo", description: "Contratos y actas de servicio de sistemas electrónicos y blindajes." }
  ]
}

export default function NewInspection() {
  const router = useRouter()
  const { toast } = useToast()
  const [inspectionType, setInspectionType] = useState<'normal' | 'bank' | null>(null)
  const [activeTab, setActiveTab] = useState("")
  const [loadingGps, setLoadingGps] = useState(false)
  const [coverPhoto, setCoverPhoto] = useState<string | null>(null)
  
  const [formData, setFormData] = useState<any>({
    clientName: "",
    location: "",
    inspectionId: "",
    inspectionDate: "",
    gps: null,
    modules: {}
  })

  useEffect(() => {
    const now = new Date()
    const formattedDate = now.toLocaleString('es-LA', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })

    setFormData((prev: any) => ({
      ...prev,
      inspectionId: `INS-${Math.floor(Math.random() * 900) + 100}`,
      inspectionDate: formattedDate
    }))

    if (navigator.geolocation) {
      setLoadingGps(true)
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          }
          setFormData((prev: any) => ({ ...prev, gps: coords }))
          setLoadingGps(false)
        },
        () => setLoadingGps(false),
        { enableHighAccuracy: true }
      )
    }
  }, [])

  const currentModuleData = inspectionType === 'bank' ? BANK_MODULE_DATA : NORMAL_MODULE_DATA
  const moduleNames = Object.keys(currentModuleData)

  useEffect(() => {
    if (inspectionType && !activeTab) {
      setActiveTab(moduleNames[0])
    }
  }, [inspectionType, moduleNames, activeTab])

  const handleUpdate = useCallback((module: string, itemId: string, data: any) => {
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
  }, []);

  const isFormValid = () => {
    return formData.clientName.trim() !== "" && formData.location.trim() !== ""
  }

  const handleAnalysis = () => {
    if (!isFormValid()) {
      toast({
        variant: "destructive",
        title: "Información Incompleta",
        description: "Por favor complete los datos generales (Cliente e Instalación) antes de finalizar.",
      })
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    toast({
      title: "Generando Análisis de IA",
      description: "Procesando datos de los módulos a través de modelos de riesgo...",
    })
    setTimeout(() => {
      router.push(`/inspections/${formData.inspectionId}/analysis`)
    }, 1500)
  }

  const handlePhotoUpload = () => {
    setCoverPhoto("https://picsum.photos/seed/cover/800/400")
    toast({
      title: "Foto cargada",
      description: "La foto de portada se ha guardado correctamente.",
    })
  }

  const handleNextModule = () => {
    const currentIndex = moduleNames.indexOf(activeTab)
    if (currentIndex < moduleNames.length - 1) {
      setActiveTab(moduleNames[currentIndex + 1])
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handlePrevModule = () => {
    const currentIndex = moduleNames.indexOf(activeTab)
    if (currentIndex > 0) {
      setActiveTab(moduleNames[currentIndex - 1])
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  if (!inspectionType) {
    return (
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b border-white/5">
            <SidebarTrigger />
            <h1 className="text-xl font-headline font-semibold text-primary">Configuración de Nueva Auditoría</h1>
          </header>
          <main className="flex-1 flex flex-col items-center justify-center p-6 bg-gradient-to-b from-background to-primary/5">
            <div className="max-w-4xl w-full space-y-12">
              <div className="text-center space-y-4">
                <ShieldCheck className="h-16 w-16 text-primary mx-auto animate-pulse" />
                <h2 className="text-4xl font-headline font-bold">Seleccione el Tipo de Inspección</h2>
                <p className="text-muted-foreground text-lg">Cada formulario cumple con normativas específicas para asegurar una evaluación técnica precisa.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <Card 
                  className="glass-panel border-white/5 hover:border-primary/40 hover:bg-primary/5 transition-all cursor-pointer group"
                  onClick={() => setInspectionType('normal')}
                >
                  <CardHeader className="text-center space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                      <Building2 className="h-8 w-8 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <CardTitle className="text-2xl font-bold">Inspección Estándar</CardTitle>
                      <CardDescription>Auditoría física para sedes corporativas, logística e industria general.</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground list-disc space-y-2 px-8">
                    <li>Barreras Perimetrales</li>
                    <li>Control de Acceso</li>
                    <li>Seguridad Electrónica</li>
                    <li>Prevención de Incendios</li>
                  </CardContent>
                </Card>

                <Card 
                  className="glass-panel border-white/5 hover:border-accent/40 hover:bg-accent/5 transition-all cursor-pointer group"
                  onClick={() => setInspectionType('bank')}
                >
                  <CardHeader className="text-center space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                      <Landmark className="h-8 w-8 text-accent" />
                    </div>
                    <div className="space-y-1">
                      <CardTitle className="text-2xl font-bold">Agencia Bancaria</CardTitle>
                      <CardDescription>Especializada según Resolución SB-2016-940 (Ecuador).</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground list-disc space-y-2 px-8">
                    <li>Seguridad en Bóvedas</li>
                    <li>Transporte de Valores</li>
                    <li>Blindajes y Pasavalores</li>
                    <li>Enlace Policial y Pulsadores</li>
                  </CardContent>
                </Card>
              </div>
            </div>
          </main>
        </SidebarInset>
      </SidebarProvider>
    )
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-4 border-b border-white/5 sticky top-0 bg-background/80 backdrop-blur-md z-20">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <div className="flex flex-col">
              <h1 className="text-sm font-headline font-bold text-primary flex items-center gap-2">
                {inspectionType === 'bank' ? <Landmark className="h-4 w-4" /> : <Building2 className="h-4 w-4" />}
                {inspectionType === 'bank' ? 'Inspección Bancaria (SB-940)' : 'Inspección Estándar'}
              </h1>
              <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-tighter">{formData.inspectionId || "Generando ID..."}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => setInspectionType(null)} className="text-muted-foreground">
              Cambiar Tipo
            </Button>
            <Button 
              size="sm" 
              onClick={handleAnalysis} 
              className={cn(
                "shadow-lg transition-all font-bold",
                isFormValid() ? "bg-primary shadow-primary/20" : "bg-muted text-muted-foreground opacity-50 cursor-not-allowed"
              )}
            >
              <BrainCircuit className="mr-2 h-4 w-4" />
              Finalizar y Analizar
            </Button>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 max-w-5xl mx-auto w-full space-y-8">
          <Card className="glass-panel border-white/5 overflow-hidden group">
            <div 
              className={cn(
                "h-48 w-full bg-muted/30 flex flex-col items-center justify-center transition-all relative",
                coverPhoto ? "bg-cover bg-center" : "hover:bg-muted/40"
              )}
              style={coverPhoto ? { backgroundImage: `url(${coverPhoto})` } : {}}
            >
              {!coverPhoto ? (
                <div className="text-center space-y-2">
                  <Camera className="h-10 w-10 mx-auto text-muted-foreground" />
                  <Button variant="outline" size="sm" onClick={handlePhotoUpload} className="border-white/10">
                    Agregar Foto de Portada de la Instalación
                  </Button>
                </div>
              ) : (
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <Button variant="secondary" size="sm" onClick={handlePhotoUpload}>
                    Cambiar Foto de Portada
                  </Button>
                </div>
              )}
            </div>
          </Card>

          <div className="grid gap-6">
            <Card className={cn(
              "glass-panel transition-all duration-500",
              !isFormValid() ? "border-primary/20 bg-primary/5" : "border-white/5"
            )}>
              <CardHeader className="border-b border-white/5 pb-4">
                <CardTitle className="text-lg flex items-center justify-between">
                  Datos de Identificación del Sitio
                  {!isFormValid() && <span className="text-[10px] text-primary animate-pulse uppercase tracking-widest font-bold">Campos obligatorios pendientes</span>}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground uppercase">Fecha Auditoría</Label>
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <Calendar className="h-4 w-4 text-primary" />
                      {formData.inspectionDate || "Cargando..."}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground uppercase">Geo-referencia</Label>
                    <div className="flex items-center gap-2 text-sm font-mono text-accent">
                      {loadingGps ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <MapPin className="h-4 w-4" />
                      )}
                      {formData.gps ? `${formData.gps.lat.toFixed(5)}, ${formData.gps.lng.toFixed(5)}` : "Capturando GPS..."}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="client" className={cn(!formData.clientName && "text-primary")}>Entidad / Cliente *</Label>
                    <Input 
                      id="client" 
                      placeholder="Nombre de la Institución" 
                      className={cn("bg-muted/50 h-9 transition-all", !formData.clientName && "border-primary/40 focus:border-primary")}
                      value={formData.clientName}
                      onChange={(e) => setFormData({...formData, clientName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location" className={cn(!formData.location && "text-primary")}>Nombre de Agencia / Sede *</Label>
                    <Input 
                      id="location" 
                      placeholder="Ej: Agencia Norte, Matriz, etc." 
                      className={cn("bg-muted/50 h-9 transition-all", !formData.location && "border-primary/40 focus:border-primary")}
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="relative">
              <div className="overflow-x-auto no-scrollbar pb-1">
                <TabsList className="bg-muted/30 border border-white/5 p-1 flex w-max min-w-full gap-1">
                  {moduleNames.map((mod) => (
                    <TabsTrigger 
                      key={mod} 
                      value={mod} 
                      className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground whitespace-nowrap px-6 py-2 rounded-md transition-all text-sm font-medium"
                    >
                      {mod}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>
              <div className="absolute right-0 top-0 bottom-1 w-12 bg-gradient-to-l from-background to-transparent pointer-events-none md:hidden" />
            </div>

            {Object.entries(currentModuleData).map(([modName, items]) => (
              <TabsContent key={modName} value={modName} className="mt-0 outline-none animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="space-y-6">
                  <ModuleSection 
                    title={modName} 
                    items={items} 
                    onUpdate={(id, data) => handleUpdate(modName, id, data)}
                  />
                  
                  {modName === moduleNames[moduleNames.length - 1] && (
                    <Card className="glass-panel border-primary/20 bg-primary/5 p-8 text-center space-y-4">
                      <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto">
                        <CheckCircle className="h-6 w-6 text-primary" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold">Cierre de Auditoría Técnica</h3>
                        <p className="text-sm text-muted-foreground max-w-md mx-auto">
                          Ha completado todos los parámetros exigidos. Al finalizar, el motor de IA calculará la Matriz Mosler basándose en sus hallazgos de campo.
                        </p>
                      </div>
                      <Button 
                        size="lg" 
                        onClick={handleAnalysis}
                        className={cn(
                          "w-full max-w-sm h-12 text-lg shadow-xl transition-all font-bold",
                          isFormValid() ? "bg-primary hover:bg-primary/90 shadow-primary/20" : "bg-muted text-muted-foreground cursor-not-allowed"
                        )}
                      >
                        <BrainCircuit className="mr-2 h-5 w-5" />
                        Finalizar y Generar Análisis
                      </Button>
                    </Card>
                  )}
                </div>
              </TabsContent>
            ))}
            
            <div className="flex justify-between items-center pt-8 border-t border-white/5">
              <Button 
                variant="ghost" 
                className="text-muted-foreground hover:bg-white/5"
                onClick={handlePrevModule}
                disabled={activeTab === moduleNames[0]}
              >
                <ChevronLeft className="mr-2 h-4 w-4" />
                Módulo Anterior
              </Button>
              
              {activeTab !== moduleNames[moduleNames.length - 1] ? (
                <Button 
                  variant="secondary" 
                  className="group px-8 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 font-bold"
                  onClick={handleNextModule}
                >
                  Siguiente Módulo
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              ) : (
                <div className="w-40" />
              )}
            </div>
          </Tabs>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
