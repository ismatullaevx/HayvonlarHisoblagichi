import React from 'react';
import { Plus, Minus, ChevronDown, Trash2 } from 'lucide-react';
import type { Animal, Language } from '../types';

interface AnimalCardProps {
  animalKey: string;
  animal: Animal;
  lang: Language;
  t: any;
  changeCount: (key: string, type: 'katta' | 'kichik', delta: number) => void;
  setPrice: (key: string, type: 'katta' | 'kichik', priceVal: number) => void;
  totalCount: number;
  kattaCost: number;
  kichikCost: number;
  totalCost: number;
  isCustom?: boolean;
  onDelete?: (key: string) => void;
}

const pricePresets = [10000, 15000, 20000, 25000, 30000, 35000, 40000, 100000, 500000, 1000000, 2000000, 5000000];

export const AnimalCard: React.FC<AnimalCardProps> = ({
  animalKey,
  animal,
  lang,
  t,
  changeCount,
  setPrice,
  totalCount,
  kattaCost,
  kichikCost,
  totalCost,
  isCustom,
  onDelete
}) => {
  const name = lang === 'uz' ? animal.nameUz : lang === 'ru' ? animal.nameRu : animal.nameEn;

  return (
    <section className="glass-panel animal-card">
      <div className="animal-card-header">
        <div className="animal-title-wrapper">
          <span className="animal-icon-container">
            {animal.emoji}
          </span>
          <h2 className="animal-title">{name}</h2>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="animal-badge">
            {totalCount} {t.dona}
          </span>
          {isCustom && onDelete && (
            <button 
              onClick={() => onDelete(animalKey)} 
              className="btn-delete-card"
              aria-label="Delete animal type"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Katta (Adult) Category */}
      <div className="category-row">
        <div className="category-header">
          <span className="category-label">{t.kattaLabel}</span>
          <div className="counter-control">
            <button 
              onClick={() => changeCount(animalKey, 'katta', -1)} 
              className="btn-icon-adjust btn-minus"
              aria-label="Decrease adult"
            >
              <Minus size={16} />
            </button>
            <span className="counter-value">{animal.katta}</span>
            <button 
              onClick={() => changeCount(animalKey, 'katta', 1)} 
              className="btn-icon-adjust btn-plus"
              aria-label="Increase adult"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        <div className="price-select-row">
          <div className="price-select-wrapper">
            <select
              value={pricePresets.includes(animal.priceKatta) ? animal.priceKatta : 'custom'}
              onChange={(e) => {
                const val = e.target.value;
                if (val !== 'custom') {
                  setPrice(animalKey, 'katta', parseInt(val, 10));
                }
              }}
              className="custom-select"
            >
              {pricePresets.map((preset) => (
                <option key={preset} value={preset}>
                  {preset.toLocaleString()} {t.currency}
                </option>
              ))}
              <option value="custom">Custom...</option>
            </select>
            <ChevronDown size={14} className="select-arrow" />
          </div>
          <input 
            type="number"
            value={animal.priceKatta || ''}
            placeholder={t.priceLabel}
            onChange={(e) => setPrice(animalKey, 'katta', parseInt(e.target.value, 10) || 0)}
            className="price-input"
          />
        </div>

        <div className="category-subtotal">
          <span>{t.kattaSubtotal}:</span>
          <b>{kattaCost.toLocaleString()} {t.currency}</b>
        </div>
      </div>

      {/* Kichik (Young) Category */}
      <div className="category-row">
        <div className="category-header">
          <span className="category-label">{t.kichikLabel}</span>
          <div className="counter-control">
            <button 
              onClick={() => changeCount(animalKey, 'kichik', -1)} 
              className="btn-icon-adjust btn-minus"
              aria-label="Decrease young"
            >
              <Minus size={16} />
            </button>
            <span className="counter-value">{animal.kichik}</span>
            <button 
              onClick={() => changeCount(animalKey, 'kichik', 1)} 
              className="btn-icon-adjust btn-plus"
              aria-label="Increase young"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        <div className="price-select-row">
          <div className="price-select-wrapper">
            <select
              value={pricePresets.includes(animal.priceKichik) ? animal.priceKichik : 'custom'}
              onChange={(e) => {
                const val = e.target.value;
                if (val !== 'custom') {
                  setPrice(animalKey, 'kichik', parseInt(val, 10));
                }
              }}
              className="custom-select"
            >
              {pricePresets.map((preset) => (
                <option key={preset} value={preset}>
                  {preset.toLocaleString()} {t.currency}
                </option>
              ))}
              <option value="custom">Custom...</option>
            </select>
            <ChevronDown size={14} className="select-arrow" />
          </div>
          <input 
            type="number"
            value={animal.priceKichik || ''}
            placeholder={t.priceLabel}
            onChange={(e) => setPrice(animalKey, 'kichik', parseInt(e.target.value, 10) || 0)}
            className="price-input"
          />
        </div>

        <div className="category-subtotal">
          <span>{t.kichikSubtotal}:</span>
          <b>{kichikCost.toLocaleString()} {t.currency}</b>
        </div>
      </div>

      <div className="card-footer-total">
        <span>{t.combinedTotal}:</span>
        <span className="total-accent">
          {totalCost.toLocaleString()} {t.currency}
        </span>
      </div>
    </section>
  );
};
