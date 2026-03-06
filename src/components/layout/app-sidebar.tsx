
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
  Activity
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
import { usePathname } from "next/navigation"

export function AppSidebar() {
  const pathname = usePathname()

  const items = [
    { title: "Panel de Control", icon: LayoutDashboard, url: "/dashboard" },
    { title: "Nueva Inspección", icon: PlusCircle, url: "/inspections/new" },
    { title: "Análisis de Riesgos", icon: Activity, url: "/analysis" },
    { title: "Reportes y Seguimiento", icon: FileText, url: "/reports" },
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
        <SidebarMenu className="px-2">
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton 
                asChild 
                isActive={pathname === item.url || pathname.startsWith(item.url + '/')}
                tooltip={item.title}
                className="hover:bg-primary/10 hover:text-primary"
              >
                <Link href={item.url}>
                  <item.icon className="h-5 w-5" />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <SidebarSeparator />
        <SidebarMenu className="px-2">
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Historial de Datos" className="hover:bg-accent/10 hover:text-accent">
              <Link href="/inspections">
                <ClipboardCheck className="h-5 w-5" />
                <span>Historial de Datos</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Configuración" className="hover:bg-muted/50">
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
            <SidebarMenuButton className="text-destructive hover:bg-destructive/10">
              <LogOut className="h-5 w-5" />
              <span>Cerrar Sesión</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
