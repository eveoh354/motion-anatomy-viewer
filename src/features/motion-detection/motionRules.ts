import type { MotionId } from '../../types/anatomy'

export type PoseKeypoint = {
  x: number
  y: number
  z?: number
  visibility?: number
}

export type PoseFrame = {
  leftShoulder?: PoseKeypoint
  rightShoulder?: PoseKeypoint
  leftWrist?: PoseKeypoint
  rightWrist?: PoseKeypoint
  leftHip?: PoseKeypoint
  rightHip?: PoseKeypoint
  leftKnee?: PoseKeypoint
  rightKnee?: PoseKeypoint
}

export function detectMotionFromPose(_frame: PoseFrame): MotionId {
  void _frame
  return 'idle'
}
