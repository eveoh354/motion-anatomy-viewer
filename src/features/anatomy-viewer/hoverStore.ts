import { create } from 'zustand'

type HoverStore = {
  hoveredStructureId: string | null
  hoveredObjectName: string | null
  hoveredLabel: string | null
  hoveredDescription: string | null
  setHoveredStructure: (payload: {
    structureId: string | null
    objectName: string | null
    label: string | null
    description?: string | null
  }) => void
}

export const useHoverStore = create<HoverStore>((set) => ({
  hoveredStructureId: null,
  hoveredObjectName: null,
  hoveredLabel: null,
  hoveredDescription: null,
  setHoveredStructure: ({
    structureId,
    objectName,
    label,
    description = null,
  }) =>
    set({
      hoveredStructureId: structureId,
      hoveredObjectName: objectName,
      hoveredLabel: label,
      hoveredDescription: description,
    }),
}))
