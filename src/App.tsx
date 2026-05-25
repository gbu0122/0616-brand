/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProblemSolution from './components/ProblemSolution';
import ServicePackages from './components/ServicePackages';
import PortfolioGallery from './components/PortfolioGallery';
import SuccessStories from './components/SuccessStories';
import LeadForm from './components/LeadForm';
import Footer from './components/Footer';

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState<string>('');

  const handleSelectPackage = (pkgName: string) => {
    setSelectedPackage(pkgName);
    // Smooth scroll with offset
    const formElement = document.getElementById('lead-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToFormOnly = () => {
    const formElement = document.getElementById('lead-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleClearSelectedPackage = () => {
    setSelectedPackage('');
  };

  return (
    <div id="app-root" className="min-h-screen bg-slate-50 flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      {/* Navigation Header */}
      <Header onScrollToForm={handleScrollToFormOnly} />

      {/* Main Structural Layout */}
      <main id="main-content" className="flex-grow">
        
        {/* Section 1: Hero Pitch and Trust Metrics */}
        <HeroSection onScrollToForm={handleScrollToFormOnly} />

        {/* Section 2: Core Pain Points vs AI Solutions */}
        <ProblemSolution />

        {/* Section 3: High Conversion Service Packages & Accords */}
        <ServicePackages onSelectPackage={handleSelectPackage} />

        {/* Section 4: Live Portfolio with Overlays */}
        <PortfolioGallery />

        {/* Section 5: Real Success Stories testimonial list + Interactive custom chart */}
        <SuccessStories />

        {/* Section 6: Main High Converting Diagnostics Form */}
        <LeadForm
          selectedPackage={selectedPackage}
          onClearSelectedPackage={handleClearSelectedPackage}
        />

      </main>

      {/* Section 7: FAQs and Realistic Legal Disclaimers (within Footer) */}
      <Footer />
    </div>
  );
}
