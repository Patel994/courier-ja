import React from 'react';

interface HeroProps {
  onGetQuote: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetQuote }) => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-white">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://picsum.photos/1920/1080?random=10')" }}
      ></div>
      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight tracking-tight text-shadow">
          On-Demand Courier Service
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 font-light text-shadow-sm">
          Your trusted partner for fast, reliable, and secure deliveries across the city and beyond.
        </p>
        <button 
          onClick={onGetQuote}
          className="bg-brand-red hover:bg-brand-red-dark text-white font-bold py-4 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105"
        >
          GET AN INSTANT QUOTE
        </button>
      </div>
    </section>
  );
};

export default Hero;
