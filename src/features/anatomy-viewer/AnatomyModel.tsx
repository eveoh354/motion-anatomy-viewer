import { useGLTF } from '@react-three/drei'
import { useEffect, useMemo, useState } from 'react'
import type { ThreeEvent } from '@react-three/fiber'
import {
  Box3,
  Color,
  Group,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  Vector3,
} from 'three'
import { Html } from '@react-three/drei'
import { anatomyContentById } from '../knowledge-base/anatomyContent'
import { useMotionStore } from '../motion-detection/motionStore'
import { highlightMap } from './highlightMap'
import { useHoverStore } from './hoverStore'
import type { ModelId } from '../../types/anatomy'

const MODEL_PATH = '/models/open3d/overview-skeleton.glb'

type MeshWithMaterial = Mesh & {
  material: MeshStandardMaterial
}

type CloneSide = 'center' | 'right' | 'left'

const structurePatterns: Record<string, RegExp[]> = {
  shoulder_joint: [/clavicle/i, /scapula/i, /humerus/i],
  scapular_belt: [/clavicle/i, /scapula/i],
  humerus: [/humerus/i],
  elbow_joint: [/radius/i, /ulna/i],
  spine: [/vertebrae/i, /atlas/i, /axis/i, /sacrum/i, /coccyx/i],
  pelvis: [/hip bone/i, /sacrum/i, /coccyx/i],
  femur: [/femur/i],
  knee_joint: [/femur/i, /tibia/i, /fibula/i, /patella/i],
  patella: [/patella/i],
  tibia: [/tibia/i, /fibula/i],
  ankle_joint: [
    /talus/i,
    /calcaneus/i,
    /navicular/i,
    /cuboid/i,
    /cuneiform/i,
    /metatarsal/i,
  ],
}

