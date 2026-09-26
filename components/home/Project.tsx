'use client'
import AnimateOnScroll from "../AnimateOnScroll"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Project (){

    const project = {
        title: "LT-Recept (Logiciel de gestion hôtelière)",
        description: "Une solution pour centraliser les réservations, chambres, clients, facturation et opérations de réception, déjà utilisée par des établissements, adaptable selon vos besoins.",
        image: {
            main: "/projects/lt-recept/accueil.png",
            gallery: ["/projects/lt-recept/chambre.png", "/projects/lt-recept/FT_A4.png", "/projects/lt-recept/Sejours.png"]
        }
    }

    return (
        <section className="w-full bg-white">
            <div className="container-app section-y">

                {/* Titre de section */}
                <AnimateOnScroll type="left">
                    <h4 className="uppercase text-xs font-medium text-blue tracking-wide">Projet</h4>
                </AnimateOnScroll>

                {/* Titre + sous-titre, centrés */}
                <AnimateOnScroll type="up" delay={100}>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-3">Solutions disponibles</h2>
                </AnimateOnScroll>

                <AnimateOnScroll type="up" delay={200}>
                    <p className="text-sm sm:text-base text-gray mt-3 max-w-2xl">
                        Des solutions déjà conçues pour votre activité : vous n&apos;avez pas toujours besoin de partir de zéro.
                        Découvrez des solutions déjà développées et adaptables à votre entreprise.
                    </p>
                </AnimateOnScroll>

                {/* Grid principal du projet */}
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                    {/* colonne gauche : image + titre */}
                    <div className="flex flex-col gap-4">
                        <AnimateOnScroll type="zoom" className="overflow-hidden shadow-card  group">
                            <Image
                                src={project.image.main}
                                alt={project.title}
                                width={600}
                                height={400}
                                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </AnimateOnScroll>
                        <h3 className="text-xl font-bold">{project.title}</h3>
                    </div>

                    {/* colonne droite : description + galerie */}
                    <AnimateOnScroll type="up" delay={400} className="flex flex-col gap-4">
                        <p className="text-sm text-gray">{project.description}</p>

                        <div className="grid grid-cols-3 gap-3">
                            {project.image.gallery.map((img, index) => (
                                <div key={index} className="overflow-hidden shadow-card group cursor-pointer">
                                    <Image
                                        src={img}
                                        alt={`${project.title} - vue ${index + 1}`}
                                        width={200}
                                        height={150}
                                        className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-110"
                                    />
                                </div>
                            ))}
                        </div>

                        {/* En bas */}
                        <div className="mt-16 flex flex-col  gap-4">
                            <h3 className="text-lg font-bold max-w-xl">
                                Vous avez besoin d&apos;une solution différente ? Nous pouvons également développer un logiciel sur mesure.
                            </h3>
                            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                                {/*<Link href="" className="btn btn-primary w-full sm:w-auto">Voir la solution</Link>*/}
                                <Link href="/contact" className="btn btn-outline w-full sm:w-auto">Demander une démo</Link>
                            </div>
                        </div>
                    </AnimateOnScroll>
                </div>

                {/* Bouton CTA */}
                <div className="flex justify-center mt-6">
                    <Link href="/projet" className="flex items-center gap-2 btn-primary  px-5 py-2.5 rounded-md font-medium text-sm hover:bg-white/90 transition-colors">
                        Voir tous les projets
                        <ArrowRight size={16} />
                    </Link>
                </div>

            </div>
        </section>
    )
}