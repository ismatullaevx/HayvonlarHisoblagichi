# 🐄 Livestock Price Calculator (Hayvonlar Hisoblagichi)

A modern, fast, and responsive web application designed for estimating livestock values. The application provides an intuitive user interface to list, edit, count, and sum values for various animal categories (like Cows, Sheep, Goats, and Horses) categorized into adult and young animals. It is fully translated into Uzbek, English, and Russian and supports custom animal creation, data persistence, and printable invoice sheets.

---

## ✨ Features

- **🌐 Multi-Language Support**: Complete translations for English (`EN`), Uzbek (`UZ`), and Russian (`RU`), switchable on-the-fly.
- **🐐 Categorized Estimation**: Set counts and unit prices separately for **Adult / Large** (`Katta`) and **Young / Small** (`Kichik`) livestock categories.
- **➕ Custom Livestock Types**: Add custom animal entries with localized names, custom emoji indicators, and default pricing.
- **🗑️ Livestock Management**: Remove custom livestock records with a single click.
- **💾 LocalStorage Persistence**: Saves your quantities, prices, added animals, and language settings automatically, so no data is lost on page refresh.
- **📊 Interactive Financial Dashboard**:
  - Live counts of total livestock.
  - Calculated grand totals (overall value).
  - Calculated average price per animal.
  - Interactive Quantity Breakdown & Financial Distribution charts (visualizing adult vs young metrics).
- **🖨️ Print-Ready Invoices**: Customized print styles via `@media print` CSS rules, letting you print clean invoices directly from the browser.
- **🎨 Premium Dark Theme**: Clean, responsive layout using modern CSS variables, glassmorphism-inspired container panels, and intuitive [Lucide React](https://lucide.dev) iconography.

---

## 🛠️ Technology Stack

- **Framework**: [React 19](https://react.dev/) with [Vite](https://vite.dev/) (fast dev startup and hot module replacement)
- **Language**: [TypeScript](https://www.typescriptlang.org/) for complete type safety
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Vanilla CSS with a customized dark-mode design system
- **Linting**: [Oxlint](https://oxc.rs/) for blazing-fast code analysis

---

## 📁 Project Structure

Here is a breakdown of the key files in this project:

- [package.json](file:///d:/Projects/animal-price-calculator/package.json): Lists application metadata, commands, dependencies, and devDependencies.
- [vite.config.ts](file:///d:/Projects/animal-price-calculator/vite.config.ts): Configuration for Vite bundler, utilizing the Vite React plugin.
- [index.html](file:///d:/Projects/animal-price-calculator/index.html): HTML entry point containing meta viewport tags, custom font preconnects, and app roots.
- **`src/`**
  - [src/main.tsx](file:///d:/Projects/animal-price-calculator/src/main.tsx): The React entry point which mounts the application.
  - [src/index.css](file:///d:/Projects/animal-price-calculator/src/index.css): The central design system containing color variables, base layouts, typography, modal styling, form inputs, toasts, and print overrides.
  - [src/App.tsx](file:///d:/Projects/animal-price-calculator/src/App.tsx): Core container orchestration managing local storage synchronization, calculation states, language settings, and general page flows.
  - **`src/types/`**
    - [types/index.ts](file:///d:/Projects/animal-price-calculator/src/types/index.ts): TypeScript interface declarations for application entities such as `Animal`, `Calculations`, `Language`, and `CalculationDetails`.
  - **`src/locales/`**
    - [locales/en.json](file:///d:/Projects/animal-price-calculator/src/locales/en.json): Translation tokens for the English UI.
    - [locales/uz.json](file:///d:/Projects/animal-price-calculator/src/locales/uz.json): Translation tokens for the Uzbek UI.
    - [locales/ru.json](file:///d:/Projects/animal-price-calculator/src/locales/ru.json): Translation tokens for the Russian UI.
  - **`src/components/`**
    - [components/Header.tsx](file:///d:/Projects/animal-price-calculator/src/components/Header.tsx): The simplified title banner.
    - [components/AnimalCard.tsx](file:///d:/Projects/animal-price-calculator/src/components/AnimalCard.tsx): Displays individual animal status, including counts adjustments, custom price entry, and subtotals.
    - [components/Summary.tsx](file:///d:/Projects/animal-price-calculator/src/components/Summary.tsx): The summary side panel showing global indicators, totals, and buttons to reset or print invoices.
    - [components/AddAnimalForm.tsx](file:///d:/Projects/animal-price-calculator/src/components/AddAnimalForm.tsx): The UI view allowing users to create custom livestock listings.

---

## 🚀 Getting Started

### 📋 Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### ⚙️ Installation

Clone the repository and install the npm dependencies:

```bash
# Install package dependencies
npm install
```

### 💻 Running Locally

Start the Vite development server:

```bash
# Start dev server
npm run dev
```

The application will run locally, usually at `http://localhost:5173`.

### 📦 Building for Production

Compile and bundle the production assets:

```bash
# Compile and build production assets
npm run build
```

The production-ready assets will be generated in the `dist` folder.

### 🧹 Linting

Lint files using Oxlint:

```bash
# Run oxlint checks
npm run lint
```

---

## 📖 How to Use

1. **Adjust Quantities**: Click `+` or `-` buttons under the **Adult / Large** or **Young / Small** sections of any animal card to update quantities.
2. **Modify Prices**: Enter custom unit prices in the price fields to dynamically recompute live values.
3. **Change Language**: Click the language buttons (`UZ`, `EN`, `RU`) in the top-right corner to translate the full interface instantly.
4. **Create Custom Animals**:
   - Click the **Add Animal Type** button at the top.
   - Enter localized names (Uzbek, English, Russian), select an emoji icon, specify default adult/young unit prices, and click **Save**.
5. **Print Invoices**: Click **Print Invoice** in the right summary sidebar. It will launch the native print dialog formatted as a clean, ready-to-use billing receipt.
6. **Reset Calculator**: Click **Reset All** to restore all counts to zero and revert default prices. (Custom animals will remain in the panel with zeroed counts).
