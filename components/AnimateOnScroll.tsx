'use client'

import { useEffect, useRef, useState, ReactNode } from "react"

type AnimationType = "up" | "down" | "left" | "right" | "zoom" | "fade"

type AnimateOnScrollProps = {
    children: ReactNode
    delay?: number
    className?: string
    type?: AnimationType
}

const animations: Record<AnimationType, { hidden: string; visible: string }> = {
    up: { hidden: "opacity-0 translate-y-8", visible: "opacity-100 translate-y-0" },
    down: { hidden: "opacity-0 -translate-y-8", visible: "opacity-100 translate-y-0" },
    left: { hidden: "opacity-0 -translate-x-8", visible: "opacity-100 translate-x-0" },
    right: { hidden: "opacity-0 translate-x-8", visible: "opacity-100 translate-x-0" },
    zoom: { hidden: "opacity-0 scale-90", visible: "opacity-100 scale-100" },
    fade: { hidden: "opacity-0", visible: "opacity-100" },
}

export default function AnimateOnScroll({ children, delay = 0, className = "", type = "up" }: AnimateOnScrollProps) {
    const ref = useRef<HTMLDivElement>(null)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.15 }
        )

        if (ref.current) observer.observe(ref.current)

        return () => observer.disconnect()
    }, [])

    const anim = animations[type]

    return (
        <div
            ref={ref}
            className={`transition-all duration-700 ease-out ${isVisible ? anim.visible : anim.hidden} ${className}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    )
}