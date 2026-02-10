import React from 'react'
import { useLayerStore } from '@/state/store.ts'
export default function Toolbar() {
  const { layers, toggleLayer } = useLayerStore()
  const tools = [{ key: 'status', label: '状态卡片', icon: '📊' }, { key: 'wind', label: '风场', icon: '🌀' }, { key: 'pressure', label: '等压线', icon: '〰️' }, { key: 'cloud', label: '云量', icon: '☁️' }, { key: 'temp', label: '气温', icon: '🌡️' }, { key: 'rain', label: '降雨', icon: '🌧️' }]
  return (
    <div className="stage-toolbar">
      {tools.map(t => (<button key={t.key} className={'tool' + (layers[t.key] ? ' active' : '')} onClick={() => toggleLayer(t.key)}><span className="icon">{t.icon}</span><span className="text">{t.label}</span></button>))}
    </div>
  )
}
