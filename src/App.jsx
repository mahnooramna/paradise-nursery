import React, { useState } from 'react';
import './App.css';
import AboutUs from './components/AboutUs';
import ProductList from './components/ProductList';

function App() {
  // 'landing' | 'products' shown; ProductList internally handles cart view
  const [showLanding, setShowLanding] = useState(true);

  if (!showLanding) {
    return <ProductList onHome={() => setShowLanding(true)} />;
  }

  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1>Paradise Nursery</h1>
        <h2>Where Green Meets Serenity</h2>
        <AboutUs />
        <button
          className="get-started-button"
          onClick={() => setShowLanding(false)}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;
