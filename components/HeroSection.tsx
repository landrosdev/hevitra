"use client"

import AnimateOnScroll from "./AnimateOnScroll"

type PageHeroProps = {
    title: string
    backgroundImage: string
}

export default function HeroSection({
    title,
    backgroundImage,
}: PageHeroProps) {
    return (
        <section
            className="relative w-full min-h-[280px] md:min-h-[340px] flex items-center justify-center bg-cover bg-center"
            style={{
                backgroundImage: `url(${backgroundImage})`,
            }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/55" />

            {/* Contenu */}
            <div className="relative z-10 container-app text-center text-white">
                <AnimateOnScroll type="up">

                    {/* Breadcrumb */}
                    <div className="flex items-center justify-center gap-2 text-sm mb-4">
                        <span className="opacity-70">
                            Accueil
                        </span>

                        <span className="opacity-50">
                            /
                        </span>

                        <span>
                            {title}
                        </span>
                    </div>

                    {/* Titre */}
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-title">
                        {title}
                    </h1>

                </AnimateOnScroll>
            </div>
        </section>
    )
}