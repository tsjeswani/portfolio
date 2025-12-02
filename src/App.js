import React, { Suspense, lazy } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./App.css";

const Home = lazy(() => import("./components/Home"));
const About = lazy(() => import("./components/About"));
const Projects = lazy(() => import("./components/Projects"));
const Skills = lazy(() => import("./components/Skills"));
const Resume = lazy(() => import("./components/Resume"));
const Contact = lazy(() => import("./components/Contact"));

function App() {
  return (
    <>
      <Navbar />

      <Suspense fallback={<h2 className="loading">Loading...</h2>}>
        <Home />
        <About />
        <Projects />
        <Skills />
        <Resume />
        <Contact />
      </Suspense>

      <Footer />
    </>
  );
}

export default App;
