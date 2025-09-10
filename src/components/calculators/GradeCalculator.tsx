import React, { useState } from 'react';
import { GraduationCap, Calculator } from 'lucide-react';
import { useCalculation } from '../../context/CalculationContext';
import { calculatePercentage, getGradeInfo } from '../../utils/calculations';
import ResultDisplay from './ResultDisplay';

const GradeCalculator: React.FC = () => {
  const [selectedGrade, setSelectedGrade] = useState('10th');
  const [selectedBoard, setSelectedBoard] = useState('CBSE');
  const [obtainedMarks, setObtainedMarks] = useState('');
  const [totalMarks, setTotalMarks] = useState('500');
  const [result, setResult] = useState<any>(null);
  const { addCalculation } = useCalculation();

  const gradeOptions = {
    '10th': { label: '10th Class', defaultTotal: '500' },
    '12th': { label: '12th Class', defaultTotal: '500' },
    'undergraduate': { label: 'Undergraduate', defaultTotal: '1000' },
    'postgraduate': { label: 'Postgraduate', defaultTotal: '1000' },
  };

  const boardOptions = {
    'CBSE': { label: 'CBSE', passingMarks: 33 },
    'ICSE': { label: 'ICSE', passingMarks: 35 },
    'State Board': { label: 'State Board', passingMarks: 35 },
    'IB': { label: 'International Baccalaureate', passingMarks: 40 },
  };

  const handleGradeChange = (grade: string) => {
    setSelectedGrade(grade);
    setTotalMarks(gradeOptions[grade as keyof typeof gradeOptions].defaultTotal);
  };

  const calculateResult = () => {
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
    const board = boardOptions[selectedBoard as keyof typeof boardOptions];
    const passed = percentage >= board.passingMarks;

    const calculationResult = {
      type: 'grade-specific',
      grade: selectedGrade,
      board: selectedBoard,
      obtainedMarks: obtained,
      totalMarks: total,
      percentage,
      gradeInfo: grade,
      passed,
      passingMarks: board.passingMarks,
      timestamp: new Date(),
    };

    setResult(calculationResult);
    addCalculation(calculationResult);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Select Grade/Class
          </label>
          <select
            value={selectedGrade}
            onChange={(e) => handleGradeChange(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-blue-500 focus:outline-none transition-colors"
          >
            {Object.entries(gradeOptions).map(([key, option]) => (
              <option key={key} value={key}>{option.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Education Board
          </label>
          <select
            value={selectedBoard}
            onChange={(e) => setSelectedBoard(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-blue-500 focus:outline-none transition-colors"
          >
            {Object.entries(boardOptions).map(([key, option]) => (
              <option key={key} value={key}>{option.label}</option>
            ))}
          </select>
        </div>
      </div>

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
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-blue-500 focus:outline-none transition-colors text-lg"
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
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-blue-500 focus:outline-none transition-colors text-lg"
          />
        </div>
      </div>

      <button
        onClick={calculateResult}
        disabled={!obtainedMarks || !totalMarks}
        className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:from-green-700 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg"
      >
        <Calculator className="w-5 h-5" />
        Calculate {selectedGrade} Percentage
      </button>

      {result && <ResultDisplay result={result} />}

      {/* Board Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl border border-blue-200 dark:border-gray-600">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            <GraduationCap className="w-5 h-5 inline mr-2" />
            {selectedGrade} Class Information
          </h4>
          <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
            <p><span className="font-medium">Passing Marks:</span> {boardOptions[selectedBoard as keyof typeof boardOptions].passingMarks}%</p>
            <p><span className="font-medium">Board:</span> {selectedBoard}</p>
            <p><span className="font-medium">Total Marks:</span> {totalMarks}</p>
          </div>
        </div>

        <div className="p-6 bg-gradient-to-r from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl border border-green-200 dark:border-gray-600">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Grade Scale</h4>
          <div className="space-y-1 text-xs text-gray-600 dark:text-gray-300">
            <div className="flex justify-between">
              <span>A+ Grade:</span>
              <span className="font-medium">90-100%</span>
            </div>
            <div className="flex justify-between">
              <span>A Grade:</span>
              <span className="font-medium">80-89%</span>
            </div>
            <div className="flex justify-between">
              <span>B+ Grade:</span>
              <span className="font-medium">70-79%</span>
            </div>
            <div className="flex justify-between">
              <span>B Grade:</span>
              <span className="font-medium">60-69%</span>
            </div>
            <div className="flex justify-between">
              <span>C Grade:</span>
              <span className="font-medium">50-59%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GradeCalculator;