import Link from "next/link"
import AnimateOnScroll from "../components/AnimateOnScroll"
import { ArrowLeft, FileQuestion } from "lucide-react"

export default function NotFound() {
    return (
        <section className="flex-1 bg-blue-light">
            <div className="container-app section-y min-h-[70vh] flex items-center justify-center">

                <AnimateOnScroll type="up">
                    <div className="text-center max-w-xl">

                        {/* Icône */}
                        <div className="flex justify-center mb-6">
                            <div className="w-20 h-20 rounded-2xl bg-white text-blue flex items-center justify-center shadow-card">
                                <FileQuestion size={40} strokeWidth={1.5} />
                            </div>
                        </div>

                        {/* Code */}
                        <span className="text-6xl sm:text-7xl md:text-8xl font-bold text-blue">
                            404
                        </span>

                        {/* Titre */}
                        <h1 className="mt-4 text-2xl sm:text-3xl md:text-4xl font-bold">
                            Page introuvable
                        </h1>

                        {/* Description */}
                        <p className="mt-4 text-sm sm:text-base text-gray">
                            La page que vous recherchez n'existe pas ou
                            n'est plus disponible.
                        </p>

                        {/* Bouton */}
                        <Link
                            href="/"
                            className="btn btn-primary mt-7"
                        >
                            <ArrowLeft size={17} />
                            Retour à l'accueil
                        </Link>

                    </div>
                </AnimateOnScroll>

            </div>
        </section>
    )
}