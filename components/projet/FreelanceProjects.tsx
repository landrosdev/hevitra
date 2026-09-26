import AnimateOnScroll from "@/components/AnimateOnScroll"
import { projects } from "@/data/projects"

export default function FreelanceProjects() {

    const projets = projects.flatMap(
        (project) => project.projetsRealises
    )

    return (
        <section className="container-app section-y bg-blue">

            <AnimateOnScroll type="up">
                <div className="max-w-2xl">

                    <span className="uppercase text-xs font-medium text-blue tracking-wide text-white">
                        Projets freelance
                    </span>

                    <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold">
                        Des projets réalisés pour des besoins concrets
                    </h2>

                    <p className="mt-4 text-sm sm:text-base text-gray">
                        Chaque projet freelance répond à un besoin spécifique
                        et a été réalisé dans le cadre d'une prestation ou
                        d'une collaboration rémunérée.
                    </p>

                </div>
            </AnimateOnScroll>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

                {projets.map((project, index) => (

                    <AnimateOnScroll
                        key={project.id}
                        type="up"
                        delay={100 * (index + 1)}
                        className="h-full"
                    >

                        <article className="bg-white rounded-sm overflow-hidden shadow-card border border-gray-light h-full flex flex-col">

                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-52 object-cover"
                            />

                            <div className="p-6 flex flex-col flex-1">

                                <div className="flex gap-5">
                                    <span className="text-xs text-blue font-medium">
                                        {project.category}
                                    </span>
                                    <span className="text-xs text-blue font-medium">
                                        {project.role}
                                    </span>
                                </div>

                                <h3 className="mt-2 text-xl font-bold">
                                    {project.title}
                                </h3>

                                <p className="mt-3 text-sm text-gray">
                                    {project.description}
                                </p>

                                {project.technologies && (
                                    <div className="flex flex-wrap gap-2 mt-4">
                                        {project.technologies.map((technology) => (
                                            <span
                                                key={technology}
                                                className="px-2.5 py-1 rounded-full bg-blue-light text-blue text-xs"
                                            >
                                                {technology}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                <div className="mt-auto pt-6">
                                    <a href={project.link} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                                        Voir le projet
                                    </a>
                                </div>

                            </div>

                        </article>

                    </AnimateOnScroll>

                ))}

            </div>

            {/*
                <div className="flex justify-center mt-12">
                    <a href="/realisations" className="btn btn-outline">
                        Voir tous les projets
                    </a>
                </div>
            */}

        </section>
    )
}