import type { MotionContent } from '../../types/anatomy'

export const motionContent: MotionContent[] = [
  { id: 'idle', label: '待机', observationText: '当前没有稳定识别到目标动作，先用中性状态浏览模型结构。', focusStructureIds: [] },
  { id: 'raise-hand', label: '抬手', observationText: '当前重点值得观察的是肩关节、肩胛带和上臂的联动关系。', focusStructureIds: ['shoulder_joint', 'scapular_belt', 'humerus', 'elbow_joint'] },
  { id: 'squat', label: '下蹲', observationText: '当前重点值得观察的是骨盆、膝关节与下肢支撑结构之间的联动。', focusStructureIds: ['pelvis', 'femur', 'knee_joint', 'patella', 'tibia', 'ankle_joint'] },
]

export const motionContentById = Object.fromEntries(
  motionContent.map((item) => [item.id, item]),
) as Record<string, MotionContent>
