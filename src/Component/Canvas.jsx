import {  useGLTF } from '@react-three/drei'
import '../css/canvas-bg.css';

export default function ThreeBackground({ position, scale }) {
  const { scene } = useGLTF('/cloud_station.glb')
  return (
    <primitive object={scene} position={position} scale={scale} />
  )
}

