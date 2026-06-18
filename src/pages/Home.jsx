import { Canvas } from '@react-three/fiber'
import { OrbitControls} from '@react-three/drei'
import { Center } from '@react-three/drei'
import { Html } from '@react-three/drei'
import ThreeBackground from '../Component/Canvas'
import '../css/canvas-bg.css';


export default function Home() {
  return (
    <Canvas 
      className="canvas-bg"
      style={{ width: '100vw', height: '100vh'}} 
      camera={{ position: [0, 0, 6] }}
    >
     <Html position={[0, 1, 0]}>
        <div className='html-style1'>
         <h1>Verification with Blockchain Technology</h1>
        </div>
        <div className='html-style2'>
          <h3>This website is designed to verify the authenticity of digital documents using blockchain technology in an efficient and secure manner.
          By leveraging the decentralized and transparent nature of blockchain, each verified document is permanently recorded and cannot be altered.
          </h3>
        </div>
      </Html>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      
      <OrbitControls />
      
      <Center>
        <ThreeBackground position={[0, -1, 0]} scale={[1, 1, 1]} />
      </Center>
    </Canvas>
  )
}
