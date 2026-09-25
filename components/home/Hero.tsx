'use client'

import Link from "next/link"
import { Circle, Globe, Code2, Smartphone } from "lucide-react"
import { useState } from "react"
import AnimateOnScroll from "../AnimateOnScroll"

import fr from "../../locales/fr/home.json"
import en from "../../locales/en/home.json"
import { useLanguage } from "../../context/LanguageContext"


export default function Hero (){

    // Etat de langue
    const { lang, setLang } = useLanguage()
    const t = lang === "fr" ? fr : en
    
    return (

        <section className=" container-app section-y flex flex-col md:flex-row items-center justify-between gap-12">

            {/* Colonne gauche */}
            <div className="flex flex-col gap-6 max-w-xl">

                {/* Bage */}
                <AnimateOnScroll type="left">
                    <span className="flex items-center gap-2 w-fit px-3 py-1.5 rounded-full text-xs font-medium bg-blue-light text-blue">
                        <Circle size={8} className="fill-blue text-blue animate-pulse" />
                        {t.home.hero.badge}
                    </span>
                </AnimateOnScroll>

                {/* Titre */}
                <AnimateOnScroll type="up" delay={100}>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight" >{t.home.hero.title}</h1>
                </AnimateOnScroll>

                {/* Sous titre */}
                <AnimateOnScroll type="up" delay={200}>
                    <p className="text-sm sm:text-base text-gray" >{t.home.hero.description}</p>
                </AnimateOnScroll>

                {/* Lien sous forme bouton vers page contact */}
                <AnimateOnScroll type="up" delay={200}>
                    <Link href="/contact" className="btn btn-primary w-fit">
                        {t.home.hero.button}
                    </Link>
                </AnimateOnScroll>

            </div>

            {/* Colonne image profile ronde  avec autour icon site web , logiciel et application mobile*/}
            <AnimateOnScroll type="zoom" delay={400} className="relative w-64 h-64 sm:w-80 sm:h-80 flex-shrink-0">

                {/* Cercle de fond décoratif */}
                <div className="absolute inset-0 rounded-full bg-blue-light"></div>

                {/* Photo de profil ronde */}
                <img
                    src="/profile.png"
                    alt="LandrosDev"
                    className="absolute inset-4 rounded-full object-cover border-4 border-(--background) shadow-card"
                />

                {/* Icône Site web - haut gauche */}
                <div className="absolute -top-2 -left-2 bg-(--background) border border-(--border-color) rounded-full p-3 shadow-card">
                    <Globe size={22} className="text-blue" />
                </div>

                {/* Icône Logiciel - haut droite */}
                <div className="absolute -top-2 -right-2 bg-(--background) border border-(--border-color) rounded-full p-3 shadow-card">
                    <Code2 size={22} className="text-blue" />
                </div>

                {/* Icône Application mobile - bas centre */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-(--background) border border-(--border-color) rounded-full p-3 shadow-card">
                    <Smartphone size={22} className="text-blue" />
                </div>

           </AnimateOnScroll>
        </section>
    )
}