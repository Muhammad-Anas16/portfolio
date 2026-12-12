import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact";

const App = () => {
  return (
    <>
      <Navbar />

      <main className="w-full overflow-x-hidden">
        <Hero />

        <section id="about" className="w-full scroll-mt-20">
          <About />
        </section>

        <section id="services" className="w-full scroll-mt-20">
          <Services />
        </section>

        <section id="contact" className="w-full scroll-mt-20">
          <Contact />
        </section>
      </main>
    </>
  );
};

export default App;
