'use client'
import HeroSection from "../../components/HeroSection"
import { useState } from "react"
import AnimateOnScroll from "../../components/AnimateOnScroll"
import { MessageCircle, Send } from "lucide-react"

export default function Contact(){
    const [status, setStatus] = useState<"sending" | "success" | "error" | null>(null)

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        setStatus("sending")

        const form = event.currentTarget
        const formData = new FormData(form)

        formData.append(
            "access_key",
            "5c76d7f9-cb6e-44dd-a7b0-80ee58702e2f"
        )

        try {
            const response = await fetch(
                "https://api.web3forms.com/submit",
                {
                    method: "POST",
                    body: formData,
                }
            )

            const data = await response.json()

            if (data.success) {
                setStatus("success")
                form.reset()
            } else {
                setStatus("error")
            }
        } catch {
            setStatus("error")
        }
    }

    return(
        <div>
            <HeroSection
                title="Me contacter"
                backgroundImage="/contact.jpg"
            />

            <section className="bg-black text-white">
                <div className="container-app section-y">

                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

                        {/* Colonne gauche — 40% */}
                        <AnimateOnScroll type="left" className="lg:col-span-2">
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-bold ">
                                    Vous préférez échanger directement ?
                                </h2>

                                <p className="mt-4 text-sm sm:text-base text-blue">
                                    Contactez-moi directement sur WhatsApp ou Facebook pour discuter de votre projet.
                                </p>

                                <div className="mt-8 space-y-4">

                                    {/* WhatsApp */}
                                    <a href="https://wa.me/261332061033" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4"
                                    >
                                        <div className="w-12 h-12 shrink-0 rounded-full bg-whatsapp text-white flex items-center justify-center">
                                            <MessageCircle size={22} />
                                        </div>

                                        <div>
                                            <span className="text-sm font-medium">
                                                WhatsApp
                                            </span>
                                            <p className="text-xs text-blue">
                                                Échanger directement
                                            </p>
                                        </div>
                                    </a>

                                    {/* Facebook */}
                                    <a href="https://www.facebook.com/LandrosDev/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4">
                                        <div className="w-12 h-12 shrink-0 rounded-full bg-blue text-white flex items-center justify-center text-xl font-bold">
                                            f
                                        </div>

                                        <div>
                                            <span className="text-sm font-medium">
                                                Facebook
                                            </span>

                                            <p className="text-xs text-blue">
                                                Me contacter sur Messenger
                                            </p>
                                        </div>
                                    </a>

                                </div>
                            </div>
                        </AnimateOnScroll>


                        {/* Colonne droite — 60% */}
                        <AnimateOnScroll type="right" delay={150} className="lg:col-span-3">
                            <div>
                                <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold">
                                    Parlons de votre projet
                                </h2>

                                <p className="mt-4 text-sm sm:text-base text-blue max-w-2xl">
                                    Vous avez un besoin, une idée ou une problématique
                                    numérique ? Présentez-moi votre projet afin que nous
                                    puissions en discuter.
                                </p>


                                {/* Formulaire */}
                                <form
                                    onSubmit={handleSubmit}
                                    className="mt-8 space-y-5"
                                >

                                    {/* Nom + entreprise */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                        <div>
                                            <label className="block text-sm font-medium mb-2">
                                                Nom et prénoms *
                                            </label>

                                            <input
                                                type="text"
                                                name="name"
                                                required
                                                className="input"
                                                placeholder="Votre nom et prénoms"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-2">
                                                Entreprise / Établissement
                                            </label>

                                            <input
                                                type="text"
                                                name="company"
                                                className="input"
                                                placeholder="Facultatif"
                                            />
                                        </div>

                                    </div>


                                    {/* Email + téléphone */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                        <div>
                                            <label className="block text-sm font-medium mb-2">
                                                Email *
                                            </label>

                                            <input
                                                type="email"
                                                name="email"
                                                required
                                                className="input"
                                                placeholder="votre@email.com"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-2">
                                                Téléphone
                                            </label>

                                            <input
                                                type="tel"
                                                name="phone"
                                                className="input"
                                                placeholder="Facultatif"
                                            />
                                        </div>

                                    </div>


                                    {/* Type de besoin */}
                                    <div>
                                        <label className="block text-sm font-medium mb-2">
                                            Type de besoin *
                                        </label>

                                        <select
                                            name="need"
                                            required
                                            className="input"
                                            defaultValue=""
                                        >
                                            <option value="" disabled>
                                                Sélectionnez votre besoin
                                            </option>

                                            <option value="site-web">
                                                Site web
                                            </option>

                                            <option value="logiciel">
                                                Logiciel
                                            </option>

                                            <option value="application-mobile">
                                                Application mobile
                                            </option>

                                            <option value="maintenance">
                                                Maintenance / amélioration
                                            </option>

                                            <option value="autre">
                                                Autre
                                            </option>
                                        </select>
                                    </div>


                                    {/* Message */}
                                    <div>
                                        <label className="block text-sm font-medium mb-2">
                                            Votre besoin / message *
                                        </label>

                                        <textarea
                                            name="message"
                                            required
                                            rows={6}
                                            className="input resize-none"
                                            placeholder="Présentez votre besoin ou votre projet..."
                                        />
                                    </div>

                                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">

                                        <button
                                            type="submit"
                                            disabled={status === "sending"}
                                            className="btn btn-primary w-fit disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {status === "sending" ? "Envoi..." : "Envoyer ma demande"}
                                            <Send size={17} />
                                        </button>

                                        {status === "sending" && (
                                            <p className="text-sm text-blue">
                                                Envoi de votre demande...
                                            </p>
                                        )}

                                        {status === "success" && (
                                            <p className="text-sm text-green-600">
                                                Votre demande a bien été envoyée.
                                            </p>
                                        )}

                                        {status === "error" && (
                                            <p className="text-sm text-red-600">
                                                Une erreur est survenue. Veuillez réessayer.
                                            </p>
                                        )}

                                    </div>

                                </form>

                            </div>
                        </AnimateOnScroll>

                    </div>

                </div>
        </section>
        </div>
    )
}