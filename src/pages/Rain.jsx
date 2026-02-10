import React from 'react'
export default function Rain(){
  const rows=["过去30分钟","过去1小时","过去3小时"]
  return (
    <div className="panel">
      <div className="panel-header"><div className="title">降雨检测</div><div className="subtitle">单位 mm</div></div>
      <div className="chart"></div>
      <div className="list">
        {rows.map(t=>(<div className="list-item" key={t}><div className="k">{t}</div><div className="v">{(Math.random()*5).toFixed(1)}</div></div>))}
      </div>
    </div>
  )
}
