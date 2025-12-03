import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

const Wall = ({ x, y }) => {
    return (
        <mesh position={[x - 7, 7 - y, 0]}>
            <boxGeometry args={[0.9, 0.9, 0.9]} />
            <meshStandardMaterial
                color="#3730a3"
                emissive="#1e1b4b"
                emissiveIntensity={0.2}
                metalness={0.7}
                roughness={0.4}
            />
        </mesh>
    )
}

const Dot = ({ x, y }) => {
    return (
        <mesh position={[x - 7, 7 - y, 0]}>
            <sphereGeometry args={[0.1, 8, 8]} />
            <meshStandardMaterial
                color="#f59e0b"
                emissive="#f59e0b"
                emissiveIntensity={0.5}
            />
        </mesh>
    )
}

const PacManCharacter = ({ position }) => {
    const meshRef = useRef()

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 10) * 0.3
        }
    })

    return (
        <mesh ref={meshRef} position={[position.x - 7, 7 - position.y, 0]}>
            <sphereGeometry args={[0.4, 16, 16]} />
            <meshStandardMaterial
                color="#f0f000"
                emissive="#f0f000"
                emissiveIntensity={0.5}
                metalness={0.6}
                roughness={0.3}
            />
            <pointLight color="#f0f000" intensity={2} distance={5} />
        </mesh>
    )
}

const Ghost = ({ ghost }) => {
    return (
        <mesh position={[ghost.x - 7, 7 - ghost.y, 0]}>
            <sphereGeometry args={[0.4, 16, 16]} />
            <meshStandardMaterial
                color={ghost.color}
                emissive={ghost.color}
                emissiveIntensity={0.4}
                metalness={0.6}
                roughness={0.3}
            />
        </mesh>
    )
}

const PacManCanvas = ({ maze, pacman, ghosts, cellSize }) => {
    if (!maze || maze.length === 0) {
        return (
            <Canvas
                camera={{ position: [0, 0, 20], fov: 50 }}
                style={{ width: '100%', height: '100%' }}
            >
                <color attach="background" args={['#0a0a0f']} />
                <ambientLight intensity={0.5} />
            </Canvas>
        )
    }

    return (
        <Canvas
            camera={{ position: [0, 0, 20], fov: 50 }}
            style={{ width: '100%', height: '100%' }}
        >
            <color attach="background" args={['#0a0a0f']} />
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={0.8} />
            <pointLight position={[0, 0, 15]} intensity={0.5} color="#f59e0b" />

            {/* Render maze */}
            {maze.map((row, y) =>
                row.map((cell, x) => (
                    <group key={`${x}-${y}`}>
                        {cell.type === 'wall' && <Wall x={x} y={y} />}
                        {cell.hasDot && <Dot x={x} y={y} />}
                    </group>
                ))
            )}

            <PacManCharacter position={pacman} />

            {ghosts.map((ghost, index) => (
                <Ghost key={index} ghost={ghost} />
            ))}
        </Canvas>
    )
}

export default PacManCanvas
