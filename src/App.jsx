import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
// import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FeaturedWork from "./components/FeaturedWork";

function App() {
  return (
    <div className="bg-slate-950 text-white min-h-screen relative">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,#2563eb22,transparent_50%)] pointer-events-none" />{" "}
      <Navbar />
      <Hero />
      <About />
      <Skills />
      {/*<Projects />*/}
      <Experience />
      <FeaturedWork />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;