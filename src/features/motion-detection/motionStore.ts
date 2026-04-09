import { create } from 'zustand'
import type {
  ModelId,
  MotionDetectionState,
  MotionId,
} from '../../types/anatomy'

type MotionStore = MotionDetectionState & {
  selectedModel: ModelId
  autoRotateEnabled: boolean
  setActiveMotionId: (motionId: MotionId) => void
  setSelectedModel: (modelId: ModelId) => void
  setWarnings: (warnings: string[]) => void
  setAutoRotateEnabled: (enabled: boolean) => void
}

export const useMotionStore = create<MotionStore>((set) => ({
  activeMotionId: 'idle',
  confidence: 1,
  visible: true,
  warnings: [],
  selectedModel: 'female',
  autoRotateEnabled: true,
  setActiveMotionId: (activeMotionId) => set({ activeMotionId }),
  setSelectedModel: (selectedModel) =>
    set({ selectedModel, autoRotateEnabled: true }),
  setWarnings: (warnings) => set({ warnings }),
  setAutoRotateEnabled: (autoRotateEnabled) => set({ autoRotateEnabled }),
}))
