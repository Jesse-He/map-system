import { create } from 'zustand'
type LayerKey = 'wind' | 'pressure' | 'cloud' | 'temp' | 'rain' | 'status'
type State = { layers: Record<LayerKey, boolean>; toggleLayer: (key: LayerKey) => void }
export const useLayerStore = create<State>((set) => ({
  layers: { wind: true, pressure: true, cloud: false, temp: false, rain: true, status: true },
  toggleLayer: (key) => set((s) => ({ layers: { ...s.layers, [key]: !s.layers[key] } })),
}))
