import React from 'react';
import { Award, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

interface ResultDisplayProps {
  result: any;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  if (!result) return null;

  const getPerformanceMessage = (percentage: number) => {
    if (percentage >= 95) return "Outstanding performance! Excellent work!";
    if (percentage >= 90) return "Exceptional performance! Keep it up!";
    if (percentage >= 80) return "Great job! Very good performance!";
    if (percentage >= 70) return "Good work! Room for improvement.";
    if (percentage >= 60) return "Satisfactory performance. Keep working hard!";
    if (percentage >= 50) return "Average performance. More effort needed.";
    return "Below average. Focus on improvement.";
  };

  const getImprovementTips = (percentage: number) => {
    if (percentage < 60) {
      return [
        "Create a structured study schedule",
        "Focus on understanding concepts rather than memorizing",
        "Practice more sample papers and previous year questions",
        "Seek help from teachers or tutors for difficult topics"
      ];
    } else if (percentage < 80) {
      return [
        "Analyze your weak subjects and focus more time on them",
        "Practice time management during exams",
        "Review and revise regularly",
        "Take mock tests to improve performance"
      ];
    } else {
      return [
        "Maintain your excellent study habits",
        "Help other students to reinforce your knowledge",
        "Challenge yourself with advanced topics",
        "Consider participating in academic competitions"
      ];
    }
  };

  return (
    <div className="mt-8 space-y-6">
      {/* Main Result Card */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-2xl text-white p-8">
        <div className="text-center">
          <div className="mb-4">
            <Award className="w-16 h-16 mx-auto mb-4 opacity-90" />
          </div>
          <div className="text-6xl font-bold mb-2">
            {(result.percentage || result.overallPercentage)?.toFixed(2)}%
          </div>
          <div className="text-xl opacity-90 mb-4">
            {result.gradeInfo?.letter || result.overallGrade?.letter} Grade - {result.gradeInfo?.description || result.overallGrade?.description}
          </div>
          <div className="text-lg opacity-80">
            {result.obtainedMarks || result.totalObtained}/{result.totalMarks || result.totalMax} Marks
          </div>
        </div>
      </div>

      {/* Detailed Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            Performance Analysis
          </h4>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            {getPerformanceMessage(result.percentage || result.overallPercentage)}
          </p>
          
          {result.passed !== undefined && (
            <div className={`flex items-center gap-2 p-3 rounded-lg ${
              result.passed 
                ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-400' 
                : 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-400'
            }`}>
              {result.passed ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <AlertCircle className="w-5 h-5" />
              )}
              <span className="font-medium">
                {result.passed ? 'Passed' : 'Failed'} - Minimum required: {result.passingMarks}%
              </span>
            </div>
          )}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Improvement Tips
          </h4>
          <ul className="space-y-2">
            {getImprovementTips(result.percentage || result.overallPercentage).map((tip, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Subject-wise breakdown if available */}
      {result.subjects && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
              Subject-wise Breakdown
            </h4>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {result.subjects.map((subject: any, index: number) => (
                <div key={index} className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">{subject.name}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      {subject.obtained}/{subject.total}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      {subject.percentage.toFixed(1)}%
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      {subject.grade.letter}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultDisplay;