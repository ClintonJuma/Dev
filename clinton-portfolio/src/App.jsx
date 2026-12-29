import { useEffect } from "react";
import AOS from "aos";

import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";

function App() {
  useEffect(() => {
    AOS.init({ duration: 700, once: true, easing: "ease-in-out" });
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}

export default App;
