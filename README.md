# 📊 GoalTracker - React Goal Management App

A modern, multi-page React application for tracking personal goals, habits, and productivity using gamification (XP, streaks), progress tracking, and multilingual support with RTL/LTR layout switching.

---

## 🚀 Project Overview

GoalTracker helps users:
- Create and manage personal goals
- Track daily progress
- Build streaks and earn XP
- Stay motivated with gamification
- Visualize progress through dashboard analytics

---

## ✨ Features

### 🎯 Goal Management (CRUD)
- Create goals
- Edit goals
- Delete goals (with confirmation)
- Pause / Resume goals
- Goal types:
  - Daily habits
  - Count-based goals
  - Time-based goals

---

### 📈 Progress Tracking
- Progress percentage calculation
- Daily progress logs
- Auto-complete when target is reached
- Progress bars per goal

---

### 🔥 Streak System
- Tracks consecutive days of activity
- Increases streak if user logs progress daily
- Resets if a day is missed
- Same-day multiple logs ignored

---

### ⭐ XP & Level System
- Earn XP for each progress update
- Base XP: +20 per action
- Bonus XP for streaks:
  - 3 days → +5 XP
  - 7 days → +15 XP

---

### 📊 Dashboard
- Total XP
- Active goals
- Completed goals
- Current streak
- Completion percentage
- Charts (category + progress)

---

### ⏱ Focus Timer (Pomodoro)
- 25 min focus sessions
- 5 min short break
- 15 min long break
- XP reward per session

---

### 🌍 Multi-language Support
- English (LTR)
- Persian (RTL)
- Dynamic language switching
- Automatic layout direction switching

---

### 🎨 Theme System
- Light / Dark mode
- Persistent settings

---

### 💾 Data Storage
- LocalStorage-based persistence

---

## 🏗️ Tech Stack

- React (Vite)
- React Router DOM
- Context API
- Material UI (MUI)
- Recharts
- Framer Motion
- LocalStorage API

---

## 📦 Required Packages

```bash
npm install react-router-dom
npm install @mui/material @emotion/react @emotion/styled
npm install @mui/icons-material
npm install recharts
npm install framer-motion
npm install date-fns
npm install notistack
npm install @fontsource/roboto
npm install @fontsource/vazirmatn
```

---

## 📁 Project Structure

```txt
src/
├── assets/
├── components/
│   ├── common/
│   │   ├── ConfirmDialog.jsx
│   │   ├── EmptyState.jsx
│   │   ├── GoalCard.jsx
│   │   ├── GoalForm.jsx
│   │   ├── LoadingSpinner.jsx
│   │   ├── PageHeader.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── StatsCard.jsx
│   └── layout/
│       └── Navbar.jsx
├── context/
│   ├── AuthContext.jsx
│   ├── GoalContext.jsx
│   └── ThemeContext.jsx
├── layouts/
│   └── MainLayout.jsx
├── pages/
│   ├── Auth/
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── Categories.jsx
│   ├── CreateGoal.jsx
│   ├── Dashboard.jsx
│   ├── EditGoal.jsx
│   ├── FocusTimer.jsx
│   ├── GoalDetails.jsx
│   ├── GoalsList.jsx
│   ├── NotFound.jsx
│   ├── ProfilePage.jsx
│   └── Settings.jsx
├── theme/
├── utils/
│   ├── calculations.js
│   ├── localStorage.js
│   └── translations.js
├── App.jsx
└── main.jsx
```

---

## 📱 Pages (Routes)

- `/dashboard` → Overview & statistics  
- `/goals` → All goals list  
- `/goals/new` → Create new goal  
- `/goals/:id` → Goal details  
- `/categories` → Categories analytics  
- `/timer` → Focus timer  
- `/settings` → Language & theme settings  
- `/profile` → User profile  
- `*` → 404 Not Found page  

---

## 🔄 User Flow

1. Register / Login  
2. Create a goal  
3. Track daily progress  
4. Earn XP + build streak  
5. Use focus timer  
6. View analytics  

---

## 🧠 Core Logic

### ⭐ XP System
- Base XP: 20
- Bonus XP applied
- Streak bonus added

### 🔥 Streak System
- +1 for consecutive days
- Reset if missed a day

### 📊 Progress Formula

```txt
progress = (current / target) * 100
max = 100%
```

---

## 🌍 RTL / LTR System

- English → LTR  
- Persian → RTL  
- Auto direction switching  

---

## 📸 Screenshots


### Login Page
| Light Mode | Dark Mode |
|------------|-----------|
| ![Login Light](./screenshots/login-light.png) | ![Login Dark](./screenshots/login-dark.png) |

---

### Register Page
| Light Mode | Dark Mode |
|------------|-----------|
| ![Register Light](./screenshots/register-light.png) | ![Register Dark](./screenshots/register-dark.png) |

---

### 🏠 Dashboard
| Light Mode | Dark Mode |
|------------|-----------|
| ![Dashboard Light](./screenshots/dashboard-light.png) | ![Dashboard Dark](./screenshots/dashboard-dark.png) |

---

### 📊 Goals List
| Light Mode | Dark Mode |
|------------|-----------|
| ![Goals Light](./screenshots/goals-light.png) | ![Goals Dark](./screenshots/goals-dark.png) |

---

### ➕ Create Goal
| Light Mode | Dark Mode |
|------------|-----------|
| ![Create Goal Light](./screenshots/create-goal-light.png) | ![Create Goal Dark](./screenshots/create-goal-dark.png) |

---

### 📄 Goal Details
| Light Mode | Dark Mode |
|------------|-----------|
| ![Details Light](./screenshots/goal-details-light.png) | ![Details Dark](./screenshots/goal-details-dark.png) |

---

### 📂 Categories
| Light Mode | Dark Mode |
|------------|-----------|
| ![Categories Light](./screenshots/categories-light.png) | ![Categories Dark](./screenshots/categories-dark.png) |

---

### ⏱ Focus Timer
| Light Mode | Dark Mode |
|------------|-----------|
| ![Timer Light](./screenshots/timer-light.png) | ![Timer Dark](./screenshots/timer-dark.png) |

---

### ⚙️ Settings
| Light Mode | Dark Mode |
|------------|-----------|
| ![Settings Light](./screenshots/settings-light.png) | ![Settings Dark](./screenshots/settings-dark.png) |

---

### 👤 Profile Page
| Light Mode | Dark Mode |
|------------|-----------|
| ![Profile Light](./screenshots/profile-light.png) | ![Profile Dark](./screenshots/profile-dark.png) |

---

### 📱 Mobile Responsive
| Light Mode | Dark Mode |
|------------|-----------|
| ![Mobile Light](./screenshots/mobile-light.png) | ![Mobile Dark](./screenshots/mobile-dark.png) |

---

## ⚙️ Installation & Run

```bash
git clone <repo-url>
cd goal-tracker
npm install
npm run dev
```

---

## 🏁 Conclusion

This project demonstrates:

- React architecture  
- Context API state management  
- Gamification systems  
- Responsive UI  
- RTL/LTR internationalization  
- LocalStorage persistence  