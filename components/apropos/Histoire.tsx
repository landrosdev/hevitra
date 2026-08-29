import AnimateOnScroll from "../../components/AnimateOnScroll"
import { Quote } from "lucide-react"
export default function Histoire ()
{
    return(
        <section className="bg-white">
    <div className="container-app section-y">

        <AnimateOnScroll type="up">

            <div className="relative max-w-4xl mx-auto">

                {/* Grande citation décorative */}
                <Quote
                    size={72}
                    className="absolute -top-6 -left-8 text-blue-light"
                />

                {/* Contenu */}
                <div className="relative border-l-4 border-blue pl-6 sm:pl-8">

                    <span className="uppercase text-xs font-medium text-blue tracking-wide">
                        Mon histoire
                    </span>

                    <h2 className="mt-3 text-2xl sm:text-3xl font-bold">
                        De la découverte de la programmation à la création de solutions numériques
                    </h2>

                    <div className="mt-6 space-y-5 text-sm sm:text-base text-gray leading-relaxed">

                        <p>
                            Mon parcours a débuté à l'Université de Toamasina,
                            au sein de la Faculté des Sciences et Technologies.
                            C'est en deuxième année (L2) que j'ai découvert le
                            monde de la programmation et que ma passion s'est révélée.
                        </p>

                        <p>
                            Pour compléter les bases académiques, je me suis formé
                            en autodidacte et j'ai rejoint des communautés de
                            passionnés pour approfondir mes compétences.
                        </p>

                        <p>
                            J'ai mené de front mes études et cet apprentissage
                            pratique pour maîtriser les technologies modernes.
                        </p>

                        <p>
                            Aujourd'hui, je mets ces compétences au service des
                            entreprises et établissements pour concevoir des
                            solutions numériques adaptées à leurs besoins.
                        </p>

                    </div>

                </div>

            </div>

        </AnimateOnScroll>

    </div>
</section>
    )
}