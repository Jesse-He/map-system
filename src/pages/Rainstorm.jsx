import React from 'react'
import MapView from '@/components/MapView.jsx'
import StatusCard from '@/components/StatusCard.jsx'

export default function Rainstorm() {
  return (
    <div style={{ height: '100vh', width: '100%' }}>
      <MapView />
      <StatusCard />
    </div>
  )
}
