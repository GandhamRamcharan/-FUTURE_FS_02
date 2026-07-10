# -FUTURE_FS_02
# LeadPulse CRM - Client Lead Management System

Official repository for Task 2 completed during my Full Stack Web Development Internship at Future Interns. This project highlights a production-ready Client Lead Management Dashboard engineered with a decoupled architecture featuring a robust Node.js/Express backend API layer and an interactive front-end system dashboard.

## Key Architectural Features
- **Decoupled Full-Stack Architecture:** Pure separation of client-side DOM interface components and backend service routers.
- **RESTful API Infrastructure:** Full CRUD communications handling data transmission securely over HTTP protocols.
- **Live Inbound Simulation:** Custom verification workflows handling form field validation for incoming client inquiries.
- **Dynamic Status Pipeline Modifiers:** Real-time pipeline processing engine to filter leads across statuses: New, Contacted, and Converted.
- **Performance Analytics Engine:** Live metric processing components displaying conversion metrics and traffic sources dynamically.
- **Persistent Storage Systems:** Server-side mock file database handling state updates efficiently via JSON files.

## 🛠️ Tech Stack Employed
- **Frontend Core:** HTML5, CSS3, JavaScript (Vanilla ES6+)
- **Backend Services:** Node.js, Express.js
- **Data Exchange Protocol:** CORS, JSON APIs
- **Development Tools:** VS Code, Git/GitHub, npm

## System Architecture Blueprint
- `index.html` - Core DOM structural components and dashboard layouts.
- `style.css` - Custom glassmorphism responsive layout variables and glow accents.
- `script.js` - Client-side state handling engine and fetch interface triggers.
- `server.js` - Node.js environment backend server hosting the REST endpoints.

## Local Installation & Setup Lifecycle

Follow these simple phases to run this production suite locally in your workspace:

### 1. Pre-requisites Execution
Ensure that you have Node.js environment installed locally on your system.

### 2. Dependency Resolution
Launch your terminal workspace within the repository directory and deploy:
```bash
npm install express cors
