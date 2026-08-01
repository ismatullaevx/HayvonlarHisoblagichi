import React from 'react';
import { Activity, DollarSign, TrendingUp, Printer, Trash2 } from 'lucide-react';
import type { AnimalsData, Calculations, Language } from '../types';

interface SummaryProps {
  animals: AnimalsData;
  calculations: Calculations;
  lang: Language;
  t: any;
  handlePrint: () => void;
  setShowConfirm: (show: boolean) => void;
}

export const Summary: React.FC<SummaryProps> = ({
  animals,
  calculations,
  lang,
  t,
  handlePrint,
  setShowConfirm
}) => {
  const averagePrice = calculations.totalAnimals > 0 
    ? Math.round(calculations.totalPrice / calculations.totalAnimals) 
    : 0;

  return (
    <aside className="glass-panel summary-panel">
      <h3 className="summary-title">{t.totalPrice}</h3>

      <div className="stat-group">
        {/* Katta (Adult) Section */}
        <div className="stat-section">
          <h4 className="stat-section-title">{t.kattaSectionTitle}</h4>
          <div className="stat-grid-2">
            <div className="stat-card">
              <div className="stat-icon-wrapper accent-katta">
                <Activity size={18} />
              </div>
              <div className="stat-content">
                <span className="stat-label">{t.totalAnimals}</span>
                <span className="stat-value">{calculations.kattaCount} {t.dona}</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-wrapper accent-katta">
                <DollarSign size={18} />
              </div>
              <div className="stat-content">
                <span className="stat-label">{t.totalPrice}</span>
                <span className="stat-value">{calculations.kattaPrice.toLocaleString()} {t.currency}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Kichik (Young) Section */}
        <div className="stat-section">
          <h4 className="stat-section-title">{t.kichikSectionTitle}</h4>
          <div className="stat-grid-2">
            <div className="stat-card">
              <div className="stat-icon-wrapper accent-kichik">
                <Activity size={18} />
              </div>
              <div className="stat-content">
                <span className="stat-label">{t.totalAnimals}</span>
                <span className="stat-value">{calculations.kichikCount} {t.dona}</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-wrapper accent-kichik">
                <DollarSign size={18} />
              </div>
              <div className="stat-content">
                <span className="stat-label">{t.totalPrice}</span>
                <span className="stat-value">{calculations.kichikPrice.toLocaleString()} {t.currency}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Grand Total Section */}
        <div className="stat-section border-top">
          <h4 className="stat-section-title">{t.grandSectionTitle}</h4>
          <div className="stat-card">
            <div className="stat-icon-wrapper accent-grand">
              <Activity size={18} />
            </div>
            <div className="stat-content">
              <span className="stat-label">{t.totalAnimals}</span>
              <span className="stat-value">{calculations.totalAnimals} {t.dona}</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrapper accent-grand">
              <DollarSign size={18} />
            </div>
            <div className="stat-content">
              <span className="stat-label">{t.totalPrice}</span>
              <span className="stat-value">{calculations.totalPrice.toLocaleString()} {t.currency}</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrapper accent-grand">
              <TrendingUp size={18} />
            </div>
            <div className="stat-content">
              <span className="stat-label">{t.averagePrice}</span>
              <span className="stat-value">{averagePrice.toLocaleString()} {t.currency}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Breakdown Chart: Count */}
      {calculations.totalAnimals > 0 && (
        <div className="breakdown-section">
          <h4 className="breakdown-title">{t.breakdownCount}</h4>
          {Object.keys(animals).map((key) => {
            const a = animals[key];
            const count = calculations.details[key].totalCount;
            const percentage = calculations.totalAnimals > 0 ? (count / calculations.totalAnimals) * 100 : 0;
            const name = lang === 'uz' ? a.nameUz : lang === 'ru' ? a.nameRu : a.nameEn;

            if (count === 0) return null;

            return (
              <div key={key} className="breakdown-item">
                <div className="breakdown-info">
                  <span className="breakdown-name">{a.emoji} {name}</span>
                  <span className="breakdown-value">
                    {count} {t.dona} ({percentage.toFixed(1)}%)
                  </span>
                </div>
                <div className="progress-bar-container">
                  <div 
                    className="progress-bar-fill fill-count" 
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Breakdown Chart: Value */}
      {calculations.totalPrice > 0 && (
        <div className="breakdown-section">
          <h4 className="breakdown-title">{t.breakdownValue}</h4>
          {Object.keys(animals).map((key) => {
            const a = animals[key];
            const cost = calculations.details[key].totalCost;
            const percentage = calculations.totalPrice > 0 ? (cost / calculations.totalPrice) * 100 : 0;
            const name = lang === 'uz' ? a.nameUz : lang === 'ru' ? a.nameRu : a.nameEn;

            if (cost === 0) return null;

            return (
              <div key={key} className="breakdown-item">
                <div className="breakdown-info">
                  <span className="breakdown-name">{a.emoji} {name}</span>
                  <span className="breakdown-value">
                    {cost.toLocaleString()} {t.currency} ({percentage.toFixed(1)}%)
                  </span>
                </div>
                <div className="progress-bar-container">
                  <div 
                    className="progress-bar-fill fill-value" 
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Actions */}
      <div className="action-buttons-group">
        <button onClick={handlePrint} className="btn-primary w-full">
          <Printer size={18} />
          {t.printBtn}
        </button>
        <button onClick={() => setShowConfirm(true)} className="btn-danger w-full">
          <Trash2 size={18} />
          {t.resetBtn}
        </button>
      </div>
    </aside>
  );
};
