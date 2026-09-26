import AnimateOnScroll from "@/components/AnimateOnScroll"
import { projects } from "../../data/projects"

export default function AvailableSolutions() {

    const solutions = projects.flatMap(
        (project) => project.solutionsDisponibles
    )

    return (
        <section className="bg-blue-light">
            <div className="container-app section-y">

                <AnimateOnScroll type="up">
                    <div className="max-w-2xl">

                        <span className="uppercase text-xs font-medium text-blue tracking-wide">
                            Solutions disponibles
                        </span>

                        <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold">
                            Des solutions déjà développées
                        </h2>

                        <p className="mt-4 text-sm sm:text-base text-gray">
                            Certaines solutions sont déjà conçues et fonctionnelles.
                            Elles peuvent être adaptées selon les besoins et le contexte
                            de leur utilisation.
                        </p>

                    </div>
                </AnimateOnScroll>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

                    {solutions.map((project, index) => (

                        <AnimateOnScroll
                            key={project.id}
                            type="up"
                            delay={100 * (index + 1)}
                        >

                            <article className="bg-white rounded-sm overflow-hidden shadow-card">

                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-52 object-cover"
                                />

                                <div className="p-6">

                                    <span className="text-xs text-blue font-medium">
                                        {project.category}
                                    </span>

                                    <h3 className="mt-2 text-xl font-bold">
                                        {project.title}
                                    </h3>

                                    <p className="mt-3 text-sm text-gray">
                                        {project.description}
                                    </p>

                                    {project.status && (
                                        <p className="mt-4 text-xs font-medium text-blue">
                                            {project.status}
                                        </p>
                                    )}

                                    <div className="mt-6">
                                        {project.type === "Logiciel" ? (
                                            <a
                                                href="/contact"
                                                className="btn btn-primary"
                                            >
                                                Demander une démo
                                            </a>
                                            ) : (
                                            <a
                                                href={project.link}
                                                className="btn btn-primary"
                                            >
                                                Découvrir la solution
                                            </a>
                                        )}
                                    </div>

                                </div>

                            </article>

                        </AnimateOnScroll>

                    ))}

                </div>

            </div>
        </section>
    )
}