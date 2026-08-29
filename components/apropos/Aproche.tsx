import AnimateOnScroll from "../../components/AnimateOnScroll"
import { Search, PenTool, Code2, Workflow } from "lucide-react"

export default function Aproche (){

    return(
            <section className="bg-blue-light">
            <div className="container-app section-y">

                {/* Introduction */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

                    {/* Texte */}
                    <AnimateOnScroll type="left">
                        <div className="max-w-2xl">

                            <span className="uppercase text-xs font-medium text-blue tracking-wide">
                                Mon approche
                            </span>

                            <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold">
                                Une approche simple, adaptée à chaque projet
                            </h2>

                            <div className="mt-5 space-y-3 text-sm sm:text-base text-gray">
                                <p>
                                    Chaque entreprise a ses propres méthodes de travail
                                    et ses propres contraintes.
                                </p>

                                <p>
                                    Je privilégie donc des solutions adaptées à la réalité
                                    de chaque projet, plutôt que des outils inutiles ou
                                    trop complexes.
                                </p>
                            </div>

                        </div>
                    </AnimateOnScroll>

                    {/* Illustration */}
                    <AnimateOnScroll type="right" delay={150}>
                        <div className="flex justify-center md:justify-end">

                            <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full bg-white/70 flex items-center justify-center">

                                <div className="absolute inset-5 rounded-full border border-blue/20" />

                                <div className="absolute inset-10 rounded-full border border-blue/20" />

                                <Workflow
                                    size={100}
                                    strokeWidth={1.2}
                                    className="relative z-10 text-blue"
                                />

                            </div>

                        </div>
                    </AnimateOnScroll>

                </div>


                {/* Timeline */}
                <div className="relative mt-14">

                    {/* Ligne */}
                    <div className="absolute left-6 top-6 bottom-6 w-px bg-blue/30 md:left-0 md:right-0 md:top-6 md:bottom-auto md:w-full md:h-px" />

                    <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">

                        {/* Étape 01 */}
                        <AnimateOnScroll type="up" delay={100}>
                            <div className="relative flex md:flex-col items-start md:items-center gap-4 md:gap-5">

                                <div className="relative z-10 w-12 h-12 shrink-0 rounded-full bg-blue text-white flex items-center justify-center">
                                    <Search size={20} />
                                </div>

                                <div className="md:text-center">
                                    <span className="text-xs text-blue font-medium">
                                        01
                                    </span>

                                    <h3 className="mt-1 text-lg font-bold">
                                        Comprendre
                                    </h3>

                                </div>

                            </div>
                        </AnimateOnScroll>


                        {/* Étape 02 */}
                        <AnimateOnScroll type="up" delay={200}>
                            <div className="relative flex md:flex-col items-start md:items-center gap-4 md:gap-5">

                                <div className="relative z-10 w-12 h-12 shrink-0 rounded-full bg-blue text-white flex items-center justify-center">
                                    <PenTool size={20} />
                                </div>

                                <div className="md:text-center">
                                    <span className="text-xs text-blue font-medium">
                                        02
                                    </span>

                                    <h3 className="mt-1 text-lg font-bold">
                                        Concevoir
                                    </h3>

                                </div>

                            </div>
                        </AnimateOnScroll>


                        {/* Étape 03 */}
                        <AnimateOnScroll type="up" delay={300}>
                            <div className="relative flex md:flex-col items-start md:items-center gap-4 md:gap-5">

                                <div className="relative z-10 w-12 h-12 shrink-0 rounded-full bg-blue text-white flex items-center justify-center">
                                    <Code2 size={20} />
                                </div>

                                <div className="md:text-center">
                                    <span className="text-xs text-blue font-medium">
                                        03
                                    </span>

                                    <h3 className="mt-1 text-lg font-bold">
                                        Développer
                                    </h3>
                                </div>

                            </div>
                        </AnimateOnScroll>

                    </div>
                </div>

            </div>
        </section>
    )
}