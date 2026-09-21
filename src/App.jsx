// import components

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Footer from "./components/Footer";

// import pages 
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

// import routes and routee 
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HeroSection />
        }/>

        <Route path="/privacidad" element={<Privacy />} />
        <Route path="/terminos" element={<Terms />} />
      </Routes>

      <Footer />      
    </>
  )
}

export default App
