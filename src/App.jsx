import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import ContactForm from "./components/ContactForm";
import EducationExperience from "./components/EducationExperience";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Home from "./components/Home";
import PortfolioSection from "./components/PortfolioSection";
import Skills from "./components/Skills";
import ScrollToTop from "./components/ScrollToTop";
import Loading from "./components/Loading";
import Resume from "./components/Resume";

function Portfolio() {
  return (
    <>
      <Header />
      <Home />
      <Skills />
      <PortfolioSection />
      <EducationExperience />
      <ContactForm />
      <Footer />
      <ScrollToTop />
    </>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loading />;

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/resume" element={<Resume />} />
      </Routes>
    </Router>
  );
}

export default App;