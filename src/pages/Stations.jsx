import React from 'react'
export default function Stations(){
  return (
    <div className="panel">
      <div className="panel-header"><div className="title">监测站</div><div className="subtitle">在线站点 24</div></div>
      <div className="list">
        {Array.from({length:8}).map((_,i)=>(<div key={i} className="list-item"><div className="k">站点 {i+1}</div><div className="v">正常</div></div>))}
      </div>
    </div>
  )
}
