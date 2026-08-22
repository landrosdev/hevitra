'use client'

import AnimateOnScroll from "../AnimateOnScroll"
import Link from "next/link"
import { Quote, Star, ArrowRight } from "lucide-react"
export default function Testimonials (){

   const testimonials = [
    {
        name: "Client anonyme",
        role: "", 
        text: "Collaboration sérieuse et projet rendu en temps et en heure.",
    },
    // le deuxième témoignage suivra une fois reçu
]

    return (
        <section className="w-full bg-white">
            <div className="container-app section-y">

                {/* Titre de section */}
                <AnimateOnScroll type="left">
                    <h4 className="uppercase text-xs font-medium text-blue tracking-wide">Témoignages</h4>
                </AnimateOnScroll>

                {/* Titre */}
                <AnimateOnScroll type="up" delay={100}>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mt-3 mb-12">Ce que mes clients en disent</h2>
                </AnimateOnScroll>

                {/* Grille de témoignages */}
                <div className={`grid grid-cols-1 ${testimonials.length > 1 ? 'md:grid-cols-2' : 'max-w-md mx-auto'} gap-6`}>
                    {testimonials.map((t, index) => (
                        <AnimateOnScroll key={index} type="up" delay={100 * (index + 1)} className="card flex flex-col gap-4 relative">

                            {/* Icône de citation */}
                            <Quote size={32} className="text-blue-light fill-blue-light" />

                            {/* Étoiles */}
                            <div className="flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={14} className="text-blue fill-blue" />
                                ))}
                            </div>

                            {/* Texte du témoignage */}
                            <p className="text-sm text-gray leading-relaxed">{t.text}</p>

                            
                            {/* Auteur */}
                            <div className="flex items-center gap-3 mt-2 pt-4 border-t border-(--border-color)">
                                <div className="w-10 h-10 rounded-full bg-blue-light flex items-center justify-center text-blue font-bold text-sm">
                                    {t.name === "Client anonyme" ? "?" : t.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-sm font-bold">{t.name}</p>
                                    <p className="text-xs text-gray">{t.role}</p>
                                </div>
                            </div>

                        </AnimateOnScroll>
                    ))}
                </div>

                {/* Bouton vers tous les témoignages 
                <div className="flex justify-center mt-10">
                    <Link href="/temoignages" className="flex items-center gap-1 text-sm font-medium text-blue hover:gap-2 transition-all">
                        Voir tous les témoignages
                        <ArrowRight size={16} />
                    </Link>
                </div>
                */}

            </div>
        </section>
    )
}