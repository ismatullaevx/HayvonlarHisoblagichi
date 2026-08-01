export type Language = 'uz' | 'en' | 'ru';

export interface AnimalCategory {
  katta: number;
  kichik: number;
  priceKatta: number;
  priceKichik: number;
}

export interface Animal extends AnimalCategory {
  nameUz: string;
  nameEn: string;
  nameRu: string;
  emoji: string;
}

export interface AnimalsData {
  [key: string]: Animal;
}

export interface CalculationDetails {
  kattaCost: number;
  kichikCost: number;
  totalCost: number;
  totalCount: number;
}

export interface Calculations {
  totalAnimals: number;
  totalPrice: number;
  kattaCount: number;
  kattaPrice: number;
  kichikCount: number;
  kichikPrice: number;
  details: Record<string, CalculationDetails>;
}
