import React from "react";

import Home from "./components/Home";
import About from "./components/About";
import Education from "./components/Education";
import Languages from "./components/Languages";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Internships from "./components/Internships";
import Certifications from "./components/Certifications";
import Workshops from "./components/Workshops";

import "./App.css";

function App() {
  return (
    <>
     
      <main>
        <Home />           {/* Intro */}
        <About />          {/* About Me */}
        
        <Education />      {/* Academic Background */}
        <Skills />         {/* Technical Skills */}
        <Projects />       {/* Projects */}
        <Internships />    {/* Internships */}
        <Certifications /> {/* Certificates */}
        <Workshops />      {/* Conferences */}
        <Languages />      {/* Languages */}
      </main>
    </>
  );
}

export default App;
