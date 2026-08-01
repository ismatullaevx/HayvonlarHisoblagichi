import { useState, useEffect } from 'react';
import { RotateCcw, Check, Globe, Plus } from 'lucide-react';

// Types
import type { Language, AnimalsData, Calculations, Animal } from './types';

// Translation JSON files
import uz from './locales/uz.json';
import en from './locales/en.json';
import ru from './locales/ru.json';

// Components
import { Header } from './components/Header';
import { AnimalCard } from './components/AnimalCard';
import { Summary } from './components/Summary';
import { AddAnimalForm } from './components/AddAnimalForm';

const translations = { uz, en, ru };

const initialAnimals: AnimalsData = {
  mol: { nameUz: "Mol", nameEn: "Cow", nameRu: "Корова", emoji: "🐄", katta: 0, kichik: 0, priceKatta: 10000, priceKichik: 8000 },
  quy: { nameUz: "Qo‘y", nameEn: "Sheep", nameRu: "Баран", emoji: "🐑", katta: 0, kichik: 0, priceKatta: 10000, priceKichik: 6000 },
  echki: { nameUz: "Echki", nameEn: "Goat", nameRu: "Коза", emoji: "🐐", katta: 0, kichik: 0, priceKatta: 10000, priceKichik: 5000 },
  ot: { nameUz: "Ot", nameEn: "Horse", nameRu: "Лошадь", emoji: "🐎", katta: 0, kichik: 0, priceKatta: 10000, priceKichik: 8000 },
};

const defaultKeys = ['mol', 'quy', 'echki', 'ot'];

