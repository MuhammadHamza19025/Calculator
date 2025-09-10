export const calculatePercentage = (obtainedMarks: number, totalMarks: number): number => {
  if (totalMarks === 0) return 0;
  return (obtainedMarks / totalMarks) * 100;
};

export const getGradeInfo = (percentage: number) => {
  if (percentage >= 95) {
    return {
      letter: 'A++',
      description: 'Outstanding',
      color: 'green',
      points: 10
    };
  } else if (percentage >= 90) {
    return {
      letter: 'A+',
      description: 'Excellent',
      color: 'green',
      points: 9
    };
  } else if (percentage >= 80) {
    return {
      letter: 'A',
      description: 'Very Good',
      color: 'blue',
      points: 8
    };
  } else if (percentage >= 70) {
    return {
      letter: 'B+',
      description: 'Good',
      color: 'blue',
      points: 7
    };
  } else if (percentage >= 60) {
    return {
      letter: 'B',
      description: 'Above Average',
      color: 'yellow',
      points: 6
    };
  } else if (percentage >= 50) {
    return {
      letter: 'C+',
      description: 'Average',
      color: 'yellow',
      points: 5
    };
  } else if (percentage >= 40) {
    return {
      letter: 'C',
      description: 'Below Average',
      color: 'orange',
      points: 4
    };
  } else if (percentage >= 33) {
    return {
      letter: 'D',
      description: 'Pass',
      color: 'orange',
      points: 3
    };
  } else {
    return {
      letter: 'F',
      description: 'Fail',
      color: 'red',
      points: 0
    };
  }
};

export const convertToGPA = (percentage: number): number => {
  if (percentage >= 95) return 10.0;
  if (percentage >= 90) return 9.0;
  if (percentage >= 80) return 8.0;
  if (percentage >= 70) return 7.0;
  if (percentage >= 60) return 6.0;
  if (percentage >= 50) return 5.0;
  if (percentage >= 40) return 4.0;
  if (percentage >= 33) return 3.0;
  return 0.0;
};

export const calculateCGPA = (percentages: number[]): number => {
  if (percentages.length === 0) return 0;
  const totalGPA = percentages.reduce((sum, percentage) => sum + convertToGPA(percentage), 0);
  return totalGPA / percentages.length;
};

export const getPerformanceLevel = (percentage: number): string => {
  if (percentage >= 90) return 'Exceptional';
  if (percentage >= 80) return 'Proficient';
  if (percentage >= 70) return 'Satisfactory';
  if (percentage >= 60) return 'Developing';
  if (percentage >= 50) return 'Beginning';
  return 'Below Basic';
};