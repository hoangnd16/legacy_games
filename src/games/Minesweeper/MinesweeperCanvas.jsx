import { Canvas } from '@react-three/fiber'
import { Text, OrbitControls } from '@react-three/drei'

const Cell = ({ row, col, cell, onClick, onRightClick }) => {
    const position = [col - 4.5, 4.5 - row, 0]

    const handleClick = (e) => {
        e.stopPropagation()
        if (e.button === 2 || e.nativeEvent.button === 2) {
            onRightClick(row, col)
        } else {
            onClick(row, col)
        }
    }

    const getColor = () => {
        if (cell.isFlagged) return '#f59e0b'
        if (!cell.isRevealed) return '#3730a3'
        if (cell.isMine) return '#ef4444'
        return '#1a1a2e'
    }

    return (
        <group position={position}>
            <mesh
                onClick={handleClick}
                onPointerDown={handleClick}
                onContextMenu={(e) => e.preventDefault()}
            >
                <boxGeometry args={[0.95, 0.95, 0.3]} />
                <meshStandardMaterial
                    color={getColor()}
                    emissive={getColor()}
                    emissiveIntensity={cell.isRevealed ? 0.2 : 0.1}
                    metalness={0.7}
                    roughness={0.3}
                />
            </mesh>

            {cell.isFlagged && !cell.isRevealed && (
                <Text
                    position={[0, 0, 0.2]}
                    fontSize={0.6}
                    color="#ffffff"
                    anchorX="center"
                    anchorY="middle"
                >
                    🚩
                </Text>
            )}

            {cell.isRevealed && cell.isMine && (
                <Text
                    position={[0, 0, 0.2]}
                    fontSize={0.6}
                    color="#ffffff"
                    anchorX="center"
                    anchorY="middle"
                >
                    💣
                </Text>
            )}

            {cell.isRevealed && !cell.isMine && cell.neighborMines > 0 && (
                <Text
                    position={[0, 0, 0.2]}
                    fontSize={0.5}
                    color={['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#a855f7', '#ec4899', '#06b6d4', '#84cc16'][cell.neighborMines - 1]}
                    anchorX="center"
                    anchorY="middle"
                    fontWeight="bold"
                >
                    {cell.neighborMines}
                </Text>
            )}
        </group>
    )
}

const MinesweeperCanvas = ({ grid, onCellClick, onCellRightClick }) => {
    if (!grid || grid.length === 0) {
        return (
            <Canvas
                camera={{ position: [0, 0, 12], fov: 50 }}
                style={{ width: '100%', height: '100%' }}
            >
                <color attach="background" args={['#0a0a0f']} />
                <ambientLight intensity={0.5} />
            </Canvas>
        )
    }

    return (
        <Canvas
            camera={{ position: [0, 0, 12], fov: 50 }}
            style={{ width: '100%', height: '100%' }}
            onContextMenu={(e) => e.preventDefault()}
        >
            <color attach="background" args={['#0a0a0f']} />
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <pointLight position={[0, 0, 10]} intensity={0.5} color="#6366f1" />

            {grid.map((row, rowIndex) =>
                row.map((cell, colIndex) => (
                    <Cell
                        key={`${rowIndex}-${colIndex}`}
                        row={rowIndex}
                        col={colIndex}
                        cell={cell}
                        onClick={onCellClick}
                        onRightClick={onCellRightClick}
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

export default MinesweeperCanvas
