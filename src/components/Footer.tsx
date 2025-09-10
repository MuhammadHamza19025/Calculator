import React from 'react';
import { Calculator, Heart, ExternalLink } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Basic Calculator', href: '#calculator' },
    { name: 'Subject-wise Calculator', href: '#calculator' },
    { name: 'Grade Calculator', href: '#calculator' },
    { name: 'Bulk Calculator', href: '#calculator' },
  ];

  const calculatorTypes = [
    { name: '10th Class Percentage Calculator', href: '#calculator' },
    { name: '12th Class Percentage Calculator', href: '#calculator' },
    { name: 'CBSE Marks Calculator', href: '#calculator' },
    { name: 'ICSE Marks Calculator', href: '#calculator' },
  ];

  const resources = [
    { name: 'How to Calculate Percentage', href: '#faq' },
    { name: 'Grade Analysis Guide', href: '#faq' },
    { name: 'Improvement Tips', href: '#faq' },
    { name: 'Board-wise Marking Schemes', href: '#faq' },
  ];

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                <Calculator className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Marks Calculator</h3>
                <p className="text-sm text-gray-400">Calculate percentage instantly</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              The most comprehensive and user-friendly marks percentage calculator for students worldwide. 
              Calculate your exam results with precision and get detailed grade analysis.
            </p>
            <div className="flex items-center text-sm text-gray-400">
              <span>Made with</span>
              <Heart className="w-4 h-4 mx-1 text-red-500" />
              <span>for students</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Calculator Types</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-200">
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Calculator Types */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Grade Specific</h4>
            <ul className="space-y-3">
              {calculatorTypes.map((calc, index) => (
                <li key={index}>
                  <a
                    href={calc.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-200">
                      {calc.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Resources</h4>
            <ul className="space-y-3">
              {resources.map((resource, index) => (
                <li key={index}>
                  <a
                    href={resource.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-200">
                      {resource.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-gray-400">
                © {currentYear} Marks Percentage Calculator. All rights reserved.
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Free online tool for calculating exam marks percentage and grade analysis
              </p>
            </div>
            
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;