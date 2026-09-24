'use client'
import AnimateOnScroll from "../../../components/AnimateOnScroll"

import ServiceCard from "../../../components/ServiceCard"

import {
    Smartphone,
    Apple,
    Layers3,
    ShoppingCart,
    CalendarCheck,
    GraduationCap,
    Settings2,
    Truck,
    HeartPulse,
    WalletCards,
} from "lucide-react"

import HeroSection from "../../../components/HeroSection"

const services = [
    {
        step: "01",
        title: "Application Android",
        description:
            "Pour proposer votre application aux utilisateurs Android et rendre vos services facilement accessibles.",
        items: [
            { label: "Application mobile", icon: Smartphone },
            { label: "Services accessibles facilement", icon: ShoppingCart },
            { label: "Expérience adaptée à Android", icon: Smartphone },
        ],
        icon: Smartphone,
        color: "bg-orange-500",
    },

    {
        step: "02",
        title: "Application iOS",
        description:
            "Pour offrir une expérience adaptée aux utilisateurs d'iPhone et d'iPad.",
        items: [
            { label: "Application iPhone", icon: Apple },
            { label: "Application iPad", icon: Apple },
            { label: "Expérience adaptée à iOS", icon: Smartphone },
        ],
        icon: Apple,
        color: "bg-blue",
    },

    {
        step: "03",
        title: "Application multiplateforme",
        description:
            "Une même application pour Android et iOS avec une expérience cohérente sur les différents appareils.",
        items: [
            { label: "Android et iOS", icon: Layers3 },
            { label: "Une seule application", icon: Smartphone },
            { label: "Expérience cohérente", icon: Layers3 },
        ],
        icon: Layers3,
        color: "bg-purple-500",
    },
]

const solutions = [
    {
        title: "E-commerce",
        icon: ShoppingCart,
    },
    {
        title: "Réservation",
        icon: CalendarCheck,
    },
    {
        title: "E-learning",
        icon: GraduationCap,
    },
    {
        title: "Gestion",
        icon: Settings2,
    },
    {
        title: "Livraison",
        icon: Truck,
    },
    {
        title: "Santé",
        icon: HeartPulse,
    },
    {
        title: "Finance",
        icon: WalletCards,
    },
]
export default function Mobile (){

    return (
        <div>

            <HeroSection
                title="Applications mobiles"
                backgroundImage="/mobile.jpg"
            />

            {/* Container de contenu section 1 + image à droite */}
            <section className="container-app section-y">
                <h4 className="uppercase text-xs font-medium text-blue tracking-wide">Application mobiles</h4>
                <div className="max-w-2xl mt-5">
                    <AnimateOnScroll type="up">
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                            Votre activité partout, directement sur mobile.
                        </h1>
                    </AnimateOnScroll>
                    <AnimateOnScroll type="up" delay={100}>
                        <p className="text-sm sm:text-base text-gray mt-4">
                           Je conçois des applications mobiles adaptées à vos besoins pour faciliter l'accès à vos services, améliorer l'expérience de vos clients et simplifier certaines opérations de votre activité.
                        </p>
                    </AnimateOnScroll>
                </div>
            </section>

            {/* Section trois cartes avec fond blue light */}
            <section className="w-full bg-blue-light">
                <div className="container-app section-y">

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
                        {services.map((service, index) => (
                            <ServiceCard
                                key={service.step}
                                {...service}
                                delay={100 * (index + 1)}
                            />
                        ))}
                    </div>

                    {/* Exemples de solutions */}
                    <AnimateOnScroll type="up" delay={300}>
                        <div className="mt-16">

                            <div className="mb-6">
                                <h2 className="text-xl sm:text-2xl font-bold">
                                    Exemples de solutions
                                </h2>

                                <p className="text-sm text-gray mt-2 max-w-2xl">
                                    Des logiciels conçus pour répondre aux besoins de différents
                                    secteurs et activités.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                                {solutions.map((solution) => {
                                    const Icon = solution.icon

                                    return (
                                        <div
                                            key={solution.title}
                                            className="bg-white rounded-xl px-4 py-4 flex items-center justify-between gap-3 shadow-card"
                                        >
                                            <span className="text-sm font-medium">
                                                {solution.title}
                                            </span>

                                            <Icon
                                                size={20}
                                                className="text-blue flex-shrink-0"
                                            />
                                        </div>
                                    )
                                })}
                            </div>

                        </div>
                    </AnimateOnScroll>

                </div>

            </section>
        </div>
    )
}