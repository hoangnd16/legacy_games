import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

const Bird = ({ position, size }) => {
    const meshRef = useRef()

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 5) * 0.2
        }
    })

    return (
        <mesh ref={meshRef} position={[1, position.y / 100 - 2.5, 0]}>
            <sphereGeometry args={[size / 100, 16, 16]} />
            <meshStandardMaterial
                color="#14b8a6"
                emissive="#0d9488"
                emissiveIntensity={0.5}
                metalness={0.6}
                roughness={0.3}
            />
            <pointLight color="#14b8a6" intensity={2} distance={5} />
        </mesh>
    )
}

const Pipe = ({ pipe, width, gap }) => {
    return (
        <group position={[pipe.x / 100 - 4, 0, 0]}>
            {/* Top pipe */}
            <mesh position={[0, pipe.gapY / 100 / 2 + 3, 0]}>
                <boxGeometry args={[width / 100, pipe.gapY / 100, 1]} />
                <meshStandardMaterial
                    color="#10b981"
                    emissive="#059669"
                    emissiveIntensity={0.2}
                    metalness={0.7}
                    roughness={0.4}
                />
            </mesh>

            {/* Bottom pipe */}
            <mesh position={[0, -(600 - pipe.gapY - gap) / 100 / 2 - 3, 0]}>
                <boxGeometry args={[width / 100, (600 - pipe.gapY - gap) / 100, 1]} />
                <meshStandardMaterial
                    color="#10b981"
                    emissive="#059669"
                    emissiveIntensity={0.2}
                    metalness={0.7}
                    roughness={0.4}
                />
            </mesh>
        </group>
    )
}

const Background = () => {
    const meshRef = useRef()

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.position.x = -state.clock.elapsedTime * 0.5
        }
    })

    return (
        <group>
            <mesh position={[0, 0, -3]} receiveShadow>
                <planeGeometry args={[20, 12]} />
                <meshStandardMaterial
                    color="#0ea5e9"
                    metalness={0.3}
                    roughness={0.7}
                />
            </mesh>

            <mesh ref={meshRef} position={[0, -5, -2]}>
                <planeGeometry args={[40, 2]} />
                <meshStandardMaterial
                    color="#16a34a"
                    metalness={0.2}
                    roughness={0.8}
                />
            </mesh>
        </group>
    )
}

const FlappyBirdCanvas = ({ bird, pipes, birdSize, pipeWidth, pipeGap }) => {
    return (
        <Canvas
            camera={{ position: [0, 0, 10], fov: 50 }}
            style={{ width: '100%', height: '100%' }}
        >
            <color attach="background" args={['#0a0a0f']} />
            <ambientLight intensity={0.6} />
            <directionalLight position={[10, 10, 5]} intensity={0.8} />
            <pointLight position={[0, 0, 8]} intensity={0.5} color="#14b8a6" />

            <Background />

            <Bird position={bird} size={birdSize} />

            {pipes.map((pipe, index) => (
                <Pipe
                    key={index}
                    pipe={pipe}
                    width={pipeWidth}
                    gap={pipeGap}
                />
            ))}
        </Canvas>
    )
}

export default FlappyBirdCanvas
