# 🌊 BeachSafe

### Know the beach. Know the risk. Enjoy safely.
Prototype:https://drive.google.com/file/d/1k_cVbW8FBDRTq9WlpNQOggrl3a1dIjq9/view?usp=drive_link

BeachSafe is a **Beach Safety and Recreation Suitability Platform** that helps users understand current coastal conditions and make safer decisions before visiting a beach.

The platform combines weather, wave conditions, wind, tides, water quality, crowd levels, and safety alerts to generate an easy-to-understand **Beach Safety Score** and personalized recommendations for different recreational activities.

---

## 📌 Overview

Coastal conditions can change rapidly, making it difficult for beach visitors to determine whether a location is suitable for swimming, surfing, boating, or other recreational activities.

BeachSafe addresses this problem by bringing important coastal information into a single platform.

Instead of requiring users to interpret multiple environmental parameters, BeachSafe converts them into:

* 🛡️ Overall Safety Score
* 🌊 Coastal Condition Analysis
* 🏊 Activity Suitability
* ⚠️ Safety Alerts
* 🕒 Best Time Recommendations
* 🗺️ Interactive Beach Map
* 📊 24-Hour Condition Trends
* ❤️ Favorite Beaches
* 🔍 Multi-Beach Comparison

---

## ✨ Key Features

### 🛡️ Beach Safety Score

Generates a score from **0–100** based on multiple environmental and safety factors.

|  Score | Status      |
| -----: | ----------- |
| 80–100 | 🟢 Safe     |
|  60–79 | 🟡 Moderate |
|  40–59 | 🟠 Risky    |
|   0–39 | 🔴 Unsafe   |

The scoring system considers:

* Weather conditions — 20%
* Wave conditions — 25%
* Wind — 15%
* Tide — 15%
* Water quality — 15%
* Safety alerts — 10%

---

### 🌊 Real-Time Condition Overview

Users can view important beach conditions including:

* Wave height
* Wave period
* Swell conditions
* Wind speed and direction
* Temperature
* Humidity
* Tide conditions
* Water quality
* Crowd level

---

### 🏄 Activity Suitability

BeachSafe evaluates different recreational activities individually.

Supported activities include:

* 🏊 Swimming
* 🏄 Surfing
* 🚶 Beach Walking
* 👨‍👩‍👧 Family Recreation
* 🛶 Boating
* 🎣 Fishing
* 📸 Photography

Each activity receives a suitability score and recommendation such as:

* Highly Suitable
* Suitable with Caution
* Not Recommended
* Hazardous

---

### 🧠 Smart Safety Insights

BeachSafe converts environmental conditions into simple recommendations.

For example:

> Morning conditions are more suitable for swimming due to lower wind and wave activity.

This allows users to understand **why** an activity is recommended rather than simply receiving a safety label.

---

### 🕒 Best Time to Visit

The platform analyzes conditions throughout the day and highlights periods that may be more suitable for specific recreational activities.

Users can understand how safety conditions change during different hours.

---

### 📊 24-Hour Trends

Interactive charts provide visual insights into:

* Wave height
* Wind speed
* Tide levels
* Temperature
* Safety trends

This helps users understand changing coastal conditions instead of relying only on a single current measurement.

---

### 🗺️ Interactive Beach Map

The map provides a geographic view of supported beaches.

Users can:

* Explore beaches
* View safety scores
* Open beach details
* Locate safety-related facilities
* Identify potential risk areas
* Navigate to individual beach dashboards

---

### ⚖️ Beach Comparison

Users can compare multiple beaches based on:

* Safety Score
* Swimming suitability
* Surfing suitability
* Wave height
* Wind speed
* Water quality
* Crowd level
* Lifeguard availability

This helps users choose the most suitable beach for their plans.

---

### ❤️ Favorite Beaches

Users can save frequently visited beaches and access them quickly through the Favorites section.

Favorites are persisted using browser local storage.

---

### 🔔 Safety Alerts

BeachSafe highlights important conditions such as:

* Strong currents
* High waves
* Weather warnings
* Water quality advisories
* Marine-related hazards

Users can quickly identify conditions that may require additional caution.

---

### 🔐 Authentication

BeachSafe includes a complete authentication experience with:

* Login
* Registration
* Forgot Password
* Guest Access
* Protected Routes
* Profile Menu
* Logout

The current prototype uses **localStorage-based demo authentication** for frontend demonstration purposes.

---

## 🎨 User Experience

BeachSafe is designed as a professional coastal safety product with:

* Clean ocean-inspired interface
* Responsive design
* Premium beach imagery
* Clear safety indicators
* Accessible typography
* Interactive data visualization
* Mobile-friendly layouts
* Consistent design system
* Subtle animations and transitions

The application is designed to be usable across:

* Desktop
* Laptop
* Tablet
* Mobile

