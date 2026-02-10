import React from 'react'
import { HashRouter } from 'react-router-dom'
import Router from '@/router/index.jsx'
import Sidebar from '@/components/Sidebar.jsx'
import Toolbar from '@/components/Toolbar.jsx'
 

export default function App() {
  const [collapsed, setCollapsed] = React.useState(window.innerWidth < 768)
  React.useEffect(() => {
    const h = () => setCollapsed(window.innerWidth < 768)
    window.addEventListener('resize', h)
    return () => window.removeEventListener('resize', h)
  }, [])
  const appClass = 'app' + (collapsed ? ' collapsed' : '')
  return (
    <HashRouter>
      <div className={appClass}>
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(v => !v)} />
        <main className="stage">
          <Toolbar />
          <div className="page">
            <Router />
          </div>
        </main>
      </div>
    </HashRouter>
  )
}
