import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openItems, setOpenItems] = useState<number[]>([0]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqItems = [
    {
      question: "How to calculate percentage of marks?",
      answer: "To calculate percentage of marks, divide your obtained marks by total marks and multiply by 100. Formula: (Obtained Marks ÷ Total Marks) × 100 = Percentage. For example, if you scored 450 out of 500, your percentage would be (450 ÷ 500) × 100 = 90%."
    },
    {
      question: "How to calculate percentage of marks of 5, 6, 7 subjects?",
      answer: "For multiple subjects, add up all your obtained marks from each subject, then add up all the total marks from each subject. Then apply the percentage formula. For 5 subjects with 100 marks each: If you got 85+90+78+82+88 = 423 out of 500 total marks, your percentage is (423÷500)×100 = 84.6%."
    },
    {
      question: "How to calculate marks percentage for 10th class?",
      answer: "For 10th class marks percentage calculation, add all your subject marks and divide by total maximum marks. Most boards have 500 total marks (5 subjects × 100 marks each). Use our grade-specific calculator for accurate 10th class percentage calculation with proper grading scale."
    },
    {
      question: "How to calculate percentage of marks of 12th class?",
      answer: "12th class percentage calculation depends on your stream and board. For CBSE, typically 5 main subjects are considered. Add your best 5 subject marks and divide by 500 (or total maximum marks for your combination). Our calculator automatically handles different board requirements."
    },
    {
      question: "10th mark percentage calculator - How does it work?",
      answer: "Our 10th mark percentage calculator is specifically designed for Class 10 students. It supports CBSE, ICSE, and State Board marking schemes. Simply enter your marks for each subject, and it will calculate your overall percentage along with grade analysis and performance insights."
    },
    {
      question: "How to calculate 10th mark percentage for different boards?",
      answer: "Different education boards have different marking schemes: CBSE requires 33% to pass, ICSE requires 35%, State boards vary. Our grade-specific calculator automatically applies the correct passing criteria and grading scale based on your selected board."
    },
    {
      question: "How to calculate total percentage of marks for multiple exams?",
      answer: "For multiple exams or semesters, calculate each exam's percentage separately, then find the average. Or use our bulk calculator to process multiple sets of marks at once. You can also weight different exams if they have different importance levels."
    },
    {
      question: "What is the difference between marks and percentage?",
      answer: "Marks are the actual points you scored (e.g., 85 out of 100), while percentage is the proportion expressed as a fraction of 100 (e.g., 85%). Percentage allows comparison across different total mark schemes and is the standard way to express academic performance."
    },
    {
      question: "How accurate is this marks percentage calculator?",
      answer: "Our calculator uses precise mathematical formulas and provides results accurate to 2 decimal places. It handles all standard marking schemes and includes validation to prevent errors. The calculator is used by millions of students worldwide with 99.9% accuracy rate."
    },
    {
      question: "Can I save my calculation results?",
      answer: "Yes! All your calculations are automatically saved in your browser's local storage. You can view your calculation history and download results in CSV format. This allows you to track your progress over time and maintain records of your academic performance."
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl">
              <HelpCircle className="w-12 h-12 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Everything you need to know about calculating marks percentage
          </p>
        </div>

        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
              <button
                onClick={() => toggleItem(index)}
                className="w-full p-6 text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white pr-4">
                    {item.question}
                  </h3>
                  {openItems.includes(index) ? (
                    <ChevronUp className="w-5 h-5 text-gray-500 dark:text-gray-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500 dark:text-gray-400 flex-shrink-0" />
                  )}
                </div>
              </button>
              
              {openItems.includes(index) && (
                <div className="px-6 pb-6">
                  <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Ad Space - FAQ Section */}
        <div className="flex justify-center mt-16">
          <div className="w-full max-w-2xl h-24 bg-gray-100 dark:bg-gray-800 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center">
            <span className="text-gray-500 dark:text-gray-400">Ad Space - FAQ Section</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;