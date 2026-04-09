import './App.css'
import { CameraPanel } from './components/camera/CameraPanel'
import { ControlPanel } from './components/panels/ControlPanel'
import { ViewerStage } from './components/viewer/ViewerStage'

function App() {
  return (
    <div className="app-shell">
      <ViewerStage />

      {/* <header className="floating-header">
        <div className="hero-copy">
          <p className="eyebrow">Anatomy Motion Viewer</p>
          <h1>人体动作与结构联动观察</h1>
          <p className="lede">
            用摄像头识别基础动作，在 3D 示意模型里观察当前更值得留意的骨骼与关节结构。
          </p>
        </div>
        <div className="hero-status">
          <span className="status-dot" />
          <div>
            <strong>当前阶段</strong>
            <p>Phase 0 脚手架已打通，下一步可接 MediaPipe Pose 与真实模型资源。</p>
          </div>
        </div>
      </header> */}

      <aside className="right-rail">
        <ControlPanel />
        <CameraPanel />
      </aside>
    </div>
  )
}

export default App
