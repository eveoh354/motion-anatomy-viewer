import type { AnatomyStructure } from '../../types/anatomy'

export const anatomyContent: AnatomyStructure[] = [
  { id: 'shoulder_joint', label: '肩关节', category: 'joint', description: '连接上肢与躯干，是抬手动作中最核心的活动区域之一，涉及锁骨、肩胛与肱骨联动。' },
  { id: 'scapular_belt', label: '肩胛带', category: 'joint-group', description: '肩胛骨与锁骨构成的联动区域，会影响手臂抬升时的整体轨迹。' },
  { id: 'humerus', label: '肱骨', category: 'bone', description: '上臂的主要长骨，在抬手和支撑动作中承担明显的传导作用。' },
  { id: 'elbow_joint', label: '肘关节', category: 'joint', description: '连接上臂与前臂，观察时通常会结合桡骨与尺骨一起理解这一关节区域。' },
  { id: 'spine', label: '脊柱', category: 'bone-group', description: '提供躯干支撑与稳定性，是很多动作判断中需要参考的中轴结构。' },
  { id: 'pelvis', label: '骨盆', category: 'bone-group', description: '连接躯干与下肢，在骨骼模型里主要对应髋骨、骶骨与尾骨组成的支撑区域。' },
  { id: 'femur', label: '股骨', category: 'bone', description: '大腿主要长骨，下蹲时与骨盆、膝关节共同完成主要承重联动。' },
  { id: 'knee_joint', label: '膝关节', category: 'joint', description: '下蹲动作中最容易被关注的结构之一，负责屈伸与缓冲。' },
  { id: 'patella', label: '髌骨', category: 'bone', description: '位于膝前方，帮助改善膝关节伸展时的力学传导。' },
  { id: 'tibia', label: '胫骨', category: 'bone', description: '小腿主要承重骨之一，观察时通常也会连同腓骨一起理解下肢支撑关系。' },
  { id: 'ankle_joint', label: '踝关节', category: 'joint', description: '连接小腿与足部，在蹲起时帮助维持重心与地面接触稳定。' },
]

export const anatomyContentById = Object.fromEntries(
  anatomyContent.map((item) => [item.id, item]),
) as Record<string, AnatomyStructure>
