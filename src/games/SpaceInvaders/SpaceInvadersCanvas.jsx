import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

const Player = ({ position }) => {
    const meshRef = useRef()

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2) * 0.2
        }
    })

    return (
        <mesh ref={meshRef} position={[position.x - 400, 300 - position.y, 0]}>
            <coneGeometry args={[2, 3, 3]} />
            <meshStandardMaterial
                color="#8b5cf6"
                emissive="#7c3aed"
                emissiveIntensity={0.5}
                metalness={0.8}
                roughness={0.2}
            />
            <pointLight color="#8b5cf6" intensity={2} distance={10} />
        </mesh>
    )
}

const Enemy = ({ enemy }) => {
    if (!enemy.alive) return null

    return (
        <mesh position={[enemy.x - 400, 300 - enemy.y, 0]}>
            <boxGeometry args={[3, 2, 2]} />
            <meshStandardMaterial
                color="#ef4444"
                emissive="#dc2626"
                emissiveIntensity={0.3}
                metalness={0.7}
                roughness={0.3}
            />
        </mesh>
    )
}

const Bullet = ({ bullet }) => {
    return (
        <mesh position={[bullet.x - 400, 300 - bullet.y, 0]}>
            <sphereGeometry args={[0.3, 8, 8]} />
            <meshStandardMaterial
                color="#10b981"
                emissive="#059669"
                emissiveIntensity={0.8}
                metalness={0.9}
                roughness={0.1}
            />
        </mesh>
    )
}

const Stars = () => {
    const stars = []
    for (let i = 0; i < 100; i++) {
        stars.push({
            x: (Math.random() - 0.5) * 100,
            y: (Math.random() - 0.5) * 80,
            z: -10 - Math.random() * 10
        })
    }

    return (
        <group>
            {stars.map((star, i) => (
                <mesh key={i} position={[star.x, star.y, star.z]}>
                    <sphereGeometry args={[0.1, 4, 4]} />
                    <meshBasicMaterial color="#ffffff" />
                </mesh>
            ))}
        </group>
    )
}

const SpaceInvadersCanvas = ({ player, enemies, bullets, canvasWidth, canvasHeight }) => {
    return (
        <Canvas
            camera={{ position: [0, 0, 50], fov: 50 }}
            style={{ width: '100%', height: '100%' }}
        >
            <color attach="background" args={['#0a0a0f']} />
            <ambientLight intensity={0.3} />
            <directionalLight position={[10, 10, 5]} intensity={0.8} />
            <pointLight position={[0, 0, 20]} intensity={0.5} color="#8b5cf6" />

            <Stars />

            <Player position={player} />

            {enemies.map((enemy, index) => (
                <Enemy key={index} enemy={enemy} />
            ))}

            {bullets.map((bullet, index) => (
                <Bullet key={index} bullet={bullet} />
            ))}
        </Canvas>
    )
}

export default SpaceInvadersCanvas
