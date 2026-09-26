'use client'
import Link from "next/link"
import { Code2, MessageCircle, Send } from "lucide-react"
import { useLanguage } from "../context/LanguageContext"

import fr from "../locales/fr/common.json"
import en from "../locales/en/common.json"

export default function Footer (){

    const { lang } = useLanguage()
    const t = lang === "fr" ? fr : en

    const currentYear = new Date().getFullYear()
    const startYear = 2025

    return (
        <footer className="w-full bg-blue text-white">

            {/* Container principale */}
            <div className="container-app section-y">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

                    {/* Logo et description + réseaux sociaux */}
                    <div className="flex flex-col gap-4">
                        <Link href="/" className="flex items-center gap-2 font-bold text-2xl tracking-tight text-white">
                            <Code2 className="text-white" size={26} />
                            <span>Landros<span className="text-white/70">Dev</span></span>
                        </Link>

                        <p className="text-sm text-white/70">Développeur Web, Application et Logiciel</p>

                        {/* Réseaux sociaux */}
                        <div className="flex items-center gap-3 mt-2">
                            <Link href="https://www.facebook.com/LandrosDev/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                                </svg>
                            </Link>
                            <Link href="https://wa.me/261332061033" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                                <MessageCircle size={16} />
                            </Link>
                            <Link href="https://t.me/+261349626333" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                                <Send size={16} />
                            </Link>
                        </div>
                    </div>

                    {/* Liens utiles */}
                    <div className="flex flex-col gap-2">
                        <h4 className="font-bold text-sm mb-2">Liens utiles</h4>
                        <Link className="text-sm text-white/70 hover:text-white transition-colors" href="/apropos">{t.header.nav.about}</Link>
                        <Link className="text-sm text-white/70 hover:text-white transition-colors" href="/projet">{t.header.nav.portfolio}</Link>
                        <Link className="text-sm text-white/70 hover:text-white transition-colors" href="/service/web">{t.header.nav.services.items.webDev}</Link>
                        <Link className="text-sm text-white/70 hover:text-white transition-colors" href="/service/logiciel">{t.header.nav.services.items.softwareDev}</Link>
                        <Link className="text-sm text-white/70 hover:text-white transition-colors" href="/service/mobile">{t.header.nav.services.items.mobileApps}</Link>
                    </div>

                    {/* Contact - vrai bouton */}
                    <div className="flex flex-col gap-4">
                        <h4 className="font-bold text-sm">Discutons de votre projet</h4>
                        <p className="text-sm text-white/70">Disponible pour toute nouvelle collaboration.</p>
                        <Link href="/contact" className="btn bg-white text-blue hover:bg-white/90 w-fit">
                            {t.header.nav.contact}
                        </Link>
                    </div>

                </div>
                {/* Copyright */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-12 pt-6 border-t border-white/20 text-xs text-white/60">
                    <p>© {startYear}{currentYear > startYear ? `–${currentYear}` : ""} LandrosDev. Tous droits réservés.</p>
                    <Link href="/cookies" className="hover:text-white transition-colors">
                        Politique de cookies
                    </Link>
                </div>

            </div>
        </footer>
    )
}