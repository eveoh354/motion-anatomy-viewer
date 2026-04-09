import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'
import { MOUSE, TOUCH } from 'three'
import { AnatomyScene } from '../../features/anatomy-viewer/AnatomyScene'
import { useMotionStore } from '../../features/motion-detection/motionStore'

function ModelLoader() {
  const text = 'LOADING ANATOMY MODEL'

  return (
    <Html center>
      <div className="model-loader" aria-label="正在载入真实人体骨骼模型">
        <div className="model-loader-ring">
          <div className="model-loader-core" />
          <div className="model-loader-orbit">
            {text.split('').map((char, index) => (
              <span
                key={`${char}-${index}`}
                style={
                  {
                    '--char-index': index,
                    '--char-total': text.length,
                  } as React.CSSProperties
                }
              >
                {char}
              </span>
            ))}
          </div>
        </div>
        <p>正在载入真实人体骨骼模型</p>
      </div>
    </Html>
  )
}

export function ViewerStage() {
  const autoRotateEnabled = useMotionStore((state) => state.autoRotateEnabled)
  const setAutoRotateEnabled = useMotionStore((state) => state.setAutoRotateEnabled)

  return (
    <div className="viewer-shell is-fullscreen">
      <Canvas camera={{ position: [0, -0.95, 11.8], fov: 26 }}>
        <color attach="background" args={['#f4efe6']} />
        <fog attach="fog" args={['#f4efe6', 24, 44]} />
        <ambientLight intensity={1.4} />
        <directionalLight position={[3, 6, 4]} intensity={2.6} color="#fff4dd" />
        <directionalLight position={[-5, 2, -3]} intensity={1.1} color="#9dc7ff" />

        <Suspense
          fallback={
            <ModelLoader />
          }
        >
          <AnatomyScene />
        </Suspense>

        <OrbitControls
          makeDefault
          enableRotate
          enablePan
          enableDamping
          dampingFactor={0.08}
          rotateSpeed={0.9}
          zoomSpeed={0.8}
          panSpeed={0.65}
          target={[0, -0.6, 0]}
          autoRotate={autoRotateEnabled}
          autoRotateSpeed={-0.6}
          minDistance={4.6}
          maxDistance={24}
          minPolarAngle={0.35}
          maxPolarAngle={2.75}
          mouseButtons={{
            LEFT: MOUSE.ROTATE,
            MIDDLE: MOUSE.DOLLY,
            RIGHT: MOUSE.PAN,
          }}
          touches={{
            ONE: TOUCH.ROTATE,
            TWO: TOUCH.DOLLY_PAN,
          }}
          onStart={() => setAutoRotateEnabled(false)}
        />
      </Canvas>

      <div className="viewer-caption">
        <span>
          {autoRotateEnabled
            ? '空闲时模型会缓慢旋转，左键拖拽可接管视角'
            : '你已接管视角，模型不会再自动旋转'}
        </span>
        <span>悬浮骨骼节点可查看结构名称</span>
      </div>
    </div>
  )
}
