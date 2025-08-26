import React, { useState } from 'react';
import Header from './Header';
import Hero from './Hero';
import WhyChooseUs from './WhyChooseUs';
import OurServices from './OurServices';
import HowItWorks from './HowItWorks';
import Testimonials from './Testimonials';
import CTA from './CTA';
import Footer from './Footer';
import QuoteModal from './QuoteModal';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="bg-gray-50 font-sans">
      <Header onGetQuote={() => setIsModalOpen(true)} />
      <main>
        <Hero onGetQuote={() => setIsModalOpen(true)} />
        <WhyChooseUs />
        <OurServices />
        <HowItWorks />
        <Testimonials />
        <CTA onGetQuote={() => setIsModalOpen(true)} />
      </main>
      <Footer />
      {isModalOpen && <QuoteModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
};

export default App;