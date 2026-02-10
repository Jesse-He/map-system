import React, { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
const PublicService=lazy(()=>import('@/pages/PublicService.jsx'))
const Rainstorm=lazy(()=>import('@/pages/Rainstorm.jsx'))
const Lightning=lazy(()=>import('@/pages/Lightning.jsx'))
const Typhoon=lazy(()=>import('@/pages/Typhoon.jsx'))
const Stations=lazy(()=>import('@/pages/Stations.jsx'))
const Rain=lazy(()=>import('@/pages/Rain.jsx'))
const Water=lazy(()=>import('@/pages/Water.jsx'))
const Depth=lazy(()=>import('@/pages/Depth.jsx'))
const Settings=lazy(()=>import('@/pages/Settings.jsx'))
const NotFound=lazy(()=>import('@/pages/NotFound.jsx'))

export default function AppRouter(){
  return (
    <Suspense fallback={<div className="panel"><div className="subtitle">页面加载中...</div></div>}>
      <Routes>
        <Route path="/" element={<PublicService />} />
        <Route path="/public-service" element={<PublicService />} />
        <Route path="/rainstorm" element={<Rainstorm />} />
        <Route path="/lightning" element={<Lightning />} />
        <Route path="/typhoon" element={<Typhoon />} />
        <Route path="/stations" element={<Stations />} />
        <Route path="/rain" element={<Rain />} />
        <Route path="/water" element={<Water />} />
        <Route path="/depth" element={<Depth />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}
