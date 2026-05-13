import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import BeforeAfterBanner from './components/BeforeAfterBanner';

// Pages
import Home from './pages/Home';
import ServicesProducts from './pages/ServicesProducts';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import StyleGuide from './pages/StyleGuide';
import NotFound from './pages/NotFound';
import LegacySite from './pages/LegacySite';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [isLegacyMode, setIsLegacyMode] = useState<boolean>(false);

  // Scroll to top on navigation tab switches to mimic real browser SPA transitions
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentTab, isLegacyMode]);

  // Render the currently active modernized tab view
  const renderTabContent = () => {
    switch (currentTab) {
      case 'home':
        return <Home setTab={setCurrentTab} />;
      case 'products':
        return <ServicesProducts setTab={setCurrentTab} />;
      case 'product-detail':
        return <ProductDetail setTab={setCurrentTab} />;
      case 'about':
        return <About setTab={setCurrentTab} />;
      case 'blog':
        return <Blog setTab={setCurrentTab} />;
      case 'contact':
        return <Contact />;
      case 'style-guide':
        return <StyleGuide />;
      case '404':
      default:
        return <NotFound setTab={setCurrentTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans transition-colors duration-300">
      
      {/* If legacy simulator view is engaged, render the isolated old layout */}
      {isLegacyMode ? (
        <main className="flex-1">
          <LegacySite setIsLegacyMode={setIsLegacyMode} />
        </main>
      ) : (
        <>
          {/* Header navigation system */}
          <Header 
            currentTab={currentTab} 
            setTab={setCurrentTab} 
            isLegacyMode={isLegacyMode}
            setIsLegacyMode={setIsLegacyMode}
          />

          {/* Render target tab flow */}
          <main className="flex-1">
            {renderTabContent()}
          </main>

          {/* Footer system */}
          <Footer setTab={setCurrentTab} />
        </>
      )}

      {/* Floating interactive master transformation controls */}
      <BeforeAfterBanner 
        isLegacyMode={isLegacyMode} 
        setIsLegacyMode={setIsLegacyMode} 
      />

    </div>
  );
}
