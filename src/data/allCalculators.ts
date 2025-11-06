import { Calculator } from '../types/calculator';

// Import calculator categories
import { mathematicsCalculators } from './mathematicsCalculators';
import { physicsCalculators } from './physicsCalculators';
import chemistryCalculators from './chemistryCalculators';
import algebraCalculators from './algebraCalculators';
import geometryCalculators from './geometryCalculators';
import trigonometryCalculators from './trigonometryCalculators';
import calculusCalculators from './calculusCalculators';
import statisticsCalculators from './statisticsCalculators';
import financeCalculators from './financeCalculators';
import conversionCalculators from './conversionCalculators';
import engineeringCalculators from './engineeringCalculators';
import computerScienceCalculators from './computerScienceCalculators';
import healthFitnessCalculators from './healthFitnessCalculators';

// Consolidate all calculators (using actual defined calculators)
export const allCalculators: Calculator[] = [
  ...mathematicsCalculators,
  ...physicsCalculators,
  ...chemistryCalculators,
  ...algebraCalculators,
  ...geometryCalculators,
  ...trigonometryCalculators,
  ...calculusCalculators,
  ...statisticsCalculators,
  ...financeCalculators,
  ...conversionCalculators,
  ...engineeringCalculators,
  ...computerScienceCalculators,
  ...healthFitnessCalculators
];

// Export calculator categories for navigation
export const calculatorCategories = [
  {
    id: 'Mathematics',
    name: 'Matematik',
    description: 'Temel ve ileri matematik hesaplamaları',
    count: mathematicsCalculators.length,
    color: 'bg-blue-600'
  },
  {
    id: 'Physics',
    name: 'Fizik', 
    description: 'Fizik formülleri ve hesaplamaları',
    count: physicsCalculators.length,
    color: 'bg-purple-600'
  },
  {
    id: 'Chemistry',
    name: 'Kimya',
    description: 'Kimyasal hesaplamalar ve analiz',
    count: chemistryCalculators.length,
    color: 'bg-green-600'
  },
  {
    id: 'Algebra',
    name: 'Cebir',
    description: 'Cebirsel işlemler ve denklemler',
    count: algebraCalculators.length,
    color: 'bg-red-600'
  },
  {
    id: 'Geometry',
    name: 'Geometri',
    description: 'Geometrik hesaplamalar ve ölçümler',
    count: geometryCalculators.length,
    color: 'bg-yellow-600'
  },
  {
    id: 'Trigonometry',
    name: 'Trigonometri',
    description: 'Trigonometrik fonksiyonlar ve kimlikler',
    count: trigonometryCalculators.length,
    color: 'bg-pink-600'
  },
  {
    id: 'Calculus',
    name: 'Kalkülüs',
    description: 'Diferansiyel ve integral kalkülüs',
    count: calculusCalculators.length,
    color: 'bg-indigo-600'
  },
  {
    id: 'Statistics',
    name: 'İstatistik',
    description: 'İstatistiksel analiz ve olasılık',
    count: statisticsCalculators.length,
    color: 'bg-teal-600'
  },
  {
    id: 'Finance',
    name: 'Finans',
    description: 'Finansal hesaplamalar ve planlama',
    count: financeCalculators.length,
    color: 'bg-emerald-600'
  },
  {
    id: 'Conversion',
    name: 'Dönüşüm',
    description: 'Birim dönüşümleri ve ölçümler',
    count: conversionCalculators.length,
    color: 'bg-orange-600'
  },
  {
    id: 'Engineering',
    name: 'Mühendislik',
    description: 'Mühendislik hesaplamaları ve tasarım',
    count: engineeringCalculators.length,
    color: 'bg-gray-600'
  },
  {
    id: 'Computer Science',
    name: 'Bilgisayar Bilimi',
    description: 'BB algoritmaları ve analiz',
    count: computerScienceCalculators.length,
    color: 'bg-cyan-600'
  },
  {
    id: 'Health/Fitness',
    name: 'Sağlık/Fitness',
    description: 'Sağlık ve fitness metrikleri',
    count: healthFitnessCalculators.length,
    color: 'bg-rose-600'
  }
];

// Utility functions
export const getCalculatorsByCategory = (category: string): Calculator[] => {
  return allCalculators.filter(calc => calc.category === category);
};

export const searchCalculators = (query: string): Calculator[] => {
  const searchTerm = query.toLowerCase().trim();
  if (!searchTerm) return allCalculators;
  
  return allCalculators.filter(calc => 
    calc.title.toLowerCase().includes(searchTerm) ||
    calc.description.toLowerCase().includes(searchTerm) ||
    calc.tags?.some(tag => tag.toLowerCase().includes(searchTerm)) ||
    calc.category.toLowerCase().includes(searchTerm)
  );
};

export const getCalculatorById = (id: string): Calculator | undefined => {
  return allCalculators.find(calc => calc.id === id);
};

export default allCalculators;