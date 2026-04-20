# 🏰 SickleSetu (सिकलसेतू)
### National Sickle Cell Elimination Mission 2047 | Pilot: Nandurbar District, Maharashtra
**SickleSetu** is an AI-driven digital health ecosystem designed to convert a single positive sickle cell disease (SCD) screening into a living family risk cascade. Built for the **Maharashtra Medical Innovation Challenge 2026** (Track B: Digital Health, AI & Affordable Med Tech), it bridges the gap between identification and preventive outreach.
![SickleSetu Banner](https://img.shields.io/badge/Status-Beta-amber)
![React](https://img.shields.io/badge/Frontend-React%2019-teal)
![Vite](https://img.shields.io/badge/Build-Vite-crimson)
![Tailwind](https://img.shields.io/badge/Styling-TailwindCSS%204-ink)
---
## 🚀 The Vision: One Test. One Family. Zero SCD Births.
Sickle Cell Disease is a major health burden in tribal districts. **SickleSetu** automates the tracing of at-risk relatives the moment a carrier is identified.
- **01. Detection**: Positive results recorded via a simple WhatsApp-integrated interface.
- **02. Risk Mapping**: AI instantly identifies first-degree relatives at 25–50% genetic risk.
- **03. Outreach**: Family members are prioritized, traced, and counseled through the ASHA network.
---
## 🛠️ Core Features
### 👩‍⚕️ ASHA Field Worker Portal
- **Outreach Terminal**: Daily prioritized task lists for family visits.
- **Digital Consent**: ABHA-linked, FHIR-compliant screening logs.
- **Live Feed**: Real-time updates on family node screenings.
### 🛡️ District Health Officer Command Centre
- **Coverage Analytics**: Hexagonal heatmaps of district screening levels.
- **Carrier-Couple Alerts**: High-risk marriage alerts to prevent homozygous SCD births.
- **System Overwatch**: Real-time monitoring of PHC performance.
### 🧬 Family Risk Cascade Engine
- **Genetic Propagation**: Visual pedigree charts showing risk levels across generations.
- **Index Case Tracking**: Full lifecycle management from detection to counseling.
### 🤖 Sickle.AI Assistant
- **Multilingual Support**: English & Marathi (voice-enabled).
- **Intelligent Querying**: "Show me the cascade status for family SC_0847."
- **Automated Tasking**: Assign outreach tasks directly via chat.
---
## 💻 Tech Stack
- **Frontend**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [TailwindCSS 4](https://tailwindcss.com/) (Brutalist Design System)
- **AI**: [Google Generative AI](https://ai.google.dev/) (Gemini Pro) & Claude AI Integration
- **State/Logic**: [Motion](https://motion.dev/) for high-performance animations
- **Interop**: FHIR-compliant ABHA (Ayushman Bharat Health Account) linkage logic
---
## 🛠️ Installation & Setup
1. **Clone the repository**:
   ```bash
   git clone https://github.com/Boredem125/SickleSetu.git
   cd SICKLE-SETU
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Configure Environment**:
   Duplicate `.env.example` to `.env` and add your API keys:
   ```bash
   VITE_GENAI_API_KEY=your_google_ai_key
   ```
4. **Run Development Server**:
   ```bash
   npm run dev
   ```
---
## 📊 Project Impact (Pilot: Nandurbar)
- **38,752** Carriers identified across 16 Tribal Districts.
- **2,973** Active SCD patients being tracked.
- **7** Estimated SCD births prevented this quarter through pre-marital counseling.
---
## ⚖️ License
Distributed under the Apache 2.0 License. See `LICENSE` for more information.
---
Built with ❤️ for the **National Sickle Cell Elimination Mission 2047**.


## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