---

## 🏗️ Application Architecture

```text
                    ┌─────────────────────┐
                    │      BeachSafe      │
                    │     React Client    │
                    └──────────┬──────────┘
                               │
              ┌────────────────┼────────────────┐
              │                │                │
              ▼                ▼                ▼
        Authentication     Beach Services    UI Components
              │                │                │
              ▼                ▼                ▼
          Auth Service      Data Layer       Dashboard
          LocalStorage      Mock Data        Map
                                             Charts
                                             Activities
                               │
                               ▼
                       Safety Scoring Engine
                               │
                               ▼
                    ┌─────────────────────┐
                    │  Safety Score       │
                    │  Activity Score     │
                    │  Recommendations    │
                    └─────────────────────┘
```

---

## 🛠️ Technology Stack

### Frontend

* React
* Vite
* JavaScript
* JSX
* React Router

### Styling

* Tailwind CSS
* Responsive CSS
* Custom design system

### UI & Visualization

* Lucide React
* Recharts
* React Leaflet
* Leaflet

### Data & Storage

* JavaScript-based mock data
* LocalStorage
* Service abstraction layer

### Deployment

* Vercel
* GitHub

---

## 📂 Project Structure

```text
BeachSafe/
│
├── public/
│   └── images/
│       └── beach-hero.jpg
│
├── src/
│   ├── components/
│   │   ├── ActivityCard.jsx
│   │   ├── AlertBanner.jsx
│   │   ├── ConditionCard.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── ScoreRing.jsx
│   │   ├── SkeletonLoader.jsx
│   │   └── TrendChart.jsx
│   │
│   ├── data/
│   │   ├── mockAlerts.js
│   │   ├── mockBeaches.js
│   │   ├── mockFacilities.js
│   │   ├── mockTide.js
│   │   ├── mockWaterQuality.js
│   │   ├── mockWeather.js
│   │   ├── mockWaves.js
│   │   └── mockWind.js
│   │
│   ├── layouts/
│   │   └── AppLayout.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── ForgotPasswordPage.jsx
│   │   ├── BeachDashboard.jsx
│   │   ├── BeachDetails.jsx
│   │   ├── MapPage.jsx
│   │   ├── ComparePage.jsx
│   │   ├── FavoritesPage.jsx
│   │   ├── NotificationsPage.jsx
│   │   └── EmergencyPage.jsx
│   │
│   ├── services/
│   │   ├── authService.js
│   │   ├── beachService.js
│   │   ├── favorites.js
│   │   ├── recommendations.js
│   │   └── scoring.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/kaaviyasri-25/BeachSafe.git
cd BeachSafe
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at the local Vite URL shown in your terminal.

### 4. Create Production Build

```bash
npm run build
```

### 5. Preview Production Build

```bash
npm run preview
```

---

## 🔑 Application Flow

```text
Login
  │
  ├── Sign In
  │
  ├── Register
  │
  └── Continue as Guest
          │
          ▼
        Home
          │
          ▼
    Search Beach
          │
          ▼
   Beach Dashboard
          │
    ┌─────┼──────────┐
    ▼     ▼          ▼
 Safety  Activities  Trends
 Score
    │
    ▼
 Recommendations
```

---

## 🌍 Supported Beaches

The current prototype includes sample data for:

* Marina Beach
* Elliot's Beach
* Kovalam Beach
* Mahabalipuram Beach
* Silver Beach

The architecture is designed so additional beaches and real data sources can be integrated later.

---

## 🔮 Future Enhancements

BeachSafe can be extended with:

* Real-time weather APIs
* Live marine and wave APIs
* Real-time tide APIs
* Verified water-quality data
* Official beach warning systems
* AI-based risk prediction
* Personalized activity recommendations
* Live crowd estimation
* Push notifications
* Geolocation-based beach discovery
* Verified lifeguard and emergency information
* User-generated beach condition reports
* Progressive Web App support
* Native mobile application

---

## ⚠️ Safety Disclaimer

BeachSafe is designed as a **recreational guidance and information platform**.

Safety scores and recommendations should not replace:

* Official beach warnings
* Lifeguard instructions
* Local authority guidance
* Weather warnings
* Emergency services

Coastal conditions can change quickly. Always follow official local safety instructions.

---

## 🎯 Project Objective

The primary objective of BeachSafe is to transform complex coastal information into **simple, actionable safety decisions**.

The platform focuses on three questions:

> **What are the current beach conditions?**

> **How safe is the beach?**

> **What activities are suitable right now?**

By answering these questions in one platform, BeachSafe aims to make beach recreation **safer, smarter, and more informed**.

---

## 👩‍💻 Project

**BeachSafe — Beach Safety and Recreation Suitability Platform**

Built with ❤️ using React, JavaScript, modern web technologies, and data-driven safety analysis.