function sanitizeNodeName(name: string) {
  return name
    .replace(/\.r\.?$/i, '')
    .replace(/\.l\.?$/i, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function toDisplayLabel(name: string, side: CloneSide) {
  const base = sanitizeNodeName(name)

  if (side === 'left') {
    return `${base} left`
  }

  if (side === 'right' && /\.r\.?$/i.test(name)) {
    return `${base} right`
  }

  return base
}

function resolveStructureId(name: string) {
  for (const [structureId, patterns] of Object.entries(structurePatterns)) {
    if (patterns.some((pattern) => pattern.test(name))) {
      return structureId
    }
  }

  return null
}

function markScene(object: Object3D, side: CloneSide) {
  object.traverse((child) => {
    child.userData.side = side

    if (!(child instanceof Mesh)) {
      return
    }

    const material = Array.isArray(child.material)
      ? child.material[0]
      : child.material

    if (material instanceof MeshStandardMaterial) {
      const clonedMaterial = material.clone()
      clonedMaterial.transparent = false
      clonedMaterial.opacity = 1
      clonedMaterial.depthWrite = true
      child.material = clonedMaterial
      child.userData.baseColor = clonedMaterial.color.clone()
    }

    child.userData.structureId = resolveStructureId(child.name)
    child.userData.displayLabel = toDisplayLabel(child.name, side)
  })

  return object
}

function applyModelPreset(root: Group, selectedModel: ModelId) {
  const shoulderMultiplier = selectedModel === 'female' ? 0.94 : 1.05
  const pelvisMultiplier = selectedModel === 'female' ? 1.08 : 0.96
  const limbMultiplier = selectedModel === 'female' ? 0.97 : 1.02

  root.traverse((child) => {
    if (!(child instanceof Mesh)) {
      return
    }

    const structureId = child.userData.structureId as string | null
    const side = child.userData.side as CloneSide
    const sideDirection = side === 'left' ? -1 : side === 'right' ? 1 : 0

    if (structureId === 'shoulder_joint' || structureId === 'scapular_belt') {
      child.position.x *= shoulderMultiplier
    }

    if (structureId === 'humerus' || structureId === 'elbow_joint') {
      child.position.x *= limbMultiplier
    }

    if (structureId === 'pelvis') {
      child.scale.x *= pelvisMultiplier
    }

    if (structureId === 'femur' || structureId === 'knee_joint') {
      child.position.x *= pelvisMultiplier
    }

    if (sideDirection !== 0 && structureId === 'pelvis') {
      child.position.x += 0.02 * sideDirection * (selectedModel === 'female' ? 1 : -1)
    }
  })
}

function buildDisplayGroup(scene: Group, selectedModel: ModelId) {
  const root = new Group()

  const central = scene.getObjectByName('Bones')?.clone(true)
  const rightBones = scene.getObjectByName('Bones_right')?.clone(true)
  const rightCartilages = scene.getObjectByName('Cartilages_right')?.clone(true)
  const mirroredBones = scene.getObjectByName('Bones_right')?.clone(true)
  const mirroredCartilages = scene.getObjectByName('Cartilages_right')?.clone(true)

  if (central) {
    root.add(markScene(central, 'center'))
  }

  if (rightBones) {
    root.add(markScene(rightBones, 'right'))
  }

  if (rightCartilages) {
    root.add(markScene(rightCartilages, 'right'))
  }

  if (mirroredBones) {
    mirroredBones.scale.x = -1
    root.add(markScene(mirroredBones, 'left'))
  }

  if (mirroredCartilages) {
    mirroredCartilages.scale.x = -1
    root.add(markScene(mirroredCartilages, 'left'))
  }

  applyModelPreset(root, selectedModel)

  const bounds = new Box3().setFromObject(root)
  const center = bounds.getCenter(new Vector3())
  const size = bounds.getSize(new Vector3())
  const targetHeight = 7.2
  const scale = targetHeight / size.y

  root.scale.setScalar(scale)
  root.position.set(-center.x * scale - 0.2, -center.y * scale - 0.7, -center.z * scale)

  return root
}

export function AnatomyModel() {
  const { scene } = useGLTF(MODEL_PATH)
  const activeMotionId = useMotionStore((state) => state.activeMotionId)
  const selectedModel = useMotionStore((state) => state.selectedModel)
  const hoveredObjectName = useHoverStore((state) => state.hoveredObjectName)
  const setHoveredStructure = useHoverStore((state) => state.setHoveredStructure)
  const [hoverTag, setHoverTag] = useState<{
    label: string
    position: [number, number, number]
  } | null>(null)

  const displayGroup = useMemo(
    () => buildDisplayGroup(scene.clone(true), selectedModel),
    [scene, selectedModel],
  )

  useEffect(() => {
    const highlightIds = new Set(highlightMap[activeMotionId])

    displayGroup.traverse((child) => {
      if (!(child instanceof Mesh)) {
        return
      }

      const mesh = child as MeshWithMaterial
      const baseColor = child.userData.baseColor as Color | undefined
      const structureId = child.userData.structureId as string | null
      const isHovered = hoveredObjectName === child.name
      const isHighlighted = structureId ? highlightIds.has(structureId) : false

      if (!baseColor) {
        return
      }

      mesh.material.color.copy(baseColor)
      mesh.material.emissive.set('#000000')
      mesh.material.emissiveIntensity = 0

      if (isHighlighted) {
        mesh.material.color.lerp(new Color('#f97316'), 0.45)
        mesh.material.emissive.set('#f97316')
        mesh.material.emissiveIntensity = 0.08
      }

      if (isHovered) {
        mesh.material.color.set('#0a72ef')
        mesh.material.emissive.set('#0a72ef')
        mesh.material.emissiveIntensity = 0.16
      }
    })
  }, [activeMotionId, displayGroup, hoveredObjectName])

  return (
    <>
      <primitive
        object={displayGroup}
        onPointerMove={(event: ThreeEvent<PointerEvent>) => {
          event.stopPropagation()

          const object = event.object
          const structureId = object.userData.structureId as string | null
          const label = (object.userData.displayLabel as string | null) ?? object.name

          setHoveredStructure({
            structureId,
            objectName: object.name,
            label,
            description: structureId
              ? anatomyContentById[structureId]?.description ?? null
              : null,
          })
          setHoverTag({
            label,
            position: [event.point.x, event.point.y + 0.12, event.point.z],
          })
        }}
        onPointerOut={(event: ThreeEvent<PointerEvent>) => {
          event.stopPropagation()
          setHoveredStructure({
            structureId: null,
            objectName: null,
            label: null,
            description: null,
          })
          setHoverTag(null)
        }}
      />
      {hoverTag ? (
        <Html
          position={hoverTag.position}
          center
          distanceFactor={10}
          zIndexRange={[120, 0]}
        >
          <div className="joint-label">{hoverTag.label}</div>
        </Html>
      ) : null}
    </>
  )
}

useGLTF.preload(MODEL_PATH)
