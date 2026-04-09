import { useMotionStore } from '../../features/motion-detection/motionStore'

export function ModelToggle() {
  const selectedModel = useMotionStore((state) => state.selectedModel)
  const setSelectedModel = useMotionStore((state) => state.setSelectedModel)

  return (
    <div className="segmented-control" aria-label="模型切换">
      <button
        type="button"
        className={selectedModel === 'female' ? 'is-active' : ''}
        onClick={() => setSelectedModel('female')}
      >
        女性模型
      </button>
      <button
        type="button"
        className={selectedModel === 'male' ? 'is-active' : ''}
        onClick={() => setSelectedModel('male')}
      >
        男性模型
      </button>
    </div>
  )
}
