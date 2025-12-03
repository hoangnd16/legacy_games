import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

const Block = ({ x, y, color }) => {
    return (
        <mesh position={[x - 4.5, 20 - y - 0.5, 0]}>
            <boxGeometry args={[0.95, 0.95, 0.95]} />
            <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={0.3}
                metalness={0.7}
                roughness={0.3}
            />
        </mesh>
    )
}

const Grid = () => {
    return (
        <group>
            <mesh position={[0, 10, -0.5]} receiveShadow>
                <boxGeometry args={[10, 20, 0.1]} />
                <meshStandardMaterial
                    color="#1a1a2e"
                    metalness={0.5}
                    roughness={0.5}
                    opacity={0.3}
                    transparent
                />
            </mesh>
            <gridHelper args={[10, 10, '#6366f1', '#3730a3']} position={[0, 0, -0.5]} rotation={[0, 0, 0]} />
        </group>
    )
}

const TetrisCanvas = ({ grid, currentPiece, position }) => {
    return (
        <Canvas
            camera={{ position: [0, 10, 20], fov: 50 }}
            style={{ width: '100%', height: '100%' }}
        >
            <color attach="background" args={['#0a0a0f']} />
            <ambientLight intensity={0.4} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <pointLight position={[0, 15, 10]} intensity={0.5} color="#6366f1" />

            <Grid />

            {/* Render grid blocks */}
            {grid.map((row, y) =>
                row.map((cell, x) =>
                    cell ? <Block key={`${x}-${y}`} x={x} y={y} color={cell} /> : null
                )
            )}

            {/* Render current piece */}
            {currentPiece && currentPiece.shape.map((row, y) =>
                row.map((cell, x) =>
                    cell ? (
                        <Block
                            key={`current-${x}-${y}`}
                            x={position.x + x}
                            y={position.y + y}
                            color={currentPiece.color}
                        />
                    ) : null
                )
            )}

            <OrbitControls
                enableZoom={false}
                maxPolarAngle={Math.PI / 2}
                minPolarAngle={Math.PI / 6}
            />
        </Canvas>
    )
}

export default TetrisCanvas
