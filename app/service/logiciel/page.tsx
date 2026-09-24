'use client'
import AnimateOnScroll from "../../../components/AnimateOnScroll"

import ServiceCard from "../../../components/ServiceCard"

import {
    Monitor,
    Settings2,
    Globe,
    Database,
    Users,
    Wifi,
    Hotel,
    Utensils,
    Store,
    GraduationCap,
    Stethoscope,
    Boxes,
    Network,
} from "lucide-react"

import HeroSection from "../../../components/HeroSection"

const services = [
    {
        step: "01",
        title: "Logiciel desktop",
        description:
            "Pour travailler directement depuis un ordinateur, même sans connexion internet.",
        items: [
            { label: "Fonctionnement hors ligne", icon: Monitor },
            { label: "Données stockées localement", icon: Database },
            { label: "Outil adapté à votre activité", icon: Settings2 },
        ],
        icon: Monitor,
        color: "bg-orange-500",
    },

    {
        step: "02",
        title: "Logiciel Web",
        description:
            "Pour accéder à votre outil depuis différents appareils et partager les informations selon vos besoins.",
        items: [
            { label: "Accessible en ligne", icon: Globe },
            { label: "Accès depuis plusieurs appareils", icon: Wifi },
            { label: "Partage des informations", icon: Users },
        ],
        icon: Globe,
        color: "bg-blue",
    },

    {
        step: "03",
        title: "Logiciel sur mesure",
        description:
            "Pour répondre précisément aux besoins et aux processus spécifiques de votre entreprise.",
        items: [
            { label: "Fonctionnalités personnalisées", icon: Settings2 },
            { label: "Processus adaptés", icon: Settings2 },
            { label: "Solution selon vos besoins", icon: Database },
        ],
        icon: Settings2,
        color: "bg-purple-500",
    },
]

const solutions = [
    {
        title: "Gestion hôtelière",
        icon: Hotel,
    },
    {
        title: "Gestion de restaurant",
        icon: Utensils,
    },
    {
        title: "Gestion de commerce",
        icon: Store,
    },
    {
        title: "Gestion d'école",
        icon: GraduationCap,
    },
    {
        title: "Gestion de clinique",
        icon: Stethoscope,
    },
    {
        title: "Gestion de stock",
        icon: Boxes,
    },
    {
        title: "ERP",
        icon: Network,
    },
]
export default function Logiciel (){

    return (
        <div>

            <HeroSection
                title="Logiciels"
                backgroundImage="/logiciel.jpg"
            />

            {/* Container de contenu section 1 + image à droite */}
            <section className="container-app section-y">
                <h4 className="uppercase text-xs font-medium text-blue tracking-wide">Logiciels</h4>
                <div className="max-w-2xl mt-5">
                    <AnimateOnScroll type="up">
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                            Un logiciel adapté à votre façon de travailler
                        </h1>
                    </AnimateOnScroll>
                    <AnimateOnScroll type="up" delay={100}>
                        <p className="text-sm sm:text-base text-gray mt-4">
                            Je conçois des solutions de gestion qui permettent aux entreprises de centraliser leur informations , simplifier leurs tâches et mieux suivre leur activité , en ligne ou hors ligne.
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