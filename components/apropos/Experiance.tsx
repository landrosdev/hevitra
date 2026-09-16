import AnimateOnScroll from "../../components/AnimateOnScroll"
import { ArrowRight, BriefcaseBusiness } from "lucide-react"

export default function Experiance (){

    return(
<section className="bg-white">
    <div className="container-app section-y">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

            {/* Texte */}
            <AnimateOnScroll type="left">
                <div className="max-w-xl">

                    <span className="uppercase text-xs font-medium text-blue tracking-wide">
                        Mon expérience / réalisations
                    </span>

                    <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold">
                        Découvrez mes réalisations
                    </h2>

                    <p className="mt-5 text-sm sm:text-base text-gray">
                        Retrouvez mes projets, expériences et réalisations
                        dans mon portfolio.
                    </p>

                    <a
                        href="https://landrosse.vercel.app/"
                        className="btn btn-primary mt-6"
                        target="_blank"
                    >
                        Voir mon portfolio
                        <ArrowRight size={17} />
                    </a>

                </div>
            </AnimateOnScroll>

            {/* Visuel */}
            <AnimateOnScroll type="right" delay={150}>
                <div className="flex justify-center md:justify-end">

                    <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full bg-blue-light flex items-center justify-center">
                        <BriefcaseBusiness
                            size={100}
                            strokeWidth={1.2}
                            className="text-blue"
                        />
                    </div>

                </div>
            </AnimateOnScroll>

        </div>

    </div>
</section>
    )
}