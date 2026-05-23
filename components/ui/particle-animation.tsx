"use client"

import { useEffect, useRef } from "react"

declare global {
  interface Window {
    p5: any;
    gsap: any;
  }
}

export function ParticleAnimation() {
  const containerRef = useRef<HTMLDivElement>(null)
  const sketchRef = useRef<any>(null)

  useEffect(() => {
    // Load p5.js and GSAP
    const loadScripts = async () => {
      if (typeof window === "undefined") return

      // Load p5.js
      if (!window.p5) {
        const p5Script = document.createElement("script")
        p5Script.src = "https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.7.0/p5.min.js"
        document.head.appendChild(p5Script)
        await new Promise((resolve) => (p5Script.onload = resolve))
      }

      // Load GSAP
      if (!window.gsap) {
        const gsapScript = document.createElement("script")
        gsapScript.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"
        document.head.appendChild(gsapScript)
        await new Promise((resolve) => (gsapScript.onload = resolve))
      }

      // Initialize the sketch
      initSketch()
    }

    const initSketch = () => {
      if (!containerRef.current || !window.p5 || !window.gsap) return

      const sketch = (p: any) => {
        const particles: any[] = []
        const amount = p.windowWidth < 600 ? 800 : 1500
        const durationShrink = 8
        const durationGrow = 8
        const total = durationShrink + durationGrow
        
        // Cleopatra VIP Theme: Gold, Silver, Dark accents
        const theme = ["#D4AF37", "#C0C0C0", "#E8C84A", "#ffffff", "#8c7323"]

        const proxy = {
          progress: 1,
          val: 0,
        }

        let progress: any
        let interpolator: any

        class Particle {
          i: number
          cos: number
          sin: number
          r: number
          offset: number
          color: string

          constructor(i: number) {
            this.i = i
            this.cos = p.cos(i * p.TWO_PI)
            this.sin = p.sin(i * p.TWO_PI)
            this.r = p.floor(p.random(2, 6))
            this.offset = p.pow(p.random(1, 2), 2.5) * p.random(-0.015, 0.015)
            this.color = p.random(theme)
          }

          draw() {
            interpolator.progress((proxy.progress + this.i) % 1)
            const baseSize = Math.min(p.width, p.height)
            const r = baseSize * (0.35 + proxy.val * this.offset)
            const x = this.cos * r + p.width / 2
            const y = this.sin * r + p.height / 2
            p.fill(this.color)
            p.circle(x, y, this.r)
          }
        }

        p.setup = () => {
          const w = containerRef.current?.clientWidth || p.windowWidth
          const h = containerRef.current?.clientHeight || p.windowHeight
          const canvas = p.createCanvas(w, h)
          canvas.parent(containerRef.current)
          p.noStroke()

          if (navigator.userAgent.indexOf("Firefox") < 0) {
            p.blendMode(p.SCREEN)
          }

          // Initialize GSAP animations
          const gsap = window.gsap
          progress = gsap.to(proxy, {
            progress: 0,
            ease: "none",
            duration: total,
            repeat: -1,
          })

          interpolator = gsap
            .timeline({
              paused: true,
              reverse: true,
            })
            .to(proxy, {
              val: 1,
              duration: durationShrink,
              ease: "elastic.in(1.5, 0.15)",
            })
            .to(proxy, {
              val: 0,
              duration: durationGrow,
              ease: "back.in(3)",
            })

          for (let i = 0; i < amount; i++) {
            particles.push(new Particle(i / amount))
          }
        }

        p.windowResized = () => {
          const w = containerRef.current?.clientWidth || p.windowWidth
          const h = containerRef.current?.clientHeight || p.windowHeight
          p.resizeCanvas(w, h)
        }

        p.touchMoved = () => {
          if (p.touches.length === 0) return
          onMove(p.touches[0].x, p.touches[0].y)
        }

        p.mouseMoved = () => {
          onMove(p.mouseX, p.mouseY)
        }

        const onMove = (x: number, y: number) => {
          let mouseAngle = p.atan2(y - p.height / 2, x - p.width / 2)
          mouseAngle = mouseAngle < 0 ? mouseAngle + p.TWO_PI : mouseAngle
          mouseAngle = p.abs(mouseAngle / p.TWO_PI) * total
          progress.time(mouseAngle)
        }

        p.draw = () => {
          p.clear()
          particles.forEach((particle) => {
            particle.draw()
          })
        }
      }

      sketchRef.current = new window.p5(sketch)
    }

    loadScripts()

    return () => {
      if (sketchRef.current) {
        sketchRef.current.remove()
      }
    }
  }, [])

  return (
    <div
      ref={containerRef} 
      className="absolute inset-0 z-0 overflow-hidden w-full h-full"
    >
      <style jsx>{`
        canvas {
          display: block;
          width: 100% !important;
          height: 100% !important;
          filter: drop-shadow(0px 0px 4px rgba(212, 175, 55, 0.7));
        }
      `}</style>
    </div>
  )
}
