'use client'
import Link from "next/link"
import { useState } from "react"
import { FR, GB } from "country-flag-icons/react/3x2"
import { ChevronDown, Code2, Menu, X } from "lucide-react"

import fr from "../locales/fr/common.json"
import en from "../locales/en/common.json"

import { useLanguage } from "../context/LanguageContext"


export default function Header(){

    // Etat pour gerer la basculation de langue 
    const { lang, setLang } = useLanguage()
    const [open, setOpen] = useState(false)

    const languages = {
        fr: { label: "FR", flag: FR },
        en: { label: "EN", flag: GB },
    }

    const CurrentFlag = languages[lang].flag

    const t = lang === "fr" ? fr : en

    // State pour ouvrir sous menu 
    const [servicesOpen, setServicesOpen] = useState(false)

    // State pour ouvrir le lateral sur mobile
    const [mobileOpen, setMobileOpen] = useState(false)
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false)

    return (
        <header className="container-app flex items-center justify-between py-4 relative z-50">

            {/* Bouton hamburger - visible seulement mobile */}
            <button onClick={() => setMobileOpen(true)} className="md:hidden">
                <Menu size={24} />
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 font-bold text-2xl tracking-tight">
                <Code2 className="text-blue" size={26} />
                <span>Landros<span className="text-blue">Dev</span></span>
            </Link>

            {/* Navigation */}
            <div className="hidden md:flex">
                <ul className="flex items-center gap-8 text-sm font-medium">
                    <Link  className="hover:text-blue transition-colors" href="/">{t.header.nav.home}</Link>
                    <li 
                        className="relative"
                        onMouseEnter={() => setServicesOpen(true)}
                        onMouseLeave={() => setServicesOpen(false)}
                    >
                        <div className="flex items-center gap-1 cursor-pointer hover:text-blue transition-colors whitespace-nowrap">
                            {t.header.nav.services.label}
                            <ChevronDown size={14} className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                        </div>

                        <ul 
                            className={`absolute top-full left-0 w-56 bg-background border border-(--border-color) rounded-lg shadow-card overflow-hidden transition-all duration-300 origin-top-left ${
                                servicesOpen 
                                    ? "opacity-100 translate-x-0 pointer-events-auto" 
                                    : "opacity-0 translate-x-4 pointer-events-none"
                            }`}
                        >
                            <li>
                                <Link href="/service/web" className="block px-4 py-3 hover:bg-blue hover:text-white transition-colors whitespace-nowrap">
                                   {t.header.nav.services.items.webDev}
                                </Link>
                            </li>
                            <li>
                                <Link href="/service/logiciel" className="block px-4 py-3 hover:bg-blue hover:text-white transition-colors whitespace-nowrap">
                                    {t.header.nav.services.items.softwareDev}
                                </Link>
                            </li>
                            <li>
                                <Link href="/service/mobile" className="block px-4 py-3 hover:bg-blue hover:text-white transition-colors whitespace-nowrap">
                                    {t.header.nav.services.items.mobileApps}
                                </Link>
                            </li>
                        </ul>
                    </li>
                    <Link  className="hover:text-blue transition-colors" href="/apropos">{t.header.nav.about}</Link>
                    <Link  className="hover:text-blue transition-colors" href="/projet">{t.header.nav.portfolio}</Link>
                    <Link  className="hover:text-blue transition-colors" href="/contact">{t.header.nav.contact}</Link>
                </ul>
            </div>

            {/* Change des langues 
            <div className="relative">
                <button onClick={() => setOpen(!open)} className="flex items-center gap-2">
                    <CurrentFlag className="w-5 h-4" />
                    <span>{languages[lang].label}</span>
                    <ChevronDown size={14} />
                </button>

                {open && (
                   <ul className="absolute top-full right-0 mt-2">
                    {Object.entries(languages).map(([key, value]) => {
                        const FlagIcon = value.flag
                        return (
                            <li key={key} onClick={() => { setLang(key as "fr" | "en"); setOpen(false) }} className="flex items-center gap-2 cursor-pointer">
                            <FlagIcon className="w-5 h-4" />
                            <span>{value.label}</span>
                            </li>
                        )
                    })}
                    </ul>
                )}
            </div> */}

            {/* MENU SUR MOBILE */}
            {/* Overlay sombre derrière le panel */}
            <div 
                className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 md:hidden ${
                    mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                }`}
                onClick={() => setMobileOpen(false)}
            ></div>

            {/* Panel latéral */}
            <div 
                className={`fixed top-0 right-0 h-full w-72 bg-(--background) z-50 flex flex-col transition-transform duration-300 md:hidden ${
                    mobileOpen ? "translate-x-0" : "translate-x-full"
                }`}
            >
                {/* Logo + bouton fermer */}
                <div className="flex items-center justify-between px-6 py-4">
                    <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight" onClick={() => setMobileOpen(false)}>
                        <Code2 className="text-blue" size={22} />
                        <span>Landros<span className="text-blue">Dev</span></span>
                    </Link>
                    <button onClick={() => setMobileOpen(false)}>
                        <X size={24} />
                    </button>
                </div>

                <div className="border-t border-(--border-color)"></div>

                {/* Menu */}
                <ul className="flex flex-col gap-2 px-6 py-4 text-sm font-medium">
                    <li>
                        <Link href="/" className="block py-3 hover:text-blue transition-colors" onClick={() => setMobileOpen(false)}>
                            {t.header.nav.home}
                        </Link>
                    </li>

                    <li>
                        <div 
                            onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                            className="flex items-center justify-between py-3 cursor-pointer hover:text-blue transition-colors"
                        >
                            {t.header.nav.services.label}
                            <ChevronDown size={16} className={`transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
                        </div>

                        <ul className={`flex flex-col overflow-hidden transition-all duration-300 ${mobileServicesOpen ? "max-h-40" : "max-h-0"}`}>
                            <li>
                                <Link href="/service/web" className="block py-2 pl-4 text-(--color-gray) hover:text-blue transition-colors" onClick={() => setMobileOpen(false)}>
                                    {t.header.nav.services.items.webDev}
                                </Link>
                            </li>
                            <li>
                                <Link href="/service/logiciel" className="block py-2 pl-4 text-(--color-gray) hover:text-blue transition-colors" onClick={() => setMobileOpen(false)}>
                                   {t.header.nav.services.items.softwareDev}
                                </Link>
                            </li>
                            <li>
                                <Link href="/service/mobile" className="block py-2 pl-4 text-(--color-gray) hover:text-blue transition-colors" onClick={() => setMobileOpen(false)}>
                                    {t.header.nav.services.items.mobileApps}
                                </Link>
                            </li>
                        </ul>
                    </li>

                    <li><Link href="/apropos" className="block py-3 hover:text-blue transition-colors" onClick={() => setMobileOpen(false)}>{t.header.nav.about}</Link></li>
                    <li><Link href="/projet" className="block py-3 hover:text-blue transition-colors" onClick={() => setMobileOpen(false)}>{t.header.nav.portfolio}</Link></li>
                    <li><Link href="/contact" className="block py-3 hover:text-blue transition-colors" onClick={() => setMobileOpen(false)}>{t.header.nav.contact}</Link></li>
                </ul>

                {/* Photo de profil en bas */}
                <div className="mt-auto px-6 py-6 flex justify-center">
                    <img src="/profile.png" alt="LandrosDev" className="w-14 h-14 rounded-full object-cover border-2 border-(--color-blue)" />
                </div>
            </div>
        </header>
    )

}