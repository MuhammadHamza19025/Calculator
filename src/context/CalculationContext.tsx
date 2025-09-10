import React, { createContext, useContext, useState, useEffect } from 'react';

interface Calculation {
  type: string;
  timestamp: Date;
  [key: string]: any;
}

interface CalculationContextType {
  calculations: Calculation[];
  addCalculation: (calculation: Calculation) => void;
  clearHistory: () => void;
}

const CalculationContext = createContext<CalculationContextType | undefined>(undefined);

export const CalculationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [calculations, setCalculations] = useState<Calculation[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('calculation-history');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setCalculations(parsed.map((calc: any) => ({
          ...calc,
          timestamp: new Date(calc.timestamp)
        })));
      } catch (error) {
        console.error('Error loading calculation history:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('calculation-history', JSON.stringify(calculations));
  }, [calculations]);

  const addCalculation = (calculation: Calculation) => {
    setCalculations(prev => [calculation, ...prev.slice(0, 49)]); // Keep last 50 calculations
  };

  const clearHistory = () => {
    setCalculations([]);
    localStorage.removeItem('calculation-history');
  };

  return (
    <CalculationContext.Provider value={{ calculations, addCalculation, clearHistory }}>
      {children}
    </CalculationContext.Provider>
  );
};

export const useCalculation = () => {
  const context = useContext(CalculationContext);
  if (context === undefined) {
    throw new Error('useCalculation must be used within a CalculationProvider');
  }
  return context;
};