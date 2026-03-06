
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
    map.setView(center)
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
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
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
            <div className="p-1">
              <h3 className="font-bold text-slate-900">{spot.name}</h3>
              <p className="text-xs text-slate-600">Riesgo: {spot.risk}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
