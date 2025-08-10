import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Services from "./components/Services";
import Exterior from "./components/portfolio/3dExterior";
import Interior from "./components/portfolio/3dInterior";
import BIM from "./components/portfolio/BIM";
import Floorplans from "./components/portfolio/Floorplans";
import Contact from "./components/Contact";

const App = () => {
  return (
    <>
      <Navbar />
      <Home />
      <Services />
      <Exterior />
      <Interior />
      <Floorplans />
      <BIM />
      <About />
      <Contact />
    </>
  );
};

export default App;
