import { Quote, Star } from "lucide-react"
import { testimonials } from "../../data/testimonials"
import HeroSection from "../../components/HeroSection"

export default function TemoignagesPage() {
    return (
        <section className="w-full bg-white">

            <HeroSection
                title="Témoignages"
                backgroundImage="/temoin.jpg"
            />
            <div className="container-app section-y">

                <h4 className="uppercase text-xs font-medium text-blue tracking-wide">Témoignages</h4>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-3 mb-12">
                    Tous les avis de mes clients
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((t) => (
                        <div key={t.id} className="card flex flex-col gap-4 relative">
                            <Quote size={32} className="text-blue-light fill-blue-light" />
                            <div className="flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={14} className="text-blue fill-blue" />
                                ))}
                            </div>
                            <p className="text-sm text-gray leading-relaxed">{t.text}</p>
                            <div className="flex items-center gap-3 mt-2 pt-4 border-t border-(--border-color)">
                                <div className="w-10 h-10 rounded-full bg-blue-light flex items-center justify-center text-blue font-bold text-sm">
                                    {t.name === "Client anonyme" ? "?" : t.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-sm font-bold">{t.name}</p>
                                    <p className="text-xs text-gray">{t.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}