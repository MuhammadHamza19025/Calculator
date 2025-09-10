import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Calculator from './components/Calculator';
import Features from './components/Features';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import { CalculationProvider } from './context/CalculationContext';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    setDarkMode(savedTheme === 'dark');
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <CalculationProvider>
      <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'
        }`}>
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />
        <main>
          <Calculator />
          <Features />
          <FAQ />
        </main>
        <Footer />
      </div>
    </CalculationProvider>
  );
}

export default App;