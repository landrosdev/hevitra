"use client"

import AnimateOnScroll from "../../components/AnimateOnScroll"

export default function Presentation() {
    return (
        <section className="section-y">

            {/* Container principal */}
            <div className="container-app">

                {/* Petit titre de section */}
                <AnimateOnScroll type="up">
                    <h4 className="uppercase text-xs font-medium text-blue tracking-wide">
                        À propos de moi
                    </h4>
                </AnimateOnScroll>

                {/* Contenu : texte + image */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center mt-6">

                    {/* Colonne gauche : présentation */}
                    <AnimateOnScroll type="left">

                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                            Je suis Landrosse, développeur spécialisé dans la création de solutions numériques.
                        </h2>

                        <div className="mt-6 space-y-4 text-sm sm:text-base text-gray">
                            <p>
                                J’aime comprendre les besoins réels derrière chaque
                                projet afin de concevoir des solutions simples,
                                utiles et adaptées à leur contexte.
                            </p>

                            <p>
                                Mon objectif est de transformer une idée ou un
                                besoin concret en une solution fiable, claire et
                                évolutive.
                            </p>
                        </div>

                    </AnimateOnScroll>

                    {/* Colonne droite : image */}
                    <AnimateOnScroll type="right" delay={150}>
                        <div className="flex justify-center md:justify-end">

                            <div className="w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-blue-light">
                                <img
                                    src="/2025-profil.jpg"
                                    alt="Landrosse"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                        </div>
                    </AnimateOnScroll>

                </div>

            </div>
        </section>
    )
}