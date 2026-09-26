import AnimateOnScroll from "@/components/AnimateOnScroll"

export default function ProjectConclusion() {
    return (
        <section className="bg-blue-light">
            <div className="container-app section-y">

                <AnimateOnScroll type="up">
                    <div className="max-w-2xl">

                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                            Chaque réalisation est une expérience
                        </h2>

                        <p className="mt-4 text-sm sm:text-base text-gray">
                            Au-delà de la technologie utilisée, chaque projet
                            permet de comprendre un besoin, résoudre des problèmes
                            et construire une solution adaptée à son contexte.
                        </p>

                    </div>
                </AnimateOnScroll>

            </div>
        </section>
    )
}