import { motionContent } from '../../features/knowledge-base/motionContent'
import { useMotionStore } from '../../features/motion-detection/motionStore'

export function MotionDemoToggle() {
  const activeMotionId = useMotionStore((state) => state.activeMotionId)
  const setActiveMotionId = useMotionStore((state) => state.setActiveMotionId)

  return (
    <div className="segmented-control" aria-label="动作演示切换">
      {motionContent.map((motion) => (
        <button
          key={motion.id}
          type="button"
          className={activeMotionId === motion.id ? 'is-active' : ''}
          onClick={() => setActiveMotionId(motion.id)}
        >
          {motion.label}
        </button>
      ))}
    </div>
  )
}
