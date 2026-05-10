# SARTORIAL — Virtual Stylist AI
### BTech Capstone Project | React.js + Vite

---

## 🚀 How to Run

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# → http://localhost:5173
```

---

## 📁 Project Structure

```
src/
├── main.jsx              ← Entry point (ReactDOM, BrowserRouter)
├── App.jsx               ← Routes setup
├── index.css             ← Global styles & design tokens
│
├── context/
│   └── StyleContext.jsx  ← Context API + useReducer (global state)
│
├── hooks/
│   └── index.js          ← Custom hooks (useOutfitGenerator, useWardrobeFilter)
│
├── components/
│   ├── Navbar.jsx         ← NavLink, Link, responsive nav
│   ├── Navbar.module.css
│   ├── WeatherCard.jsx    ← Props demo: WeatherStat sub-component
│   ├── OutfitCard.jsx     ← Props: outfit object, featured, showScore
│   ├── WardrobeItem.jsx   ← useReducer dispatch (ADD/REMOVE/TOGGLE)
│   └── AddItemModal.jsx   ← Controlled form, useReducer
│
└── pages/
    ├── Home.jsx           ← Dashboard, useContext, custom hooks
    ├── Home.module.css
    ├── Closet.jsx         ← Digital wardrobe, filter, search
    ├── Closet.module.css
    ├── Outfits.jsx        ← AI recommendations page
    ├── Saved.jsx          ← Saved outfits collection
    └── Profile.jsx        ← User style profile & stats
```

---

## 🧠 Tech Stack Demonstrated

| Feature | Where Used |
|---|---|
| `React DOM` | `main.jsx` → `ReactDOM.createRoot` |
| `React Router DOM` | `App.jsx` → `Routes`, `Route` |
| `Link` | Navbar, CTA buttons, Profile |
| `NavLink` (active styling) | `Navbar.jsx` |
| `useState` | Forms, filters, modal toggle |
| `useEffect` | Scroll listener in Navbar |
| `useReducer` | Wardrobe state (ADD/REMOVE/TOGGLE) |
| `useMemo` | Outfit scoring, filter logic |
| `useCallback` | clearFilters in useWardrobeFilter |
| `Context API` | StyleContext → StyleProvider + useStyle |
| `Custom Hooks` | useOutfitGenerator, useWardrobeFilter |
| `Props` | All components receive typed props |
| `CSS Modules` | Navbar, Home, Closet |

---

## 🎨 Design System

- **Background:** `#FAF9F6` (Off-white/Cream)
- **Text:** `#4A3728` (Soft Brown)
- **Accent:** `#8C7867` (Muted Taupe)
- **Border:** `#D1C7BD` (Soft Beige)
- **Shadow:** 7.5% depth (`rgba(74,55,40,0.075)`)
- **Fonts:** Cormorant Garamond (display) + DM Sans (body)

---

Made with ☕ for BTech Capstone | Aesthetic: Minimal Luxury
