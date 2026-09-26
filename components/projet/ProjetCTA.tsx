import AnimateOnScroll from "@/components/AnimateOnScroll"
import Link from "next/link"

export default function ProjetCTA() {
    return (
        <section className="container-app section-y">

            <AnimateOnScroll type="up">

                <div className="text-center max-w-2xl mx-auto">

                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                        Vous souhaitez en savoir plus ?
                    </h2>

                    <p className="mt-4 text-sm sm:text-base text-gray">
                        Consultez les services de LandrosDev ou contactez-moi
                        pour échanger autour d'un besoin.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 mt-7">

                        <Link
                            href="/contact"
                            className="btn btn-primary"
                        >
                           Me contacter
                        </Link>
                    </div>

                </div>

            </AnimateOnScroll>

        </section>
    )
}