import React from 'react';

interface CTAProps {
  onGetQuote: () => void;
}

const CTA: React.FC<CTAProps> = ({ onGetQuote }) => {
  return (
    <section id="quote" className="bg-brand-blue">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
          Ready to Ship?
        </h2>
        <p className="mt-4 text-lg leading-6 text-indigo-200">
          Get a fast, free, no-obligation quote for your delivery needs today.
        </p>
        <button
          onClick={onGetQuote}
          className="mt-8 w-full inline-flex items-center justify-center px-6 py-4 border border-transparent rounded-full shadow-sm text-base font-bold text-brand-blue bg-white hover:bg-gray-100 sm:w-auto transition duration-300 transform hover:scale-105"
        >
          Request a Quote Now
        </button>
      </div>
    </section>
  );
};

export default CTA;
