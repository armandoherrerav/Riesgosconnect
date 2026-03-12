
"use client"

import * as React from "react"
import { 
  ShieldCheck, 
  LayoutDashboard, 
  ClipboardCheck, 
  FileText, 
  Users, 
  Settings, 
  PlusCircle,
  LogOut,
  MapPin,
  Activity,
  User as UserIcon,
  Loader2
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useAuth } from "@/firebase"
import { signOut } from "firebase/auth"
import { useUserProfile } from "@/hooks/use-user-profile"

export function AppSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const auth = useAuth()
  const { profile, isLoading } = useUserProfile()

  const handleLogout = async () => {
    try {
      await signOut(auth)
      router.push('/')
    } catch (error) {
      console.error("Error signing out: ", error)
      router.push('/')
    }
  }

  const items = [
    { title: "Panel de Control", icon: LayoutDashboard, url: "/dashboard" },
    { title: "Nueva Inspección", icon: PlusCircle, url: "/inspections/new" },
    { title: "Análisis de Riesgos", icon: Activity, url: "/analysis" },
    { title: "Reportes y Seguimiento", icon: FileText, url: "/reports" },
    { title: "Registro Maestro", icon: ClipboardCheck, url: "/inspections" },
    { title: "Clientes", icon: Users, url: "/clients" },
    { title: "Mapa del Sitio", icon: MapPin, url: "/map" },
  ]

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <span className="font-headline text-xl font-bold tracking-tight group-data-[collapsible=icon]:hidden">
            Riesgos<span className="text-accent">Connect</span>
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <div className="px-4 py-4 group-data-[collapsible=icon]:hidden">
          {isLoading ? (
            <div className="flex items-center gap-2 animate-pulse">
              <div className="h-8 w-8 rounded-full bg-white/5" />
              <div className="h-4 w-24 bg-white/5 rounded" />
            </div>
          ) : profile ? (
            <div className="flex items-center gap-3 p-2 rounded-xl bg-white/5 border border-white/5">
              <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <UserIcon className="h-4 w-4" />
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-xs font-bold truncate">{profile.firstName} {profile.lastName}</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest truncate">{profile.role}</span>
              </div>
            </div>
          ) : null}
        </div>
        <SidebarMenu className="px-2">
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton 
                asChild 
                isActive={pathname === item.url || pathname === item.url + '/'}
                tooltip={item.title}
                className="hover:bg-primary/10 hover:text-primary transition-all duration-300"
              >
                <Link href={item.url}>
                  <item.icon className="h-5 w-5" />
                  <span className="font-medium tracking-tight">{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <SidebarSeparator />
        <SidebarMenu className="px-2">
          <SidebarMenuItem>
            <SidebarMenuButton 
              asChild 
              isActive={pathname.startsWith('/settings')}
              tooltip="Configuración" 
              className="hover:bg-muted/50"
            >
              <Link href="/settings">
                <Settings className="h-5 w-5" />
                <span>Configuración</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton 
              className="text-destructive hover:bg-destructive/10"
              onClick={handleLogout}
            >
              <LogOut className="h-5 w-5" />
              <span className="font-bold">Cerrar Sesión</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
