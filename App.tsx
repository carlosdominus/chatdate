import React from 'react';
import { Hero } from './components/Hero';
import { Integrations } from './components/Integrations';
import { FeatureSection } from './components/FeatureSection';
import { Bonus } from './components/Bonus';
import { Pricing } from './components/Pricing';
import { Guarantee } from './components/Guarantee';

function App() {
  return (
    <main className="font-sans antialiased text-gray-900 bg-background selection:bg-blue-100 selection:text-blue-900">
      <Hero />
      <Integrations />
      <FeatureSection />
      <Bonus />
      <Pricing />
      <Guarantee />
      
      <footer className="bg-black text-gray-600 py-8 text-center text-sm">
        <p>© {new Date().getFullYear()} ChatDate. Todos os direitos reservados.</p>
      </footer>
    </main>
  );
}

export default App;