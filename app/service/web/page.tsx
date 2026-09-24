'use client'
import AnimateOnScroll from "../../../components/AnimateOnScroll"
import {
    Globe,Building2, ShoppingCart,UserRound, UsersRound, Layout, RefreshCcw, Hotel, House, CalendarCheck,
    GraduationCap, Stethoscope, Settings2, Store, Package, ShoppingBag, CreditCard, ClipboardList,  Boxes,
} from "lucide-react"

import ServiceCard from "../../../components/ServiceCard"
import HeroSection from "../../../components/HeroSection"

export default function Web (){

    const services = [
    {
        step: "01",
        title: "Site vitrine",
        description:
            "Pour présenter votre activité et développer votre présence en ligne.",
        items: [
            { label: "Portfolio", icon: UserRound },
            { label: "Site personnel", icon: UserRound },
            { label: "Site d'association", icon: UsersRound },
            { label: "Landing page", icon: Layout },
            { label: "Refonte de site", icon: RefreshCcw },
        ],
        icon: Globe,
        color: "bg-orange-500",
    },

    {
        step: "02",
        title: "Site web complet",
        description:
            "Pour les entreprises ayant des fonctionnalités avancées.",
        items: [
            { label: "Site d'entreprise", icon: Building2 },
            { label: "Site hôtelier", icon: Hotel },
            { label: "Site immobilier", icon: House },
            { label: "Site de réservation", icon: CalendarCheck },
            { label: "Site scolaire", icon: GraduationCap },
            { label: "Site clinique", icon: Stethoscope },
            { label: "Site sur mesure", icon: Settings2 },
        ],
        icon: Building2,
        color: "bg-blue",
    },

    {
        step: "03",
        title: "Site e-commerce",
        description:
            "Pour vendre vos produits et services en ligne.",
        items: [
            { label: "Boutique en ligne", icon: Store },
            { label: "Catalogue produits", icon: Package },
            { label: "Panier", icon: ShoppingBag },
            { label: "Paiement en ligne", icon: CreditCard },
            { label: "Gestion des commandes", icon: ClipboardList },
            { label: "Gestion des stocks", icon: Boxes },
        ],
        icon: ShoppingCart,
        color: "bg-purple-500",
    },
    ]
    return (
        <div>

            <HeroSection
                title="Développement web"
                backgroundImage="/web.jpg"
            />

            {/* Container de contenu section 1 + image à droite */}
            <section className="container-app section-y">
                <h4 className="uppercase text-xs font-medium text-blue tracking-wide">Développement web</h4>
                <div className="max-w-2xl mt-5">
                    <AnimateOnScroll type="up">
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                            Créons un site adapté à votre activité
                        </h1>
                    </AnimateOnScroll>
                    <AnimateOnScroll type="up" delay={100}>
                        <p className="text-sm sm:text-base text-gray mt-4">
                            Que vous souhaitiez présenter votre entreprise, développer votre présence en ligne ou vendre vos produits, je conçois des sites web modernes, clairs et adaptés à vos objectifs.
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

                </div>
            </section>
        </div>
    )
}