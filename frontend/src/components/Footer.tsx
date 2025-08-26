import React from 'react';
import { NAV_LINKS, AgapeLogo } from '../constants';

const SocialIcon: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
    <a href={href} className="text-gray-400 hover:text-white transition-colors duration-300">
        <span className="sr-only">Social Media</span>
        {children}
    </a>
);


const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="md:col-span-1">
            <AgapeLogo className="h-10 text-white mb-4" />
            <p className="text-gray-400 text-sm">
              Your reliable partner for on-demand courier services.
            </p>
            <div className="flex space-x-4 mt-6">
                <SocialIcon href="#"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg></SocialIcon>
                <SocialIcon href="#"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg></SocialIcon>
                <SocialIcon href="#"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.635 7.825 6.25 9.25.463.085.632-.2.632-.446 0-.218-.008-.944-.012-1.765-2.553.555-3.095-1.096-3.095-1.096-.42-1.068-1.026-1.35-1.026-1.35-.84-.573.064-.562.064-.562.928.065 1.417.952 1.417.952.825 1.413 2.162 1.005 2.688.768.084-.598.322-1.005.586-1.235-2.052-.234-4.208-1.026-4.208-4.562 0-.998.366-1.83.95-2.455-.095-.234-.413-1.16.09-2.42 0 0 .776-.248 2.544.946.736-.204 1.524-.306 2.308-.31.784.004 1.572.106 2.308.31 1.768-1.194 2.544-.946 2.544-.946.504 1.26.185 2.186.09 2.42.585.625.95 1.457.95 2.455 0 3.548-2.158 4.328-4.218 4.555.33.286.625.858.625 1.732 0 1.25-.01 2.258-.01 2.565 0 .248.168.535.64.446C19.365 19.825 22 16.237 22 12c0-5.523-4.477-10-10-10z" clipRule="evenodd" /></svg></SocialIcon>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map(link => (
                <li key={link.label}>
                  <a href={link.href} className="text-base text-gray-400 hover:text-white transition-colors duration-300">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase">Legal</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-base text-gray-400 hover:text-white transition-colors duration-300">Privacy Policy</a></li>
              <li><a href="#" className="text-base text-gray-400 hover:text-white transition-colors duration-300">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase">Contact Us</h3>
            <ul className="mt-4 space-y-3 text-gray-400">
                <li className="flex items-start"><span className="mr-2 mt-1">📍</span> 123 Delivery Lane, Metro City, 12345</li>
                <li className="flex items-start"><span className="mr-2 mt-1">📞</span> (555) 123-4567</li>
                <li className="flex items-start"><span className="mr-2 mt-1">✉️</span> <a href="mailto:support@agapecourier.com" className="hover:text-white transition-colors">support@agapecourier.com</a></li>
            </ul>
          </div>

        </div>
        
        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Agape Courier Clone. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
