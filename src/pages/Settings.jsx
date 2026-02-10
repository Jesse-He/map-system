import React from 'react'
export default function Settings(){
  return (
    <div className="panel">
      <div className="panel-header"><div className="title">系统设置</div><div className="subtitle">外观与图层</div></div>
      <div className="grid">
        <div className="card"><div className="subtitle">主题</div><div className="value">深色</div></div>
        <div className="card"><div className="subtitle">动画</div><div className="value">开启</div></div>
      </div>
    </div>
  )
}
