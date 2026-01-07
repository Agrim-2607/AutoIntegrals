import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import MechanicsListSection from './components/MechanicsListSection';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';

function App() {
  const [selectedVehicleType, setSelectedVehicleType] = useState("");

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      {/* Header is no longer floating, so it pushes content down naturally */}
      <Header />
      
      <main className="max-w-[1440px] mx-auto px-10 flex-grow">
        {!selectedVehicleType ? (
          /* First Page: About -> Space -> Hero */
          <div className="py-16">
            <AboutSection />
            <div className="mt-20">
              <HeroSection onVehicleTypeChange={setSelectedVehicleType} />
            </div>
          </div>
        ) : (
          /* Second Page: Results (Unchanged) */
          <div className="py-16">
            <div className="flex justify-between items-center mb-10 border-b-4 border-black pb-8">
              <h2 className="text-4xl font-black uppercase italic">Available Services</h2>
              <button 
                onClick={() => setSelectedVehicleType("")}
                className="bg-red-600 text-white px-8 py-3 rounded-full font-black uppercase text-xs shadow-lg hover:bg-black transition-all"
              >
                ← Change Search
              </button>
            </div>
            <MechanicsListSection selectedVehicleType={selectedVehicleType} />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;