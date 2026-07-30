"use client"

import Particles from "@tsparticles/react"

export default function ParticlesBg() {

    return (

        <Particles
            options={{
                background: { color: "transparent" },
                particles: {
                    number: { value: 50 },
                    color: { value: "#38bdf8" },
                    links: { enable: true, color: "#1e40af", opacity: 0.2 },
                    move: { enable: true, speed: 0.8 },
                    size: { value: 2 }
                }
            }}
        />

    )
}