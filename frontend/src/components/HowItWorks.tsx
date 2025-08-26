import React from 'react';
import { HOW_IT_WORKS_STEPS } from '../constants';

const HowItWorks: React.FC = () => {
  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">How It Works</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Getting your package delivered is as easy as 1-2-3.
          </p>
        </div>
        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-300 -translate-y-1/2"></div>
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div key={step.step} className="text-center bg-gray-100 px-4">
                <div className="flex items-center justify-center mb-6">
                   <div className="flex items-center justify-center w-24 h-24 bg-white rounded-full shadow-lg text-brand-blue">
                     {step.icon}
                   </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{step.step}. {step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
