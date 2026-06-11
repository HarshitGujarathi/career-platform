import { Routes, Route } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Technologies from "./pages/Technologies";
import Contact from "./pages/Contact";
import SuccessStories from "./pages/SuccessStories";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/services"
          element={<Services />}
        />

        <Route
          path="/technologies"
          element={<Technologies />}
        />
<Route
  path="/success-stories"
  element={<SuccessStories />}
/>
        <Route
          path="/contact"
          element={<Contact />}
        />
      </Routes>
      <a
        href="https://wa.me/918007893743"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-btn"
      >
       <FaWhatsapp />
      </a>
    </>
  );
}