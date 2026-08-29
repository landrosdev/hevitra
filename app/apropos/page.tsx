import HeroSection from "../../components/HeroSection"
import Presentation from "../../components/apropos/Presentation"
import Mission from "../../components/apropos/Mission"
import Histoire from "../../components/apropos/Histoire"
import Aproche from "../../components/apropos/Aproche"
import Experiance from "../../components/apropos/Experiance"
import Why from "../../components/apropos/Why"
import AnimateOnScroll from "../../components/AnimateOnScroll"
import { Target } from "lucide-react"
export default function apropos (){

    return (
        <div>
            <HeroSection
                title="Qui je suis ?"
                backgroundImage="/qui_je_suis.jpg"
            />

            <Presentation/>
            <Mission/>
            <Histoire/>
            <Aproche/>
            <Experiance/>
            <Why/>

        </div>
    )
}