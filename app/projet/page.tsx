import HeroSection from "@/components/HeroSection"
import ProjetIntro from "@/components/projet/ProjectIntro"
import AvailableSolutions from "../../components/projet/AvailableSolutions"
import FreelanceProjects from "../../components/projet/FreelanceProjects"
import ProjectConclusion from "../../components/projet/ProjetConclusion"
import ProjetCTA from "../../components/projet/ProjetCTA"

export default function Realisation(){

    return(
        <div>
            <HeroSection
                title="Projets"
                backgroundImage="/realisation.jpg"
            />
            <ProjetIntro/>
            <AvailableSolutions/>
            <FreelanceProjects/>
            <ProjectConclusion/>
            <ProjetCTA/>
        </div>
    )
}