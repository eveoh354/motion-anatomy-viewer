import type { MotionId } from '../../types/anatomy'

export const highlightMap: Record<MotionId, string[]> = {
  idle: [],
  'raise-hand': ['shoulder_joint', 'scapular_belt', 'humerus', 'elbow_joint'],
  squat: ['pelvis', 'femur', 'knee_joint', 'patella', 'tibia', 'ankle_joint'],
}
