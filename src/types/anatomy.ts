export type MotionId = 'idle' | 'raise-hand' | 'squat'

export type ModelId = 'female' | 'male'

export type AnatomyCategory = 'bone' | 'joint' | 'bone-group' | 'joint-group'

export type AnatomyStructure = {
  id: string
  label: string
  category: AnatomyCategory
  description: string
}

export type MotionContent = {
  id: MotionId
  label: string
  observationText: string
  focusStructureIds: string[]
}

export type MotionDetectionState = {
  activeMotionId: MotionId
  confidence: number
  visible: boolean
  warnings: string[]
}
