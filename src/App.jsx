import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import About from './components/About';
import ContactForm from './components/ContactForm';
import EducationExperience from './components/EducationExperience';
import Footer from './components/Footer';
import Header from './components/Header';
import Home from './components/Home';
import PortfolioSection from './components/PortfolioSection';
import Skills from './components/Skills';
import ScrollToTop from './components/ScrollToTop';
import Loading from './components/Loading';

function App() {
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false); 
    }, 2000); 

    return () => clearTimeout(timer); 
  }, []);


  return (
    <div className="min-h-screen bg-gray-100">
  
      {loading ? (
        <Loading />
      ) : (
        <Router>
   
          <Header />
          <Home />
          <About />
          <Skills />
          <PortfolioSection />
          <EducationExperience />
          <ContactForm />
          <Footer />
          <ScrollToTop />
        </Router>
      )}
    </div>
  );
}

export default App;
