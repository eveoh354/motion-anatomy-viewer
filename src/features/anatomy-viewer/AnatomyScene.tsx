import { Grid } from '@react-three/drei'
import { AnatomyModel } from './AnatomyModel'

export function AnatomyScene() {
  return (
    <group position={[0, -0.95, 0]}>
      <Grid
        position={[0, -5.35, 0]}
        args={[10, 10]}
        cellSize={0.6}
        cellThickness={0.6}
        cellColor="#cabaa0"
        sectionSize={2.4}
        sectionThickness={1.2}
        sectionColor="#8a7654"
        fadeDistance={18}
        fadeStrength={1.2}
        infiniteGrid
      />
      <AnatomyModel />
    </group>
  )
}
