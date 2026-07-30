"use client"

import Particles from "@tsparticles/react"
import { useEffect, useState } from "react"
import { loadSlim } from "@tsparticles/slim"

export default function NeuralBackground() {

  const [init, setInit] = useState(false)

  useEffect(() => {
    const initParticles = async () => {
      const engine = (await import("@tsparticles/engine")).tsParticles
      await loadSlim(engine)
      setInit(true)
    }

    initParticles()
  }, [])

  if (!init) return null

  return (
    <Particles
      id="tsparticles"
      options={{
        fullScreen: {
          enable: true,
          zIndex: -1
        },

        background: {
          color: {
            value: "transparent"
          }
        },

        particles: {
          number: {
            value: 65
          },

          color: {
            value: ["#38bdf8", "#06b6d4", "#3b82f6", "#818cf8"]
          },

          links: {
            enable: true,
            distance: 150,
            color: "#38bdf8",
            opacity: 0.25,
            width: 1
          },

          move: {
            enable: true,
            speed: 0.8
          },

          size: {
            value: { min: 1, max: 3 }
          }
        }
      }}
    />
  )
}