import React from 'react'
import maplibregl from 'maplibre-gl'
import { useLocation } from 'react-router-dom'
import gbaUrl from '@/data/GBA.geojson?url'
import booleanPointInPolygon from '@turf/boolean-point-in-polygon'
import { point } from '@turf/helpers'

function getBBox(fc) {
  let minX = 180, minY = 90, maxX = -180, maxY = -90
  for (const f of fc.features) {
    const b = f.bbox
    if (!b || b.length < 4) continue
    minX = Math.min(minX, b[0]); minY = Math.min(minY, b[1]); maxX = Math.max(maxX, b[2]); maxY = Math.max(maxY, b[3])
  }
  return [minX, minY, maxX, maxY]
}

const CHINA_BOUNDS = [[73, 18], [135, 53]]

export default function MapView() {
  const ref = React.useRef(null)
  const canvasRef = React.useRef(null)
  const mapRef = React.useRef(null)
  const [region, setRegion] = React.useState(null)
  const { pathname } = useLocation()
  const rainOn = pathname === '/rainstorm' || pathname === '/lightning'
  const windOn = pathname === '/typhoon'

  React.useEffect(() => {
    let abort = false
    fetch(gbaUrl).then(r => r.json()).then(fc => { if (!abort) setRegion(fc) })
    return () => { abort = true }
  }, [])

  React.useEffect(() => {
    if (!ref.current) return
    if (!region) return
    const style = 'https://demotiles.maplibre.org/style.json'
    const filtered = {
      type: 'FeatureCollection',
      features: region.features.filter(f => {
        const ad = f.properties?.adcode
        const s = String(ad || '')
        return s.startsWith('44') || s.startsWith('81') || s.startsWith('82')
      })
    }
    const [minX, minY, maxX, maxY] = getBBox(filtered)
    const center = [(minX + maxX) / 2, (minY + maxY) / 2]
    const map = new maplibregl.Map({
      container: ref.current,
      style,
      center,
      zoom: 7,
      maxBounds: CHINA_BOUNDS
    })
    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'bottom-right')
    mapRef.current = map
    map.on('load', () => {
      try {
        map.addSource('gba', { type: 'geojson', data: filtered })
        map.addLayer({
          id: 'gba-fill',
          type: 'fill',
          source: 'gba',
          paint: { 'fill-color': '#ffd666', 'fill-opacity': 0.55 }
        })
        map.addLayer({
          id: 'gba-outline',
          type: 'line',
          source: 'gba',
          paint: { 'line-color': '#faad14', 'line-width': 2, 'line-opacity': 0.9 }
        })
        map.fitBounds([[minX, minY], [maxX, maxY]], { padding: 20, duration: 0 })
      } catch (e) { console.warn('GBA overlay add failed', e) }
      try {
        map.addLayer({
          id: 'china-admin',
          type: 'line',
          source: 'openmaptiles',
          'source-layer': 'boundary',
          filter: ['all',
            ['==', ['get', 'maritime'], 0],
            ['any', ['==', ['to-number', ['get', 'admin_level']], 4], ['==', ['get', 'admin_level'], '4']]
          ],
          paint: { 'line-color': '#7aa0d6', 'line-width': 1.2, 'line-dasharray': [2, 2], 'line-opacity': 0.8 }
        })
      } catch (e) { console.warn('China admin layer add failed', e) }
    })

    const cvs = canvasRef.current
    const ctx = cvs?.getContext('2d')

    function resize() {
      if (!ref.current || !cvs) return
      const rect = ref.current.getBoundingClientRect()
      cvs.width = rect.width
      cvs.height = rect.height
    }
    resize()

    function randomPointInBBox() {
      const x = minX + Math.random() * (maxX - minX)
      const y = minY + Math.random() * (maxY - minY)
      return [x, y]
    }

    const drops = Array.from({ length: 80 }).map(() => ({ lnglat: randomPointInBBox(), vy: 1 + Math.random() * 2 }))
    const particles = Array.from({ length: 200 }).map(() => ({ lnglat: randomPointInBBox(), vx: (Math.random() - 0.5) * 0.02, vy: (Math.random() - 0.5) * 0.02 }))

    function renderEffects() {
      if (!ctx || !cvs || !map) return
      ctx.clearRect(0, 0, cvs.width, cvs.height)
      const project = (ll) => map.project({ lng: ll[0], lat: ll[1] })
      const polys = filtered.features.map(f => f.geometry)
      if (rainOn) {
        ctx.strokeStyle = 'rgba(69,182,255,0.7)'
        ctx.lineWidth = 1.2
        for (const d of drops) {
          const p = point(d.lnglat)
          if (polys.some(g => booleanPointInPolygon(p, g))) {
            const xy = project(d.lnglat)
            ctx.beginPath()
            ctx.moveTo(xy.x, xy.y)
            ctx.lineTo(xy.x, xy.y + 10)
            ctx.stroke()
          }
          d.lnglat[1] += d.vy * 0.01
          if (d.lnglat[1] > maxY) d.lnglat = randomPointInBBox()
        }
      }
      if (windOn) {
        ctx.fillStyle = 'rgba(121,255,159,0.8)'
        for (const w of particles) {
          const p = point(w.lnglat)
          if (polys.some(g => booleanPointInPolygon(p, g))) {
            const xy = project(w.lnglat)
            ctx.beginPath()
            ctx.arc(xy.x, xy.y, 1.2, 0, Math.PI * 2)
            ctx.fill()
          }
          w.lnglat[0] += w.vx
          w.lnglat[1] += w.vy
          if (w.lnglat[0] < minX || w.lnglat[0] > maxX || w.lnglat[1] < minY || w.lnglat[1] > maxY) {
            w.lnglat = randomPointInBBox()
          }
        }
      }
    }

    function tick() {
      renderEffects()
      requestAnimationFrame(tick)
    }
    map.on('move', renderEffects)
    map.on('resize', () => { resize(); renderEffects() })
    tick()

    return () => { map.remove() }
  }, [ref, pathname, region])

  return (
    <div style={{ height: '100%', width: '100%' }}>
      <div ref={ref} className="map-canvas" />
      <canvas ref={canvasRef} className="map-canvas" style={{ pointerEvents: 'none' }} />
    </div>
  )
}
