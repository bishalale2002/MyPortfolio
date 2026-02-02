import { useState } from "react"; 
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hobbies from "./components/Hobbies";




function App() {
    const [dark, setDark] = useState(false);
  return (
    <>
     
    

  <Navbar />
      <Hero />
    
<Skills />
      <Projects />
      <Hobbies />
      <Contact />
      <Footer />
    
    </>
  );
}

export default App;
