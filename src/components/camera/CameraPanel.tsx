import { useEffect, useRef, useState } from 'react'

type CameraState = 'idle' | 'requesting' | 'active' | 'error'

export function CameraPanel() {
  const [cameraState, setCameraState] = useState<CameraState>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const streamRef = useRef<MediaStream | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop())
    }
  }, [])

  async function startCamera() {
    if (streamRef.current) {
      setCameraState('active')
      return
    }

    if (!window.isSecureContext) {
      setCameraState('error')
      setErrorMessage('摄像头需要在 HTTPS 或 localhost 环境下使用。')
      return
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraState('error')
      setErrorMessage('当前浏览器环境不支持 getUserMedia。')
      return
    }

    try {
      setCameraState('requesting')
      setErrorMessage('')

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: 'user',
          width: { ideal: 960 },
          height: { ideal: 540 },
        },
      })

      streamRef.current = stream

      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }

      setCameraState('active')
    } catch (error) {
      setCameraState('error')
      setErrorMessage(error instanceof Error ? error.message : '摄像头暂时不可用')
    }
  }

  function stopCamera() {
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null

    if (videoRef.current) {
      videoRef.current.srcObject = null
    }

    setCameraState('idle')
  }

  return (
    <section className="side-card">
      <div className="side-card-header">
        <div>
          <p className="panel-label">输入面板</p>
          <h3>摄像头与识别入口</h3>
        </div>
      </div>

      <div className="camera-card">
        <div className="camera-frame">
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className="camera-video"
          />
          {cameraState !== 'active' ? (
            <div className="camera-overlay">
              <p>{cameraState === 'requesting' ? '正在请求摄像头权限…' : '点击下方按钮开启摄像头'}</p>
            </div>
          ) : null}
        </div>

        <div className="camera-actions">
          <button
            className="primary-button"
            type="button"
            onClick={cameraState === 'active' ? stopCamera : startCamera}
          >
            {cameraState === 'active' ? '关闭摄像头' : '开启摄像头'}
          </button>
          <span className={`camera-state is-${cameraState}`}>
            {cameraState === 'idle' && '尚未开启'}
            {cameraState === 'requesting' && '请求权限中'}
            {cameraState === 'active' && '实时视频已接入'}
            {cameraState === 'error' && '权限或设备异常'}
          </span>
        </div>

        <p className="muted-text">
          建议使用 `https://localhost` 访问。后续这里会叠加姿态关键点与识别状态。
        </p>
        {errorMessage ? <p className="error-text">{errorMessage}</p> : null}
      </div>
    </section>
  )
}
