import React from 'react'

export default function PublicService(){
  return (
    <div className="panel">
      <div className="panel-header">
        <div className="title">公共服务</div>
        <div className="subtitle">天气预报</div>
      </div>
      <div className="grid">
        <div className="card">
          <div className="subtitle">今日天气</div>
          <div className="value">晴转多云</div>
        </div>
        <div className="card">
          <div className="subtitle">温度范围</div>
          <div className="value">24°C - 31°C</div>
        </div>
        <div className="card chart">
          <div style={{height: '100%', display: 'grid', placeItems: 'center', color: 'var(--muted)'}}>
            天气趋势图表
          </div>
        </div>
        <div className="card list">
          <div className="list-item">
            <div className="k">空气质量</div>
            <div className="v">优 (AQI 35)</div>
          </div>
          <div className="list-item">
            <div className="k">紫外线</div>
            <div className="v">强</div>
          </div>
          <div className="list-item">
            <div className="k">湿度</div>
            <div className="v">65%</div>
          </div>
        </div>
      </div>
    </div>
  )
}
