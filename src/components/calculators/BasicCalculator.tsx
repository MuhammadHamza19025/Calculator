import React, { useState, useEffect } from 'react';
import { Calculator, Download, History } from 'lucide-react';
import { useCalculation } from '../../context/CalculationContext';
import { calculatePercentage, getGradeInfo } from '../../utils/calculations';
import ResultDisplay from './ResultDisplay';

const BasicCalculator: React.FC = () => {
  const [obtainedMarks, setObtainedMarks] = useState('');
  const [totalMarks, setTotalMarks] = useState('');
  const [result, setResult] = useState<any>(null);
  const { addCalculation } = useCalculation();

  const handleCalculate = () => {
    const obtained = parseFloat(obtainedMarks);
    const total = parseFloat(totalMarks);

    if (isNaN(obtained) || isNaN(total) || total <= 0 || obtained < 0) {
      alert('Please enter valid marks');
      return;
    }

    if (obtained > total) {
      alert('Obtained marks cannot be greater than total marks');
      return;
    }

    const percentage = calculatePercentage(obtained, total);
    const grade = getGradeInfo(percentage);
    
    const calculationResult = {
      type: 'basic',
      obtainedMarks: obtained,
      totalMarks: total,
      percentage,
      grade,
      timestamp: new Date(),
    };

    setResult(calculationResult);
    addCalculation(calculationResult);
  };

  const handleReset = () => {
    setObtainedMarks('');
    setTotalMarks('');
    setResult(null);
  };

  useEffect(() => {
    if (obtainedMarks && totalMarks) {
      const obtained = parseFloat(obtainedMarks);
      const total = parseFloat(totalMarks);
      if (!isNaN(obtained) && !isNaN(total) && total > 0 && obtained <= total) {
        handleCalculate();
      }
    }
  }, [obtainedMarks, totalMarks]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Obtained Marks
          </label>
          <input
            type="number"
            value={obtainedMarks}
            onChange={(e) => setObtainedMarks(e.target.value)}
            placeholder="Enter marks obtained"
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-blue-500 dark:focus:border-blue-400 focus:outline-none transition-colors text-lg"
          />
        </div>
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Total Marks
          </label>
          <input
            type="number"
            value={totalMarks}
            onChange={(e) => setTotalMarks(e.target.value)}
            placeholder="Enter total marks"
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-blue-500 dark:focus:border-blue-400 focus:outline-none transition-colors text-lg"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <button
          onClick={handleCalculate}
          disabled={!obtainedMarks || !totalMarks}
          className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg"
        >
          <Calculator className="w-5 h-5" />
          Calculate Percentage
        </button>
        
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          Reset
        </button>
      </div>

      {result && <ResultDisplay result={result} />}

      {/* Usage Examples */}
      <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl border border-blue-200 dark:border-gray-600">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">How to Use Basic Calculator</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-300">
          <div>
            <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-2">Example 1: 10th Class Marks</h4>
            <p>Obtained: 450, Total: 500<br />Result: 90% (A+ Grade)</p>
          </div>
          <div>
            <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-2">Example 2: 12th Class Marks</h4>
            <p>Obtained: 480, Total: 600<br />Result: 80% (A Grade)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BasicCalculator;