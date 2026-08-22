import Countdown from "@/components/countdown";
import Hero from "../components/home/Hero"
import Service from "../components/home/Service"
import Project from "../components/home/Project"
import WhyMe from "../components/home/Why"
import Testimonials from "../components/home/Temoignage"



export default function Home() {
  return (
    <div >
      <Hero/>
      <Service/>
      <Project/>
      <WhyMe/>
      <Testimonials/>
    </div>
  );
}