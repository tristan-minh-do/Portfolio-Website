"use client";
import { useEffect, useRef } from "react";
import createGlobe, { type COBEOptions } from "cobe";
import { cn } from "@/src/lib/utils";

const DRAG_SENSITIVITY = 320

const MARKER = [115 / 255, 163 / 255, 209 / 255] as [number, number, number]

const OTTAWA: [number, number] = [45.4215, -75.6972]
const HAIPHONG: [number, number] = [20.8449, 106.6881]
const AUCKLAND: [number, number] = [-36.8509, 174.7633]
const BOGOTA: [number, number] = [4.711, -74.0721]
const DAR_ES_SALAAM: [number, number] = [-6.7924, 39.2083]
const MARRAKESH: [number, number] = [31.6295, -7.9811]
const LISBON: [number, number] = [38.7223, -9.1393]
const MYTILENE: [number, number] = [39.1067, 26.5573]

const GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.3,
  dark: 0,
  diffuse: 0.4,
  mapSamples: 16000,
  mapBrightness: 1.2,
  baseColor: [1, 1, 1],
  markerColor: MARKER,
  glowColor: [1, 1, 1],
  markerElevation: 0,
  arcColor: MARKER,
  arcWidth: 0.45,
  arcHeight: 0.28,
  markers: [
    { location: OTTAWA, size: 0.08 },
    { location: HAIPHONG, size: 0.08 },
    { location: AUCKLAND, size: 0.08 },
    { location: BOGOTA, size: 0.08 },
    { location: DAR_ES_SALAAM, size: 0.08 },
    { location: MARRAKESH, size: 0.08 },
    { location: LISBON, size: 0.08 },
    { location: MYTILENE, size: 0.08 },
  ],
  arcs: [
    { from: OTTAWA, to: LISBON },
    { from: OTTAWA, to: BOGOTA },
    { from: LISBON, to: MARRAKESH },
    { from: LISBON, to: MYTILENE },
    { from: MARRAKESH, to: DAR_ES_SALAAM },
    { from: DAR_ES_SALAAM, to: HAIPHONG },
    { from: HAIPHONG, to: AUCKLAND },
  ],
}

export function Globe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const dragging = useRef(false)
  const lastX = useRef(0)
  const phiRef = useRef(0)
  const velocity = useRef(0)
  const widthRef = useRef(0)

  useEffect(() => {
    let frame = 0
    widthRef.current = Math.max(canvasRef.current?.offsetWidth ?? 0, 1)
    const globe = createGlobe(canvasRef.current!, {
      ...GLOBE_CONFIG,
      width: widthRef.current,
      height: widthRef.current,
    })

    const onResize = () => {
      if (!canvasRef.current) return
      const next = Math.max(canvasRef.current.offsetWidth, 1)
      if (next === widthRef.current) return
      widthRef.current = next
      globe.update({ width: next, height: next })
    }
    window.addEventListener("resize", onResize)
    onResize()

    const animate = () => {
      if (!dragging.current) {
        phiRef.current += 0.005 + velocity.current
        velocity.current *= 0.9
        if (Math.abs(velocity.current) < 0.00005) velocity.current = 0
      }
      globe.update({ phi: phiRef.current })
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)

    const fade = window.setTimeout(() => {
      if (canvasRef.current) canvasRef.current.style.opacity = "1"
    }, 0)

    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(fade)
      globe.destroy()
      window.removeEventListener("resize", onResize)
    }
  }, [])

  return (
    <div
      className={cn(
        "absolute inset-0 mx-auto aspect-square w-full max-w-150",
        className
      )}
    >
      <canvas
        className="size-full cursor-grab touch-none opacity-0 transition-opacity duration-500 contain-[layout_paint_size] active:cursor-grabbing"
        ref={canvasRef}
        onPointerDown={(event) => {
          dragging.current = true
          lastX.current = event.clientX
          velocity.current = 0
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerMove={(event) => {
          if (!dragging.current) return
          const dx = event.clientX - lastX.current
          lastX.current = event.clientX
          const deltaPhi = dx / DRAG_SENSITIVITY
          phiRef.current += deltaPhi
          velocity.current = deltaPhi
        }}
        onPointerUp={(event) => {
          if (!dragging.current) return
          dragging.current = false
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId)
          }
        }}
        onPointerCancel={() => {
          dragging.current = false
        }}
      />
    </div>
  )
}
