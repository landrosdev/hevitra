'use client'

import AnimateOnScroll from "../AnimateOnScroll"
import { Wrench, MousePointerClick, Headphones, TrendingUp, MessageCircle, Search, Code2, Rocket, LifeBuoy, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function WhyMe (){

    return (
        <section className="w-full bg-white">

            {/* Container principale */}
            <div className="container-app section-y">

                {/* Titre de section à gauche de conteneur */}
                <AnimateOnScroll type="left">
                    <h4 className="uppercase text-xs font-medium text-blue tracking-wide">Pourquoi ?</h4>
                </AnimateOnScroll>

                {/* Titre */}
                <AnimateOnScroll type="up" delay={100}>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mt-3 mb-12">Pourquoi travailler avec moi ?</h2>
                </AnimateOnScroll>

                {/* Mon image au milieu avec bulle blue light derrière et badges de bloc avec icônes, deux à côté et deux à côté */}
                <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-4">

                    {/* Colonne gauche - 2 badges */}
                    <div className="flex flex-col gap-6 md:items-end">
                        <AnimateOnScroll type="right" delay={100} className="flex items-center gap-3 max-w-xs md:text-right md:flex-row-reverse">
                            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-light flex-shrink-0">
                                <Wrench size={18} className="text-blue" />
                            </div>
                            <p className="text-sm text-gray">Solutions sur mesure</p>
                        </AnimateOnScroll>

                        <AnimateOnScroll type="right" delay={200} className="flex items-center gap-3 max-w-xs md:text-right md:flex-row-reverse">
                            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-light flex-shrink-0">
                                <MousePointerClick size={18} className="text-blue" />
                            </div>
                            <p className="text-sm text-gray">Interface simple à utiliser</p>
                        </AnimateOnScroll>
                    </div>

                    {/* Image au milieu avec bulle décorative */}
                    <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex-shrink-0">
                        <div className="absolute inset-0 rounded-full bg-blue-light"></div>
                        <Image
                            src="/profile.png"
                            alt="LandrosDev"
                            width={256}
                            height={256}
                            className="absolute inset-4 rounded-full object-cover border-4 border-(--background) shadow-card"
                        />
                    </div>

                    {/* Colonne droite - 2 badges */}
                    <div className="flex flex-col gap-6">
                        <AnimateOnScroll type="left" delay={100} className="flex items-center gap-3 max-w-xs">
                            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-light flex-shrink-0">
                                <Headphones size={18} className="text-blue" />
                            </div>
                            <p className="text-sm text-gray">Accompagnement personnalisé : appels, points réguliers, messagerie</p>
                        </AnimateOnScroll>

                        <AnimateOnScroll type="left" delay={200} className="flex items-center gap-3 max-w-xs">
                            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-light flex-shrink-0">
                                <TrendingUp size={18} className="text-blue" />
                            </div>
                            <p className="text-sm text-gray">Évolutives selon vos besoins</p>
                        </AnimateOnScroll>
                    </div>

                </div>

                {/* Panel processus de travail - déborde en bas avec fond bleu */}
                <AnimateOnScroll type="up" delay={100} className="mt-10 -mb-16 md:-mb-20 bg-blue rounded-2xl p-5 md:p-6 relative z-10">

                    <h3 className="text-white text-lg font-bold text-center mb-6">Processus de travail</h3>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">

                        {/* Étape 1 */}
                        <div className="flex flex-col items-center text-center gap-1.5">
                            <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white/15">
                                <MessageCircle size={16} className="text-white" />
                            </div>
                            
                            <p className="text-white text-xs font-medium"> <span className="text-white/60 text-xs font-bold">01</span> Échange</p>
                        </div>

                        {/* Étape 2 */}
                        <div className="flex flex-col items-center text-center gap-1.5">
                            <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white/15">
                                <Search size={16} className="text-white" />
                            </div>
                            
                            <p className="text-white text-xs font-medium"> <span className="text-white/60 text-xs font-bold">02</span> Analyse</p>
                        </div>

                        {/* Étape 3 */}
                        <div className="flex flex-col items-center text-center gap-1.5">
                            <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white/15">
                                <Code2 size={16} className="text-white" />
                            </div>
                            
                            <p className="text-white text-xs font-medium"><span className="text-white/60 text-xs font-bold">03</span> Développement</p>
                        </div>

                        {/* Étape 4 */}
                        <div className="flex flex-col items-center text-center gap-1.5">
                            <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white/15">
                                <Rocket size={16} className="text-white" />
                            </div>
                            
                            <p className="text-white text-xs font-medium"> <span className="text-white/60 text-xs font-bold">04</span> Livraison</p>
                        </div>

                        {/* Étape 5 */}
                        <div className="flex flex-col items-center text-center gap-1.5">
                            <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white/15">
                                <LifeBuoy size={16} className="text-white" />
                            </div>
                            <p className="text-white text-xs font-medium">  <span className="text-white/60 text-xs font-bold">05</span> Support</p>
                        </div>

                    </div>

                    {/* Bouton CTA */}
                    <div className="flex justify-center mt-6">
                        <Link href="/contact" className="flex items-center gap-2 bg-white text-blue px-5 py-2.5 rounded-md font-medium text-sm hover:bg-white/90 transition-colors">
                            Vous avez un projet ? Parlons-en
                            <ArrowRight size={16} />
                        </Link>
                    </div>

                </AnimateOnScroll>
            </div>
        </section>
    )
}