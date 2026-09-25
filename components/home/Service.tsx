'use client'
import { Check, ArrowRight } from "lucide-react"
import Link from "next/link"
import AnimateOnScroll from "../AnimateOnScroll"

export default function Service () {

    return(
        <section className="w-full bg-blue-light">


            {/* Container de contenu */}
            <div className="container-app section-y ">

                {/* Titre de section à gauche de conteneur */}
                <AnimateOnScroll type="left">
                    <h4 className="uppercase text-xs font-medium text-blue tracking-wide">Services</h4>
                </AnimateOnScroll>

                {/* Titre */}
                <AnimateOnScroll type="up" delay={100}>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mt-3 mb-12">Des solutions numeriques pour votre activité</h2>
                </AnimateOnScroll>

                {/* Carte avec numero et avec couleur differents */}
                <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-visible">

                    <AnimateOnScroll type="up" delay={0} className="card relative flex flex-col gap-3 h-full flex-shrink-0 w-72 snap-center md:w-auto">
                        <span className="w-8 h-8 flex items-center justify-center rounded-full bg-blue text-white text-sm font-bold">1</span>
                        <h3 className="text-lg font-bold">Site web</h3>
                        <ul className="flex flex-col gap-1 text-sm text-gray">
                            <li className="flex items-center justify-between gap-2 text-sm text-gray">
                                <span>Présenter votre activité</span>
                                <Check size={16} className="text-blue flex-shrink-0" />
                            </li>
                            <li className="flex items-center justify-between gap-2 text-sm text-gray">
                                <span>Développer votre visibilité</span>
                                <Check size={16} className="text-blue flex-shrink-0" />
                            </li>
                            <li className="flex items-center justify-between gap-2 text-sm text-gray">
                                <span>Vendre en ligne</span>
                                <Check size={16} className="text-blue flex-shrink-0" />
                            </li>
                        </ul>
                        <Link href="/service/web" className="flex items-center gap-1 text-sm font-medium text-blue hover:gap-2 transition-all mt-auto">
                            En savoir plus
                            <ArrowRight size={16} />
                        </Link>
                    </AnimateOnScroll>

                    <AnimateOnScroll type="up" delay={150} className="card relative flex flex-col gap-3 h-full flex-shrink-0 w-72 snap-center md:w-auto">
                        <span className="w-8 h-8 flex items-center justify-center rounded-full bg-blue text-white text-sm font-bold">2</span>
                        <h3 className="text-lg font-bold">Logiciels metier </h3>
                        <ul className="flex flex-col gap-1 text-sm text-gray">
                            <li className="flex items-center justify-between gap-2 text-sm text-gray">
                                <span>Simplifier vos processus</span>
                                <Check size={16} className="text-blue flex-shrink-0" />
                            </li>
                            <li className="flex items-center justify-between gap-2 text-sm text-gray">
                                <span>Centraliser votre gestion</span>
                                <Check size={16} className="text-blue flex-shrink-0" />
                            </li>
                            <li className="flex items-center justify-between gap-2 text-sm text-gray">
                                <span>Automatiser vos tâches</span>
                                <Check size={16} className="text-blue flex-shrink-0" />
                            </li>
                        </ul>
                        <Link href="/service/logiciel" className="flex items-center gap-1 text-sm font-medium text-blue hover:gap-2 transition-all mt-auto">
                            En savoir plus
                            <ArrowRight size={16} />
                        </Link>
                    </AnimateOnScroll>

                    <AnimateOnScroll type="up" delay={300} className="card relative flex flex-col gap-3 h-full flex-shrink-0 w-72 snap-center md:w-auto">
                        <span className="w-8 h-8 flex items-center justify-center rounded-full bg-blue text-white text-sm font-bold">3</span>
                        <h3 className="text-lg font-bold">Applications mobiles </h3>
                        <ul className="flex flex-col gap-1 text-sm text-gray">
                            <li className="flex items-center justify-between gap-2 text-sm text-gray">
                                <span>Adaptées à vos besoins</span>
                                <Check size={16} className="text-blue flex-shrink-0" />
                            </li>
                            <li className="flex items-center justify-between gap-2 text-sm text-gray">
                                <span>Expérience fluide et rapide</span>
                                <Check size={16} className="text-blue flex-shrink-0" />
                            </li>
                            <li className="flex items-center justify-between gap-2 text-sm text-gray">
                                <span>iOS et Android</span>
                                <Check size={16} className="text-blue flex-shrink-0" />
                            </li>
                        </ul>
                        <Link href="/service/mobile" className="flex items-center gap-1 text-sm font-medium text-blue hover:gap-2 transition-all mt-auto">
                            En savoir plus
                            <ArrowRight size={16} />
                        </Link>
                    </AnimateOnScroll>

                    <AnimateOnScroll type="up" delay={450} className="card relative flex flex-col gap-3 h-full flex-shrink-0 w-72 snap-center md:w-auto">
                        <span className="px-3 py-1 rounded-full bg-blue text-white text-xs font-bold w-fit">Bonus</span>
                        <h3 className="text-lg font-bold">Maintenance</h3>
                        <ul className="flex flex-col gap-1 text-sm text-gray">
                            <li className="flex items-center justify-between gap-2 text-sm text-gray">
                                <span>Améliorer l'existant</span>
                                <Check size={16} className="text-blue flex-shrink-0" />
                            </li>
                            <li className="flex items-center justify-between gap-2 text-sm text-gray">
                                <span>Faire évoluer vos solutions</span>
                                <Check size={16} className="text-blue flex-shrink-0" />
                            </li>
                            <li className="flex items-center justify-between gap-2 text-sm text-gray">
                                <span>Suivi technique continu</span>
                                <Check size={16} className="text-blue flex-shrink-0" />
                            </li>
                        </ul>
                        <span className="text-xs text-gray mt-auto">Inclus dans chaque projet</span>
                    </AnimateOnScroll>

                </div>

            </div>

        </section>
    )
}