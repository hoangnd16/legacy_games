import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, OrbitControls } from '@react-three/drei'

const Cell = ({ position, value, onClick, isWinning }) => {
    const meshRef = useRef()

    useFrame((state) => {
        if (meshRef.current && value) {
            meshRef.current.rotation.y += 0.01
        }
    })

    return (
        <group position={position}>
            <mesh onClick={onClick}>
                <boxGeometry args={[2.8, 2.8, 0.2]} />
                <meshStandardMaterial
                    color={isWinning ? '#10b981' : '#1a1a2e'}
                    emissive={isWinning ? '#059669' : '#000000'}
                    emissiveIntensity={isWinning ? 0.5 : 0}
                    metalness={0.7}
                    roughness={0.3}
                />
            </mesh>

            {value && (
                <group ref={meshRef}>
                    <Text
                        position={[0, 0, 0.3]}
                        fontSize={2}
                        color={value === 'X' ? '#6366f1' : '#ec4899'}
                        anchorX="center"
                        anchorY="middle"
                        font="/fonts/orbitron.woff"
                    >
                        {value}
                    </Text>
                    <pointLight
                        color={value === 'X' ? '#6366f1' : '#ec4899'}
                        intensity={2}
                        distance={5}
                    />
                </group>
            )}
        </group>
    )
}

const BoardGrid = () => {
    return (
        <group>
            {/* Vertical lines */}
            <mesh position={[-1, 0, 0]}>
                <boxGeometry args={[0.1, 9, 0.1]} />
                <meshStandardMaterial color="#6366f1" emissive="#6366f1" emissiveIntensity={0.3} />
            </mesh>
            <mesh position={[1, 0, 0]}>
                <boxGeometry args={[0.1, 9, 0.1]} />
                <meshStandardMaterial color="#6366f1" emissive="#6366f1" emissiveIntensity={0.3} />
            </mesh>

            {/* Horizontal lines */}
            <mesh position={[0, -1, 0]}>
                <boxGeometry args={[9, 0.1, 0.1]} />
                <meshStandardMaterial color="#6366f1" emissive="#6366f1" emissiveIntensity={0.3} />
            </mesh>
            <mesh position={[0, 1, 0]}>
                <boxGeometry args={[9, 0.1, 0.1]} />
                <meshStandardMaterial color="#6366f1" emissive="#6366f1" emissiveIntensity={0.3} />
            </mesh>
        </group>
    )
}

const TicTacToeCanvas = ({ board, onCellClick, winningLine }) => {
    const positions = [
        [-3, 3, 0], [0, 3, 0], [3, 3, 0],
        [-3, 0, 0], [0, 0, 0], [3, 0, 0],
        [-3, -3, 0], [0, -3, 0], [3, -3, 0]
    ]

    return (
        <Canvas
            camera={{ position: [0, 0, 12], fov: 50 }}
            style={{ width: '100%', height: '100%' }}
        >
            <color attach="background" args={['#0a0a0f']} />
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <pointLight position={[0, 0, 10]} intensity={0.5} color="#6366f1" />

            <BoardGrid />

            {board.map((value, index) => (
                <Cell
                    key={index}
                    position={positions[index]}
                    value={value}
                    onClick={() => onCellClick(index)}
                    isWinning={winningLine && winningLine.includes(index)}
                />
            ))}

            <OrbitControls
                enableZoom={false}
                maxPolarAngle={Math.PI / 2}
                minPolarAngle={Math.PI / 6}
            />
        </Canvas>
    )
}

export default TicTacToeCanvas
