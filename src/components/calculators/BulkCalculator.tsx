import React, { useState } from 'react';
import { Upload, Download, Calculator, FileText } from 'lucide-react';
import { useCalculation } from '../../context/CalculationContext';
import { calculatePercentage, getGradeInfo } from '../../utils/calculations';

const BulkCalculator: React.FC = () => {
  const [textInput, setTextInput] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const { addCalculation } = useCalculation();

  const processBulkData = () => {
    const lines = textInput.trim().split('\n').filter(line => line.trim());
    const processedResults: any[] = [];

    lines.forEach((line, index) => {
      const parts = line.split(',').map(part => part.trim());
      
      if (parts.length >= 2) {
        const obtained = parseFloat(parts[0]);
        const total = parseFloat(parts[1]);
        const name = parts[2] || `Student ${index + 1}`;

        if (!isNaN(obtained) && !isNaN(total) && total > 0 && obtained >= 0 && obtained <= total) {
          const percentage = calculatePercentage(obtained, total);
          const grade = getGradeInfo(percentage);
          
          processedResults.push({
            name,
            obtainedMarks: obtained,
            totalMarks: total,
            percentage,
            grade,
            row: index + 1,
          });
        }
      }
    });

    if (processedResults.length === 0) {
      alert('No valid data found. Please check your input format.');
      return;
    }

    setResults(processedResults);
    
    // Add to calculation history
    const bulkCalculation = {
      type: 'bulk',
      results: processedResults,
      totalCalculations: processedResults.length,
      timestamp: new Date(),
    };
    
    addCalculation(bulkCalculation);
  };

  const downloadResults = () => {
    if (results.length === 0) return;

    const csvContent = [
      'Name,Obtained Marks,Total Marks,Percentage,Grade',
      ...results.map(result => 
        `${result.name},${result.obtainedMarks},${result.totalMarks},${result.percentage.toFixed(2)}%,${result.grade.letter}`
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `marks-percentage-results-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const sampleData = `450,500,John Doe
380,500,Jane Smith
420,500,Mike Johnson
475,500,Sarah Wilson`;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Bulk Marks Percentage Calculator
        </h3>
        <p className="text-gray-600 dark:text-gray-300">
          Calculate percentages for multiple students at once
        </p>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-200 dark:border-blue-800">
        <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Input Format</h4>
        <p className="text-sm text-blue-800 dark:text-blue-200 mb-2">
          Enter one line per student: <code className="bg-blue-100 dark:bg-blue-800 px-2 py-1 rounded">obtained_marks, total_marks, student_name</code>
        </p>
        <p className="text-xs text-blue-700 dark:text-blue-300">
          Example: 450,500,John Doe
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          Bulk Data Input
        </label>
        <textarea
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          placeholder={`Enter data in format: obtained_marks, total_marks, student_name\n\nExample:\n${sampleData}`}
          rows={8}
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-blue-500 focus:outline-none transition-colors font-mono text-sm"
        />
      </div>

      <div className="flex flex-wrap gap-4">
        <button
          onClick={processBulkData}
          disabled={!textInput.trim()}
          className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 shadow-lg"
        >
          <Calculator className="w-5 h-5" />
          Calculate All
        </button>

        <button
          onClick={() => setTextInput(sampleData)}
          className="flex items-center gap-2 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          <FileText className="w-4 h-4" />
          Load Sample Data
        </button>

        {results.length > 0 && (
          <button
            onClick={downloadResults}
            className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download CSV
          </button>
        )}
      </div>

      {results.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
              Results ({results.length} students)
            </h4>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Student Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Marks
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Percentage
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Grade
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {results.map((result, index) => (
                  <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                      {result.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                      {result.obtainedMarks}/{result.totalMarks}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-lg font-bold ${
                        result.percentage >= 90 ? 'text-green-600' :
                        result.percentage >= 75 ? 'text-blue-600' :
                        result.percentage >= 60 ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {result.percentage.toFixed(2)}%
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${
                        result.grade.color === 'green' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                        result.grade.color === 'blue' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400' :
                        result.grade.color === 'yellow' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                        'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                      }`}>
                        {result.grade.letter}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default BulkCalculator;