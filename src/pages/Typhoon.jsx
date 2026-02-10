import React from 'react'

export default function Typhoon(){
  return (
    <div className="panel">
      <div className="panel-header">
        <div className="title">台风风险</div>
        <div className="subtitle">台风预报</div>
      </div>
      <div className="grid">
        <div className="card">
          <div className="subtitle">当前台风</div>
          <div className="value">鹦鹉 (No.02)</div>
        </div>
        <div className="card">
          <div className="subtitle">中心风力</div>
          <div className="value">12 级</div>
        </div>
        <div className="card chart">
          <div style={{height: '100%', display: 'grid', placeItems: 'center', color: 'var(--muted)'}}>
            风力风向玫瑰图
          </div>
        </div>
        <div className="card list">
          <div className="list-item">
            <div className="k">距离最近</div>
            <div className="v">240 km (东南)</div>
          </div>
          <div className="list-item">
            <div className="k">移动速度</div>
            <div className="v">20 km/h</div>
          </div>
          <div className="list-item">
            <div className="k">登陆预测</div>
            <div className="v">阳江沿海</div>
          </div>
        </div>
      </div>
    </div>
  )
}
