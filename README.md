
# Goal Tracker Dashboard (Syfe Frontend Assignment)

This project is a **Goal Tracking Dashboard** built as part of a frontend assessment.  
It allows users to create financial goals, add contributions, track progress, and view totals with **live currency conversion (INR ↔ USD)**.

---

## ✨ Features

- ✅ Add financial goals with:
  - Goal name
  - Target amount
  - Currency (INR / USD)
- ✅ Add contributions with:
  - Amount
  - Date
- ✅ Progress tracking per goal
- ✅ Prevents contributions exceeding target amount
- ✅ Live currency conversion (INR ↔ USD)
- ✅ Dashboard banner with:
  - Total target
  - Total saved
  - Overall progress
  - Exchange rate + last updated time
- ✅ Refresh exchange rate manually
- ✅ Responsive UI with Tailwind CSS

---

## 🧠 Key Design & Technical Decisions

### 1. React Context for State Management
- **GoalsContext**
  - Stores goals and contributions
  - Handles business logic for adding goals and contributions
- **ExchangeRateContext**
  - Fetches and stores live exchange rates
  - Exposes refresh functionality

This keeps global state centralized and avoids prop drilling.

---

### 2. Single Source of Truth for Types
All core domain types (`Goal`, `Contribution`, `Currency`) are defined once in:
```
src/types/index.ts
```
This avoids TypeScript mismatches and improves maintainability.

---

### 3. Derived State (No Redundant Storage)
- Totals in the banner
- Progress percentages
- Converted currency values

All are **derived from context data**, not stored separately.

This ensures correctness and avoids sync issues.

---

### 4. Currency Conversion Strategy
- Exchange rate fetched from:
  https://open.er-api.com/v6/latest/USD
- Conversion handled via a utility function:
```
src/utils/currency.ts
```
- Banner uses **INR as primary currency**, USD as secondary display.

---

### 5. Validation & Defensive Programming
- UI prevents:
  - Negative values
  - Empty inputs
  - Contributions exceeding goal target
- Context layer also enforces contribution limits to ensure data integrity.

---

### 6. Controlled Inputs
All form fields use controlled components via `useState` for:
- Predictable behavior
- Easy validation
- Clean data flow

---


## 🛠️ Tech Stack

- **React + TypeScript**
- **Tailwind CSS**
- **Context API**
- **Vite**
- **Live Exchange Rate API**

---

## 🚀 Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/arshadjamil13/Syfe.git
cd Frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start development server
```bash
npm run dev
```

The app will be available at:
```
http://localhost:5173
```

---

## 📁 Project Structure (Simplified)

```
src/
│
├── components/
│   ├── dashboard/
│   ├── goals/
│   └── modals/
│
├── context/
│   ├── GoalsContext.tsx
│   └── ExchangeRateContext.tsx
│
├── types/
│   └── index.ts
│
├── utils/
│   └── currency.ts
│
└── pages/
    └── Dashboard.tsx
```

---

## ✅ Assignment Status

All required features are implemented and working as expected.

---

**Author:** Arshad Jamil  
**Role Applied:** Frontend / Software Engineering Intern  
