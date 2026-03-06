
"use client"

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import { useEffect } from "react"

// Fix for default Leaflet icons in Next.js
const DefaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
})

L.Marker.prototype.options.icon = DefaultIcon

interface Hotspot {
  id: number
  name: string
  risk: string
  lat: number
  lng: number
  coords: string
}

interface MapViewProps {
  hotspots: Hotspot[]
  onSelectSpot: (spot: Hotspot) => void
  center: [number, number]
}

function ChangeView({ center }: { center: [number, number] }) {
  const map = useMap()
  useEffect(() => {
    map.setView(center, 15, {
      animate: true,
      duration: 1
    })
  }, [center, map])
  return null
}

export default function MapView({ hotspots, onSelectSpot, center }: MapViewProps) {
  return (
    <MapContainer 
      center={center} 
      zoom={15} 
      scrollWheelZoom={true} 
      className="h-full w-full z-0"
    >
      {/* Vista Satelital Híbrida Profesional */}
      <TileLayer
        attribution='&copy; Google Maps'
        url="https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}"
        maxZoom={20}
      />
      
      <ChangeView center={center} />
      
      {hotspots.map((spot) => (
        <Marker 
          key={spot.id} 
          position={[spot.lat, spot.lng]}
          eventHandlers={{
            click: () => onSelectSpot(spot),
          }}
        >
          <Popup className="custom-popup">
            <div className="p-3 min-w-[180px]">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-slate-900 text-sm leading-tight">{spot.name}</h3>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-2.5 h-2.5 rounded-full ring-2 ring-white ${
                  spot.risk === 'Crítico' ? 'bg-red-500' : 
                  spot.risk === 'Alto' ? 'bg-orange-500' : 'bg-yellow-500'
                }`} />
                <p className="text-[10px] font-bold text-slate-700 uppercase tracking-tight">Riesgo {spot.risk}</p>
              </div>
              <div className="bg-slate-100 p-2 rounded text-[9px] text-slate-500 font-mono">
                COORD: {spot.coords}
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
