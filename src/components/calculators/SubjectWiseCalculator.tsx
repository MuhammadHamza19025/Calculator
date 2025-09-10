import React, { useState } from 'react';
import { Plus, Trash2, Calculator, Download } from 'lucide-react';
import { useCalculation } from '../../context/CalculationContext';
import { calculatePercentage, getGradeInfo } from '../../utils/calculations';
import ResultDisplay from './ResultDisplay';

interface Subject {
  id: string;
  name: string;
  obtained: string;
  total: string;
}

const SubjectWiseCalculator: React.FC = () => {
  const [subjects, setSubjects] = useState<Subject[]>([
    { id: '1', name: 'Mathematics', obtained: '', total: '100' },
    { id: '2', name: 'Science', obtained: '', total: '100' },
    { id: '3', name: 'English', obtained: '', total: '100' },
    { id: '4', name: 'Social Studies', obtained: '', total: '100' },
    { id: '5', name: 'Hindi', obtained: '', total: '100' },
  ]);
  const [result, setResult] = useState<any>(null);
  const { addCalculation } = useCalculation();

  const addSubject = () => {
    const newSubject: Subject = {
      id: Date.now().toString(),
      name: `Subject ${subjects.length + 1}`,
      obtained: '',
      total: '100',
    };
    setSubjects([...subjects, newSubject]);
  };

  const removeSubject = (id: string) => {
    if (subjects.length > 1) {
      setSubjects(subjects.filter(subject => subject.id !== id));
    }
  };

  const updateSubject = (id: string, field: keyof Subject, value: string) => {
    setSubjects(subjects.map(subject => 
      subject.id === id ? { ...subject, [field]: value } : subject
    ));
  };

  const calculateTotal = () => {
    let totalObtained = 0;
    let totalMax = 0;
    let validSubjects = 0;

    const subjectResults = subjects.map(subject => {
      const obtained = parseFloat(subject.obtained);
      const total = parseFloat(subject.total);
      
      if (!isNaN(obtained) && !isNaN(total) && total > 0) {
        totalObtained += obtained;
        totalMax += total;
        validSubjects++;
        return {
          ...subject,
          percentage: calculatePercentage(obtained, total),
          grade: getGradeInfo(calculatePercentage(obtained, total)),
        };
      }
      return null;
    }).filter(Boolean);

    if (validSubjects === 0) {
      alert('Please enter valid marks for at least one subject');
      return;
    }

    const overallPercentage = calculatePercentage(totalObtained, totalMax);
    const overallGrade = getGradeInfo(overallPercentage);

    const calculationResult = {
      type: 'subject-wise',
      subjects: subjectResults,
      totalObtained,
      totalMax,
      overallPercentage,
      overallGrade,
      timestamp: new Date(),
    };

    setResult(calculationResult);
    addCalculation(calculationResult);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
          Subject-wise Marks Calculator
        </h3>
        <button
          onClick={addSubject}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Subject
        </button>
      </div>

      <div className="space-y-4">
        {subjects.map((subject, index) => (
          <div key={subject.id} className="grid grid-cols-1 md:grid-cols-5 gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
            <div>
              <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                Subject Name
              </label>
              <input
                type="text"
                value={subject.name}
                onChange={(e) => updateSubject(subject.id, 'name', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-blue-500 focus:outline-none"
              />
            </div>
            
            <div>
              <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                Obtained Marks
              </label>
              <input
                type="number"
                value={subject.obtained}
                onChange={(e) => updateSubject(subject.id, 'obtained', e.target.value)}
                placeholder="0"
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-blue-500 focus:outline-none"
              />
            </div>
            
            <div>
              <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                Total Marks
              </label>
              <input
                type="number"
                value={subject.total}
                onChange={(e) => updateSubject(subject.id, 'total', e.target.value)}
                placeholder="100"
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-blue-500 focus:outline-none"
              />
            </div>
            
            <div className="flex items-end">
              {subject.obtained && subject.total && (
                <div className="text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Percentage:</span>
                  <div className="font-bold text-lg text-blue-600 dark:text-blue-400">
                    {calculatePercentage(parseFloat(subject.obtained), parseFloat(subject.total)).toFixed(2)}%
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex items-end">
              <button
                onClick={() => removeSubject(subject.id)}
                disabled={subjects.length <= 1}
                className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                title="Remove subject"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-4">
        <button
          onClick={calculateTotal}
          className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg"
        >
          <Calculator className="w-5 h-5" />
          Calculate Total Percentage
        </button>
      </div>

      {result && <ResultDisplay result={result} />}
      
      {/* Common Subject Presets */}
      <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl border border-green-200 dark:border-gray-600">
        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Popular Subject Combinations</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h5 className="font-medium text-gray-800 dark:text-gray-200 mb-2">10th Class CBSE (5 Subjects)</h5>
            <p className="text-sm text-gray-600 dark:text-gray-300">Math, Science, English, Social Studies, Hindi</p>
          </div>
          <div>
            <h5 className="font-medium text-gray-800 dark:text-gray-200 mb-2">12th Class Science (6 Subjects)</h5>
            <p className="text-sm text-gray-600 dark:text-gray-300">Physics, Chemistry, Math, Biology, English, Optional</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubjectWiseCalculator;