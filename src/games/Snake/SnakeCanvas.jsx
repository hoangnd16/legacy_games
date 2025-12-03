import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

const SnakeSegment = ({ position, isHead }) => {
    const meshRef = useRef()

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += 0.01
            if (isHead) {
                meshRef.current.scale.x = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.1
                meshRef.current.scale.z = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.1
            }
        }
    })

    return (
        <mesh
            ref={meshRef}
            position={[position.x - 10, 0, position.y - 10]}
        >
            <boxGeometry args={[0.9, 0.9, 0.9]} />
            <meshStandardMaterial
                color={isHead ? '#10b981' : '#059669'}
                emissive={isHead ? '#10b981' : '#047857'}
                emissiveIntensity={isHead ? 0.5 : 0.3}
                metalness={0.8}
                roughness={0.2}
            />
        </mesh>
    )
}

const Food = ({ position }) => {
    const meshRef = useRef()

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += 0.02
            meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.2
        }
    })

    return (
        <mesh
            ref={meshRef}
            position={[position.x - 10, 0, position.y - 10]}
        >
            <sphereGeometry args={[0.4, 16, 16]} />
            <meshStandardMaterial
                color="#ef4444"
                emissive="#dc2626"
                emissiveIntensity={0.8}
                metalness={0.6}
                roughness={0.3}
            />
            <pointLight color="#ef4444" intensity={2} distance={3} />
        </mesh>
    )
}

const Grid = ({ size }) => {
    return (
        <group>
            <gridHelper args={[size, size, '#6366f1', '#3730a3']} position={[0, -0.5, 0]} />
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.51, 0]} receiveShadow>
                <planeGeometry args={[size, size]} />
                <meshStandardMaterial
                    color="#0a0a0f"
                    metalness={0.9}
                    roughness={0.1}
                />
            </mesh>
        </group>
    )
}

const SnakeCanvas = ({ snake, food, gridSize }) => {
    return (
        <Canvas
            camera={{ position: [0, 15, 15], fov: 50 }}
            shadows
            style={{ width: '100%', height: '100%' }}
        >
            <color attach="background" args={['#0a0a0f']} />
            <ambientLight intensity={0.3} />
            <directionalLight
                position={[10, 10, 5]}
                intensity={1}
                castShadow
            />
            <pointLight position={[0, 10, 0]} intensity={0.5} color="#6366f1" />

            <Grid size={gridSize} />

            {snake.map((segment, index) => (
                <SnakeSegment
                    key={index}
                    position={segment}
                    isHead={index === 0}
                />
            ))}

            <Food position={food} />

            <OrbitControls
                enableZoom={false}
                maxPolarAngle={Math.PI / 2.5}
                minPolarAngle={Math.PI / 6}
            />
        </Canvas>
    )
}

export default SnakeCanvas
