import AboutMe from "../AboutMe";
import ContactMe from "../ContactMe";
import Footer from "../Footer";
import HeroSection from "../HeroSection";
import MyPortfolio from "../MyPortfolio";
import MySkills from "../MySkills";
import Testimonial from "../Testimonials";
import Education from "../Education";
import Projects from "../Projects"; 

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutMe />
      <MySkills />
      <Education/>
      <Projects/>
      {/*<MyPortfolio />*/}
      {/*<Testimonial />*/}
      <ContactMe />
      <Footer />
    </>
  );
}
