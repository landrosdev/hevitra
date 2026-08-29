import AnimateOnScroll from "../../components/AnimateOnScroll"
export default function Mission (){

    return (
        <section className="relative overflow-hidden bg-blue-light">

            {/* Bulles animées */}
            <div className="absolute inset-0 pointer-events-none">

                <div className="absolute w-40 h-40 rounded-full bg-blue/20 -top-16 left-[5%] animate-bounce" />

                <div className="absolute w-24 h-24 rounded-full bg-white/70 top-[30%] left-[22%] animate-pulse" />

                <div className="absolute w-56 h-56 rounded-full bg-blue/10 -bottom-24 left-[42%] animate-pulse" />

                <div className="absolute w-32 h-32 rounded-full bg-white/60 top-[10%] right-[20%] animate-bounce" />

                <div className="absolute w-44 h-44 rounded-full bg-blue/15 -bottom-16 right-[5%] animate-pulse" />

            </div>

            {/* Contenu */}
            <div className="container-app section-y relative z-10">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

                    {/* Texte */}
                    <AnimateOnScroll type="left">

                        <span className="uppercase text-xs font-medium text-blue tracking-wide">
                            Ma mission
                        </span>

                        <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold">
                            Transformer les besoins en solutions concrètes.
                        </h2>

                        <p className="mt-5 text-sm sm:text-base text-gray leading-relaxed">
                            Aider les entreprises et établissements à transformer leurs
                            besoins en solutions numériques concrètes, utiles et adaptées
                            à leur activité.
                        </p>

                    </AnimateOnScroll>


                    {/* Mots-clés */}
                    <AnimateOnScroll type="right" delay={150}>

                        <div className="flex flex-wrap gap-3 md:max-w-md md:ml-auto">

                            <span className="px-4 py-2 rounded-full bg-white text-sm font-medium shadow-card">
                                Besoins réels
                            </span>

                            <span className="px-4 py-2 rounded-full bg-blue text-white text-sm font-medium shadow-card">
                                Solutions concrètes
                            </span>

                            <span className="px-4 py-2 rounded-full bg-white text-sm font-medium shadow-card">
                                Simples
                            </span>

                            <span className="px-4 py-2 rounded-full bg-white text-sm font-medium shadow-card">
                                Utiles
                            </span>

                            <span className="px-4 py-2 rounded-full bg-blue text-white text-sm font-medium shadow-card">
                                Adaptées
                            </span>

                            <span className="px-4 py-2 rounded-full bg-white text-sm font-medium shadow-card">
                                Évolutives
                            </span>

                        </div>

                    </AnimateOnScroll>

                </div>

            </div>
        </section>
    )
}