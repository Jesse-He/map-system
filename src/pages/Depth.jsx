import React from 'react'
export default function Depth(){
  return (
    <div className="panel">
      <div className="panel-header"><div className="title">积水深度</div><div className="subtitle">自动化评估</div></div>
      <div className="list">
        {Array.from({length:10}).map((_,i)=>(<div key={i} className="list-item"><div className="k">{new Date(Date.now()+i*3600000).toLocaleString('zh-CN')}</div><div className="v">{(Math.random()*20).toFixed(1)} mm</div></div>))}
      </div>
    </div>
  )
}
