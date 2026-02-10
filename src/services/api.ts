const base = (import.meta as any).env?.VITE_APP_API_BASE || '/api'
export async function getStations(){
  const r = await fetch(`${base}/stations`).catch(()=>null)
  if (!r || !r.ok) return [{name:'站点 1', status:'正常'}]
  return r.json()
}
export async function getRainSummary(){
  const r = await fetch(`${base}/rain/summary`).catch(()=>null)
  if (!r || !r.ok) return [{label:'过去1小时',value:3.1}]
  return r.json()
}
