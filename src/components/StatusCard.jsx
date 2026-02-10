import React from 'react'
import { useLocation } from 'react-router-dom'
import { useLayerStore } from '@/state/store.ts'
import { getRainSummary } from '@/services/api.ts'

export default function StatusCard(){
  const { pathname } = useLocation()
  const { layers } = useLayerStore()
  const [rows,setRows]=React.useState([])
  React.useEffect(()=>{
    let stop=false
    getRainSummary().then(d=>{ if(!stop) setRows(d||[]) })
    return ()=>{ stop=true }
  },[])
  if(pathname!=='/rainstorm' || !layers.status) return null
  return (
    <div className="status-card">
      <div className="status-header">
        <div className="status-title">当前预警</div>
        <div className="status-level">橙色</div>
      </div>
      <div className="status-grid">
        <div className="status-item"><div className="k">预计降雨量</div><div className="v">80 mm</div></div>
        <div className="status-item"><div className="k">重点区域</div><div className="v">珠海、澳门</div></div>
      </div>
      <div className="status-list">
        {rows.map((r,i)=>(<div key={i} className="status-row"><div className="k">{r.label}</div><div className="v">{r.value} mm</div></div>))}
      </div>
    </div>
  )
}
