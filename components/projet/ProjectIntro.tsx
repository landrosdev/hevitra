import AnimateOnScroll from "@/components/AnimateOnScroll"

export default function ProjetIntro() {
    return (
        <section className="container-app section-y">

            <AnimateOnScroll type="up">
                <div className="max-w-3xl">

                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                        Découvrez les solutions et projets que j'ai réalisés
                    </h1>

                    <p className="mt-4 text-sm sm:text-base text-gray">
                        Découvrez les solutions et projets que j'ai réalisés
                        dans le cadre de mon activité professionnelle.
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2 text-xs sm:text-sm">
                        <span className="px-3 py-1.5 rounded-full bg-blue-light text-blue">
                            Solutions disponibles
                        </span>

                        <span className="px-3 py-1.5 rounded-full bg-blue-light text-blue">
                            Projets freelance
                        </span>
                    </div>

                </div>
            </AnimateOnScroll>

        </section>
    )
}