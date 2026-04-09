import { MotionDemoToggle } from '../controls/MotionDemoToggle'
import { ModelToggle } from '../controls/ModelToggle'

export function ControlPanel() {
  return (
    <section className="side-card">
      <div className="side-card-header">
        <div>
          <p className="panel-label">操作面板</p>
          <h3>当前控制</h3>
        </div>
      </div>

      <div className="control-stack">
        <div className="control-group">
          <span className="info-kicker">模型选择</span>
          <ModelToggle />
        </div>

        <div className="control-group">
          <span className="info-kicker">动作预览</span>
          <MotionDemoToggle />
        </div>
      </div>
    </section>
  )
}
