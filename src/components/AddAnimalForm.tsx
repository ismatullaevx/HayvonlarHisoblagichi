import React, { useState } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import type { Animal } from '../types';

interface AddAnimalFormProps {
  t: any;
  onSave: (key: string, newAnimal: Animal) => void;
  onCancel: () => void;
}

const emojiList = ['🐄', '🐑', '🐐', '🐎', '🐓', '🐫', '🐖', '🦃', '🐰', '🦆', '🐂', '🐏'];

export const AddAnimalForm: React.FC<AddAnimalFormProps> = ({
  t,
  onSave,
  onCancel
}) => {
  const [nameUz, setNameUz] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [nameRu, setNameRu] = useState('');
  const [emoji, setEmoji] = useState('🐄');
  const [priceKatta, setPriceKatta] = useState(10000);
  const [priceKichik, setPriceKichik] = useState(8000);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!nameUz.trim() || !nameEn.trim() || !nameRu.trim()) {
      setError(t.validationError);
      return;
    }

    // Generate a unique key based on english name lowercase, removing special characters
    const cleanKey = nameEn
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]/g, '_');

    const newAnimal: Animal = {
      nameUz: nameUz.trim(),
      nameEn: nameEn.trim(),
      nameRu: nameRu.trim(),
      emoji: emoji.trim() || '🐄',
      katta: 0,
      kichik: 0,
      priceKatta: Math.max(0, priceKatta),
      priceKichik: Math.max(0, priceKichik),
    };

    onSave(cleanKey, newAnimal);
  };

  return (
    <div className="glass-panel form-container">
      <div className="form-header">
        <button onClick={onCancel} className="btn-secondary btn-back-custom" aria-label="Go back">
          <ArrowLeft size={16} />
        </button>
        <h2>{t.addNewTypeTitle}</h2>
      </div>

      <form onSubmit={handleSubmit} className="animal-create-form">
        {error && <div className="form-error-msg">{error}</div>}

        {/* Translation Names */}
        <div className="form-group-row">
          <div className="form-group">
            <label className="form-label">{t.nameUzLabel} *</label>
            <input 
              type="text" 
              value={nameUz} 
              onChange={(e) => setNameUz(e.target.value)} 
              className="price-input w-full"
              placeholder="Mol, Tuya, Tovuq..."
            />
          </div>
          <div className="form-group">
            <label className="form-label">{t.nameEnLabel} *</label>
            <input 
              type="text" 
              value={nameEn} 
              onChange={(e) => setNameEn(e.target.value)} 
              className="price-input w-full"
              placeholder="Cow, Camel, Chicken..."
            />
          </div>
          <div className="form-group">
            <label className="form-label">{t.nameRuLabel} *</label>
            <input 
              type="text" 
              value={nameRu} 
              onChange={(e) => setNameRu(e.target.value)} 
              className="price-input w-full"
              placeholder="Корова, Верблюд, Курица..."
            />
          </div>
        </div>

        {/* Emoji Selector */}
        <div className="form-group">
          <label className="form-label">{t.emojiLabel}</label>
          <div className="emoji-select-section">
            <input 
              type="text" 
              value={emoji} 
              onChange={(e) => setEmoji(e.target.value)} 
              className="price-input emoji-input-field"
              maxLength={2}
            />
            <div className="emoji-grid">
              {emojiList.map((emo) => (
                <button
                  key={emo}
                  type="button"
                  onClick={() => setEmoji(emo)}
                  className={`emoji-btn ${emoji === emo ? 'active' : ''}`}
                >
                  {emo}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Default Prices */}
        <div className="form-group-row">
          <div className="form-group">
            <label className="form-label">{t.defaultKattaPriceLabel} ({t.currency})</label>
            <input 
              type="number" 
              value={priceKatta} 
              onChange={(e) => setPriceKatta(parseInt(e.target.value, 10) || 0)} 
              className="price-input w-full"
              min="0"
            />
          </div>
          <div className="form-group">
            <label className="form-label">{t.defaultKichikPriceLabel} ({t.currency})</label>
            <input 
              type="number" 
              value={priceKichik} 
              onChange={(e) => setPriceKichik(parseInt(e.target.value, 10) || 0)} 
              className="price-input w-full"
              min="0"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="form-actions">
          <button type="button" onClick={onCancel} className="btn-secondary">
            {t.cancelBtn}
          </button>
          <button type="submit" className="btn-primary">
            <Save size={16} />
            {t.saveBtn}
          </button>
        </div>
      </form>
    </div>
  );
};
