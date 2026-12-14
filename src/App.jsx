
import "./App.css";

// Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import TechnicalSkills from "./components/TechnicalSkills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="w-full overflow-x-hidden">

        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <section
          id="about"
          className="w-full scroll-mt-20"
        >
          <About />
        </section>

        {/* Services Section */}
        <section
          id="services"
          className="w-full scroll-mt-20"
        >
          <Services />
        </section>

        {/* Experience Section */}
        <section
          id="experience"
          className="w-full scroll-mt-20"
        >
          <Experience />
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          className="w-full scroll-mt-20"
        >
          <Projects />
        </section>

        {/* Technical Skills Section */}
        <section
          id="skills"
          className="w-full scroll-mt-20"
        >
          <TechnicalSkills />
        </section>

        {/* Education Section */}
        <section
          id="education"
          className="w-full scroll-mt-20"
        >
          <Education />
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="w-full scroll-mt-20"
        >
          <Contact />
        </section>

      </main>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default App;
