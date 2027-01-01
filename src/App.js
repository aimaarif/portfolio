import React from "react";
import Banner from "./components/banner/Banner";
import ContactLeft from "./components/contact/ContactLeft";
import Features from "./components/features/Features";
import Footer from "./components/footer/Footer";
import FooterBottom from "./components/footer/FooterBottom";
import Navbar from "./components/navbar/Navbar";
import Projects from "./components/projects/Projects";
import Resume from "./components/resume/Resume";
import Testimonial from "./components/tesimonial/Testimonial";
import Blog from './Blog';

function App() {
  return (
    <div className="w-full h-auto bg-bodyColor text-lightText px-4">
        <Navbar />
      <div className="max-w-screen-xl mx-auto">
        <Banner />
        <Features />
        <Resume />
        <Projects />
        
        {/* <Testimonial /> */}
        <ContactLeft />
        <Footer />
        <FooterBottom />
        <Blog />
      </div>
    </div>
  );
}

export default App;
