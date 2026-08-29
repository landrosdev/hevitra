import AnimateOnScroll from "../../components/AnimateOnScroll"

export default function Why () {
    return (
        <section>
            <div className="container-app section-y">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

                    {/* Contenu */}
                    <AnimateOnScroll type="left">
                        <div>
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                                Pourquoi travailler avec moi ?
                            </h2>

                            <div className="mt-6 space-y-4 text-sm sm:text-base text-gray">
                                <p>Échange direct avec le développeur</p>
                                <p>Solutions adaptées à vos besoins</p>
                                <p>Accompagnement du projet à la maintenance</p>
                                <p>Possibilité de faire évoluer la solution avec votre activité</p>
                            </div>
                        </div>
                    </AnimateOnScroll>

                    {/* Image */}
                    <AnimateOnScroll type="right" delay={150}>
                        <div className="flex justify-center md:justify-end">
                            <img
                                src="/why.jpg"
                                alt="Pourquoi travailler avec moi"
                                className="w-full max-w-md object-contain"
                            />
                        </div>
                    </AnimateOnScroll>

                </div>

            </div>
        </section>
    )
}