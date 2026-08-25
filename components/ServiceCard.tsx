"use client"

import AnimateOnScroll from "./AnimateOnScroll"
import type { LucideIcon } from "lucide-react"

type ServiceItem = {
    label: string
    icon: LucideIcon
}

type ServiceCardProps = {
    step: string
    title: string
    description: string
    items: ServiceItem[]
    icon: LucideIcon
    color: string
    delay?: number
}

export default function ServiceCard({ step, title, description, items, icon: Icon, color, delay = 100,}: ServiceCardProps) {
    return (
        <AnimateOnScroll
            type="up"
            delay={delay}
            className="relative"
        >
            {/* Décoration colorée */}
            <div
                className={`absolute -top-2 -left-2 w-full h-full rounded-2xl ${color}`}
            />

            {/* Carte */}
            <div className="relative bg-white rounded-2xl p-6 shadow-card flex flex-col gap-4 min-h-[260px]">

                {/* Titre + numéro */}
                <div className="flex items-start justify-between">
                    <h3 className="text-lg font-bold pr-4">
                        {title}
                    </h3>

                    <div
                        className={`flex flex-col items-center justify-center ${color} text-white text-xs font-bold rounded-md px-2 py-1 flex-shrink-0`}
                    >
                        <span className="text-sm leading-none mt-0.5">
                            {step}
                        </span>
                    </div>
                </div>

                {/* Description */}
                <p className="text-sm text-gray">
                    {description}
                </p>

                {/* Liste */}
                <div className="space-y-1">
                    {items.map((item, index) => {
                        const ItemIcon = item.icon

                        return (
                            <div
                                key={index}
                                className="flex items-center justify-between gap-3 py-2 border-b border-gray-100 last:border-0"
                            >
                                <span className="text-sm text-gray">
                                    {item.label}
                                </span>

                                <ItemIcon
                                    size={16}
                                    className="text-gray/60 flex-shrink-0"
                                />
                            </div>
                        )
                    })}
                </div>

                {/* Icône principale */}
                <div
                    className={`mt-auto self-end w-12 h-12 flex items-center justify-center rounded-xl ${color}`}
                >
                    <Icon size={22} className="text-white" />
                </div>
            </div>
        </AnimateOnScroll>
    )
}