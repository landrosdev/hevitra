export type Project = {
    id: string
    title: string
    category: string
    description: string
    role?: string
    type?: string
    image: string
    link: string
    status?: string
    year?: string
    technologies?: string[]
}

export type ProjectsData = {
    solutionsDisponibles: Project[]
    projetsRealises: Project[]
}

export const projects: ProjectsData[] = [
    {
        solutionsDisponibles: [
            {
                id: "lt-recept",
                title: "LT-Recept",
                category: "Logiciel de gestion hôtelière",
                description:
                    "Solution de gestion de réception conçue pour centraliser les réservations, les chambres, les clients et la facturation.",
                status: "Déjà utilisé par 2 établissements",
                type: "Logiciel",
                image: "/projects/lt-recept/accueil.png",
                link: "/realisations/lt-recept",
            },
        ],

        projetsRealises: [
            {
                id: "projet-1",
                title: "The Bridge 2 Millions — Plateforme interactive temps réel",
                category: "Site web",
                description:
                    "Plateforme web interactive permettant aux utilisateurs d'acquérir des pixels dans une fresque numérique collaborative.",
                role: "Développement",
                year: "2026",
                technologies: [
                    "Next.js",
                    "TypeScript",
                    "NestJS",
                    "PostgreSQL",
                    "Tailwind CSS",
                ],
                image: "/projects/The_bridge/bridge.png",
                link: "https://www.thebridge2millions.com/",
            },
            {
                id: "projet-2",
                title: "Budgee — Application mobile de gestion de budget",
                category: "Application mobile",
                description:
                    "Application mobile permettant aux étudiants de suivre leurs dépenses et gérer leur budget personnel.",
                role: "Maintenance technique",
                year: "2026",
                technologies: ["React Native","Expo","TypeScript","Supabase"],
                image: "/projects/budgee/kloo.png",
                link: "https://budgeeapp.netlify.app/",
            }
        ],
    },
]