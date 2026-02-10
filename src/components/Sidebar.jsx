import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { MENU_ITEMS } from '@/constants/menu.js'
import { Menu, Button } from 'antd'
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons'

export default function Sidebar({ collapsed, onToggle }){
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const items = MENU_ITEMS.map(m => ({
    key: m.key,
    label: m.label,
    icon: <span style={{fontSize:16}}>{m.icon}</span>
  }))
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">🛰️</div>
        <div className="brand-name">气象预警</div>
      </div>
      <Menu
        mode="inline"
        selectedKeys={[pathname]}
        inlineCollapsed={collapsed}
        inlineIndent={12}
        items={items}
        onClick={({ key }) => navigate(key)}
        style={{ background: 'transparent', color: 'var(--text)', borderRight: 0 }}
      />
      <div className="sidebar-footer">
        <Button
          id="collapseBtn"
          className="collapse-btn"
          type="default"
          size="small"
          onClick={onToggle}
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        />
      </div>
    </aside>
  )
}
