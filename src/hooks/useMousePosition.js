import { useEffect, useRef } from 'react'

/**
 * Tracks pointer position normalized to a -1..1 range on both axes, with
 * (0,0) at the center of the viewport. Stored in a ref (not state) so
 * consumers driving a render-loop (e.g. R3F useFrame) don't cause React
 * re-renders on every move.
 *
 * Deliberately uses the Pointer Events API rather than mouse-only events:
 * for a mouse this fires continuously (ambient hover parallax), and for
 * touch it only fires while a finger is down and moving — which naturally
 * turns the same code into "drag to rotate" on phones and tablets, with
 * no separate touch-handling branch needed.
 */
export function useMousePosition() {
  const position = useRef({ x: 0, y: 0 })

  useEffect(() => {
    function handleMove(event) {
      position.current.x = (event.clientX / window.innerWidth) * 2 - 1
      position.current.y = -(event.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', handleMove, { passive: true })
    return () => window.removeEventListener('pointermove', handleMove)
  }, [])

  return position
}
