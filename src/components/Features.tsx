import React from 'react';
import { Calculator, Clock, Download, Shield, Smartphone, TrendingUp } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Calculator,
      title: 'Multiple Calculator Types',
      description: 'Basic, subject-wise, grade-specific, and bulk calculators for all your needs',
      color: 'blue'
    },
    {
      icon: Clock,
      title: 'Instant Results',
      description: 'Real-time percentage calculation as you type with immediate grade analysis',
      color: 'green'
    },
    {
      icon: Download,
      title: 'Export Results',
      description: 'Download your calculation results in CSV format for record keeping',
      color: 'purple'
    },
    {
      icon: Shield,
      title: 'Privacy Protected',
      description: 'All calculations happen locally in your browser. No data stored on servers',
      color: 'red'
    },
    {
      icon: Smartphone,
      title: 'Mobile Optimized',
      description: 'Fully responsive design that works perfectly on all devices and screen sizes',
      color: 'yellow'
    },
    {
      icon: TrendingUp,
      title: 'Grade Analysis',
      description: 'Detailed performance insights and improvement suggestions based on your results',
      color: 'indigo'
    }
  ];

  const colorClasses = {
    blue: 'text-blue-600 dark:text-blue-400',
    green: 'text-green-600 dark:text-green-400',
    purple: 'text-purple-600 dark:text-purple-400',
    red: 'text-red-600 dark:text-red-400',
    yellow: 'text-yellow-600 dark:text-yellow-400',
    indigo: 'text-indigo-600 dark:text-indigo-400'
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Why Choose Our Marks Calculator?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Advanced features and capabilities that make percentage calculation easier and more insightful
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="group p-8 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br from-${feature.color}-100 to-${feature.color}-200 dark:from-${feature.color}-900/20 dark:to-${feature.color}-800/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-7 h-7 ${colorClasses[feature.color as keyof typeof colorClasses]}`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Ad Space - Features Section */}
        <div className="flex justify-center mb-16">
          <div className="w-full max-w-4xl h-32 bg-gray-100 dark:bg-gray-800 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center">
            <span className="text-gray-500 dark:text-gray-400">Ad Space - Features Section</span>
          </div>
        </div>

        {/* Calculator Usage Statistics */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-2xl text-white p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Trusted by Students Worldwide
            </h3>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Our marks percentage calculator is used by millions of students, teachers, and parents globally
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">10M+</div>
              <div className="text-sm opacity-80">Calculations Per Month</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">50+</div>
              <div className="text-sm opacity-80">Countries</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">99.9%</div>
              <div className="text-sm opacity-80">Accuracy Rate</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">4.9/5</div>
              <div className="text-sm opacity-80">User Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;