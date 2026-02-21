
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ResumePage from './pages/ResumePage';
import PortfolioPage from './pages/PortfolioPage';
import CampusTradingPage from './pages/PortfolioDetail/CampusTradingPage';
import LenovoRebatePage from './pages/PortfolioDetail/LenovoRebatePage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col selection:bg-pink-400 selection:text-white">
        <Header />
        <main className="flex-grow pt-32">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/portfolio/campus-trading" element={<CampusTradingPage />} />
            <Route path="/portfolio/lenovo-rebate" element={<LenovoRebatePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