function App() {
  // Navigation view state
  const [view, setView] = useState<'calculator' | 'add-animal'>('calculator');

  // Language state
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    if (saved === 'en' || saved === 'uz' || saved === 'ru') return saved;
    return 'uz';
  });

  // Main data state
  const [animals, setAnimals] = useState<AnimalsData>(() => {
    const saved = localStorage.getItem('animalsData');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const merged = { ...initialAnimals };
        
        // Load custom animals that were previously added
        for (const key in parsed) {
          if (!merged[key]) {
            merged[key] = parsed[key];
          } else {
            merged[key] = {
              ...merged[key],
              katta: typeof parsed[key].katta === 'number' ? parsed[key].katta : 0,
              kichik: typeof parsed[key].kichik === 'number' ? parsed[key].kichik : 0,
              priceKatta: typeof parsed[key].priceKatta === 'number' ? parsed[key].priceKatta : parsed[key].priceKatta || merged[key].priceKatta,
              priceKichik: typeof parsed[key].priceKichik === 'number' ? parsed[key].priceKichik : parsed[key].priceKichik || merged[key].priceKichik,
            };
          }
        }
        return merged;
      } catch (e) {
        console.error("Failed to parse animalsData from localStorage", e);
        return { ...initialAnimals };
      }
    }
    return { ...initialAnimals };
  });

  // Modal confirm state
  const [showConfirm, setShowConfirm] = useState(false);
  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync language
  useEffect(() => {
    localStorage.setItem('language', lang);
  }, [lang]);

  // Save animals data when modified
  useEffect(() => {
    localStorage.setItem('animalsData', JSON.stringify(animals));
  }, [animals]);

  // Toast handler
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Modify animal quantities
  const changeCount = (key: string, type: 'katta' | 'kichik', delta: number) => {
    setAnimals(prev => {
      const current = prev[key];
      const updatedValue = Math.max(0, current[type] + delta);
      return {
        ...prev,
        [key]: {
          ...current,
          [type]: updatedValue
        }
      };
    });
  };

  // Set prices (preset or custom input)
  const setPrice = (key: string, type: 'katta' | 'kichik', priceVal: number) => {
    setAnimals(prev => {
      const current = prev[key];
      const field = type === 'katta' ? 'priceKatta' : 'priceKichik';
      return {
        ...prev,
        [key]: {
          ...current,
          [field]: Math.max(0, priceVal)
        }
      };
    });
  };

  // Add custom animal type
  const addAnimalType = (key: string, newAnimal: Animal) => {
    setAnimals(prev => {
      // Avoid overwriting default keys with different cases/formats
      const finalKey = defaultKeys.includes(key) ? `${key}_custom` : key;
      return {
        ...prev,
        [finalKey]: newAnimal
      };
    });
    setView('calculator');
    const toastAdded = lang === 'uz' ? "Yangi hayvon turi qo'shildi!" : lang === 'ru' ? "Новый вид животного добавлен!" : "New livestock type added!";
    triggerToast(toastAdded);
  };

  // Delete custom animal type
  const deleteAnimal = (key: string) => {
    setAnimals(prev => {
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
    const toastDeleted = lang === 'uz' ? "Hayvon turi o'chirildi!" : lang === 'ru' ? "Вид животного удален!" : "Livestock type deleted!";
    triggerToast(toastDeleted);
  };

  // Clear all values
  const handleReset = () => {
    // Reset defaults, and clear custom animals quantities/prices back to default values
    setAnimals(prev => {
      const resetData: AnimalsData = {};
      for (const key in prev) {
        if (defaultKeys.includes(key)) {
          resetData[key] = { ...initialAnimals[key] };
        } else {
          resetData[key] = {
            ...prev[key],
            katta: 0,
            kichik: 0
          };
        }
      }
      return resetData;
    });
    setShowConfirm(false);
    triggerToast(translations[lang].toastCleared);
  };

  // Handle Print Action
  const handlePrint = () => {
    window.print();
  };

  // Calculations (separating Adult and Young totals)
  const calculations = Object.keys(animals).reduce((acc, key) => {
    const a = animals[key];
    const kattaCost = a.katta * a.priceKatta;
    const kichikCost = a.kichik * a.priceKichik;
    const totalCost = kattaCost + kichikCost;
    const totalCount = a.katta + a.kichik;

    acc.totalAnimals += totalCount;
    acc.totalPrice += totalCost;
    acc.kattaCount += a.katta;
    acc.kattaPrice += kattaCost;
    acc.kichikCount += a.kichik;
    acc.kichikPrice += kichikCost;

    acc.details[key] = {
      kattaCost,
      kichikCost,
      totalCost,
      totalCount
    };
    return acc;
  }, { 
    totalAnimals: 0, 
    totalPrice: 0, 
    kattaCount: 0,
    kattaPrice: 0,
    kichikCount: 0,
    kichikPrice: 0,
    details: {}
  } as Calculations);

  const t = translations[lang];

  return (
    <div className="app-container">
      {/* Settings Header Bar */}
      <div className="settings-bar">
        {view === 'calculator' && (
          <button 
            onClick={() => setView('add-animal')} 
            className="btn-primary" 
            style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', marginRight: 'auto' }}
          >
            <Plus size={14} style={{ marginRight: '4px' }} />
            {t.addTypeBtn}
          </button>
        )}
        <div className="settings-group" style={{ marginLeft: 'auto' }}>
          <Globe size={16} className="text-muted" />
          <button 
            onClick={() => setLang('uz')} 
            className={`lang-btn ${lang === 'uz' ? 'active' : ''}`}
          >
            UZ
          </button>
          <button 
            onClick={() => setLang('en')} 
            className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
          >
            EN
          </button>
          <button 
            onClick={() => setLang('ru')} 
            className={`lang-btn ${lang === 'ru' ? 'active' : ''}`}
          >
            RU
          </button>
        </div>
      </div>

      {/* Simplified Flat Header */}
      <div className="header-wrapper">
        <Header title={t.title} subtitle={t.subtitle} />
      </div>

      {/* Main Layout Grid / Create Form */}
      {view === 'add-animal' ? (
        <AddAnimalForm 
          t={t} 
          onSave={addAnimalType} 
          onCancel={() => setView('calculator')} 
        />
      ) : (
        <div className="layout-grid">
          {/* Left Side: Livestock Input Cards */}
          <main className="animals-list">
            {Object.keys(animals).map((key) => {
              const det = calculations.details[key];
              const isCustom = !defaultKeys.includes(key);
              return (
                <AnimalCard
                  key={key}
                  animalKey={key}
                  animal={animals[key]}
                  lang={lang}
                  t={t}
                  changeCount={changeCount}
                  setPrice={setPrice}
                  totalCount={det.totalCount}
                  kattaCost={det.kattaCost}
                  kichikCost={det.kichikCost}
                  totalCost={det.totalCost}
                  isCustom={isCustom}
                  onDelete={deleteAnimal}
                />
              );
            })}
          </main>

          {/* Right Side: Total Summary Sidebar Panel */}
          <Summary
            animals={animals}
            calculations={calculations}
            lang={lang}
            t={t}
            handlePrint={handlePrint}
            setShowConfirm={setShowConfirm}
          />
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="modal-backdrop" onClick={() => setShowConfirm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <RotateCcw size={18} />
              <span>{t.confirmTitle}</span>
            </div>
            <div className="modal-body">
              {t.confirmMsg}
            </div>
            <div className="modal-footer">
              <button onClick={() => setShowConfirm(false)} className="btn-secondary">
                {t.cancelBtn}
              </button>
              <button onClick={handleReset} className="btn-danger">
                {t.confirmResetBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast notifications */}
      {toastMessage && (
        <div className="toast-msg">
          <Check size={16} />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
