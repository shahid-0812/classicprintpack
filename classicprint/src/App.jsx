import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Home from "./Pages/Home";
import Navbar from './Components/Navbar'
import Contact from "./Pages/Contact";
import Products from "./Pages/Products";
import Industries from "./Pages/Industries";
import About from "./Pages/About";
import Footer from "./Components/Footer";
import { useEffect } from "react";
function TitleManager() {
  const location = useLocation();

  useEffect(() => {
    const titles = {
      "/": "Classicprint - Home",
      "/about": "Classicprint - About Us",
      "/contact": "Classicprint - Contact",
      "/services": "Classicprint - Industries we serve",
      "/products": "Classicprint - Products"
    };

    document.title = titles[location.pathname] || "Classicprint";
  }, [location]);

  return null;
}
function App() {

  return (
    <Router>
      <TitleManager />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/services" element={<Industries />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;