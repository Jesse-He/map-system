import React from 'react'
export default function Water(){
  return (
    <div className="panel">
      <div className="panel-header"><div className="title">内涝点信息</div><div className="subtitle">示例点位</div></div>
      <div className="grid">
        <div className="card"><div className="subtitle">位置</div><div className="value">北京海淀</div></div>
        <div className="card"><div className="subtitle">风险等级</div><div className="value">无风险</div></div>
        <div className="card chart"></div>
        <div className="card list">
          <div className="list-item"><div className="k">过往处置记录</div><div className="v">良好</div></div>
          <div className="list-item"><div className="k">周边道路流量</div><div className="v">良好</div></div>
          <div className="list-item"><div className="k">地下管网概况</div><div className="v">良好</div></div>
        </div>
      </div>
    </div>
  )
}
