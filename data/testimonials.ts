export type Testimonial = {
    id: string
    name: string
    role: string
    text: string
    featured?: boolean
}

export const testimonials: Testimonial[] = [
    {
        id: "t1",
        name: "Client anonyme",
        role: "",
        text: "Collaboration sérieuse et projet rendu en temps et en heure.",
        featured: true,
    },
    {
        id: "t2",
        name: "Client anonyme",
        role: "Site web",
        text: "Le site que vous avez réalisé est absolument parfait. Je suis vraiment ravi du résultat, c'est un travail magnifique. Merci beaucoup pour tout 🙏",
        featured: true,
    },
]