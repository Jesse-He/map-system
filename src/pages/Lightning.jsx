import React from 'react'

export default function Lightning(){
  return (
    <div className="panel">
      <div className="panel-header">
        <div className="title">雷电风险</div>
        <div className="subtitle">雷电预报</div>
      </div>
      <div className="grid">
        <div className="card">
          <div className="subtitle">雷电活动</div>
          <div className="value">高频</div>
        </div>
        <div className="card">
          <div className="subtitle">近1小时闪电</div>
          <div className="value">124 次</div>
        </div>
        <div className="card chart">
          <div style={{height: '100%', display: 'grid', placeItems: 'center', color: 'var(--muted)'}}>
            雷电密度分布图
          </div>
        </div>
        <div className="card list">
          <div className="list-item">
            <div className="k">主要影响</div>
            <div className="v">广深沿江高速</div>
          </div>
          <div className="list-item">
            <div className="k">建议措施</div>
            <div className="v">暂停户外作业</div>
          </div>
        </div>
      </div>
    </div>
  )
}
