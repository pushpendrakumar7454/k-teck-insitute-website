import AboutCTA from "../components/about/AboutCTA";
import AboutFounder from "../components/about/AboutFounder";
import AboutHighlights from "../components/about/AboutHighlights";
import AboutIntro from "../components/about/AboutIntro";
import AboutJourney from "../components/about/AboutJourney";
import AboutStats from "../components/about/AboutStats";
import AboutValues from "../components/about/AboutValues ";
import KtecBrand from "../components/KtecBrand";



const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#050505] px-5 py-14 sm:px-7 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-[500px] max-w-full -translate-x-1/2 rounded-full bg-teal-400/[0.025] blur-[110px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] space-y-14 sm:space-y-16 lg:space-y-20">
        <AboutIntro/>
        <AboutHighlights/>
        <AboutStats/>
        <AboutFounder/>
        <AboutJourney/>
        <AboutValues/>
        <AboutCTA/>
        <KtecBrand/>
      </div>
    </section>
  );
};

export default About;
