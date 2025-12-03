import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

const Paddle = ({ position, width, height }) => {
    return (
        <mesh position={[position.x - 400 + width / 2, 300 - position.y, 0]}>
            <boxGeometry args={[width / 10, height / 10, 2]} />
            <meshStandardMaterial
                color="#ec4899"
                emissive="#db2777"
                emissiveIntensity={0.5}
                metalness={0.8}
                roughness={0.2}
            />
        </mesh>
    )
}

const Ball = ({ position }) => {
    const meshRef = useRef()

    useFrame(() => {
        if (meshRef.current) {
            meshRef.current.rotation.x += 0.1
            meshRef.current.rotation.y += 0.1
        }
    })

    return (
        <mesh ref={meshRef} position={[position.x - 400, 300 - position.y, 0]}>
            <sphereGeometry args={[0.6, 16, 16]} />
            <meshStandardMaterial
                color="#ffffff"
                emissive="#ffffff"
                emissiveIntensity={0.8}
                metalness={0.9}
                roughness={0.1}
            />
            <pointLight color="#ffffff" intensity={3} distance={10} />
        </mesh>
    )
}

const Brick = ({ brick }) => {
    if (!brick.visible) return null

    return (
        <mesh position={[brick.x - 400 + brick.width / 2, 300 - brick.y - brick.height / 2, 0]}>
            <boxGeometry args={[brick.width / 10, brick.height / 10, 1.5]} />
            <meshStandardMaterial
                color={brick.color}
                emissive={brick.color}
                emissiveIntensity={0.3}
                metalness={0.7}
                roughness={0.3}
            />
        </mesh>
    )
}

const Background = ({ width, height }) => {
    return (
        <mesh position={[0, 0, -2]} receiveShadow>
            <planeGeometry args={[width / 10, height / 10]} />
            <meshStandardMaterial
                color="#1a1a2e"
                metalness={0.5}
                roughness={0.5}
            />
        </mesh>
    )
}

const BreakoutCanvas = ({ paddle, ball, bricks, canvasWidth, canvasHeight }) => {
    return (
        <Canvas
            camera={{ position: [0, 0, 50], fov: 50 }}
            style={{ width: '100%', height: '100%' }}
        >
            <color attach="background" args={['#0a0a0f']} />
            <ambientLight intensity={0.4} />
            <directionalLight position={[10, 10, 5]} intensity={0.8} />
            <pointLight position={[0, 0, 20]} intensity={0.5} color="#ec4899" />

            <Background width={canvasWidth} height={canvasHeight} />

            {bricks.map((brick, index) => (
                <Brick key={index} brick={brick} />
            ))}

            <Paddle position={paddle} width={100} height={20} />
            <Ball position={ball} />
        </Canvas>
    )
}

export default BreakoutCanvas
