import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, OrbitControls } from '@react-three/drei'

const getTileColor = (value) => {
    const colors = {
        0: '#1a1a2e',
        2: '#eee4da',
        4: '#ede0c8',
        8: '#f2b179',
        16: '#f59563',
        32: '#f67c5f',
        64: '#f65e3b',
        128: '#edcf72',
        256: '#edcc61',
        512: '#edc850',
        1024: '#edc53f',
        2048: '#edc22e'
    }
    return colors[value] || '#3c3a32'
}

const Tile = ({ position, value }) => {
    const meshRef = useRef()

    useFrame((state) => {
        if (meshRef.current && value > 0) {
            meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime + position[0] + position[1]) * 0.1
        }
    })

    return (
        <group position={position}>
            <mesh ref={meshRef}>
                <boxGeometry args={[2.2, 2.2, 0.5]} />
                <meshStandardMaterial
                    color={getTileColor(value)}
                    emissive={value >= 128 ? getTileColor(value) : '#000000'}
                    emissiveIntensity={value >= 128 ? 0.3 : 0}
                    metalness={0.6}
                    roughness={0.4}
                />
            </mesh>

            {value > 0 && (
                <Text
                    position={[0, 0, 0.3]}
                    fontSize={value >= 1024 ? 0.8 : 1}
                    color={value <= 4 ? '#776e65' : '#f9f6f2'}
                    anchorX="center"
                    anchorY="middle"
                    fontWeight="bold"
                >
                    {value}
                </Text>
            )}

            {value >= 128 && (
                <pointLight
                    color={getTileColor(value)}
                    intensity={1}
                    distance={5}
                />
            )}
        </group>
    )
}

const Grid = () => {
    return (
        <mesh position={[0, 0, -0.5]} receiveShadow>
            <boxGeometry args={[10, 10, 0.2]} />
            <meshStandardMaterial
                color="#bbada0"
                metalness={0.3}
                roughness={0.7}
            />
        </mesh>
    )
}

const Game2048Canvas = ({ grid }) => {
    return (
        <Canvas
            camera={{ position: [0, 0, 15], fov: 50 }}
            style={{ width: '100%', height: '100%' }}
        >
            <color attach="background" args={['#0a0a0f']} />
            <ambientLight intensity={0.6} />
            <directionalLight position={[10, 10, 5]} intensity={0.8} />
            <pointLight position={[0, 0, 10]} intensity={0.5} color="#f97316" />

            <Grid />

            {grid.map((row, r) =>
                row.map((value, c) => (
                    <Tile
                        key={`${r}-${c}`}
                        position={[c * 2.5 - 3.75, 3.75 - r * 2.5, 0]}
                        value={value}
                    />
                ))
            )}

            <OrbitControls
                enableZoom={false}
                maxPolarAngle={Math.PI / 2}
                minPolarAngle={Math.PI / 6}
            />
        </Canvas>
    )
}

export default Game2048Canvas
