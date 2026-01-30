# SafeCampus Admin Dashboard

A modern, responsive administrative dashboard for the SafeCampus system, built with React, Vite, and Tailwind CSS. This application serves as the control center for managing campus safety incidents, users, and locations.

## 🚀 Features

- **Authentication System**: Secure login via Google Sign-In (Firebase Auth).
- **Dashboard Overview**: Real-time statistics and overview of incident reports.
- **Incident Management**:
  - View detailed lists of incident reports.
  - Update incident statuses (Resolved/Unresolved).
  - Track incident locations.
- **Location Management**: Interactive map interface for managing campus locations using Leaflet.
- **User Management**: Administer user accounts and permissions.
- **Responsive Design**: Built with Tailwind CSS for a seamless experience on various devices.

## 🛠️ Tech Stack

- **Frontend Framework**: [React](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Backend & Auth**: [Firebase](https://firebase.google.com/) (Authentication, Realtime Database)
- **Maps**: [Leaflet](https://leafletjs.com/) & [React Leaflet](https://react-leaflet.js.org/)
- **Routing**: [React Router DOM](https://reactrouter.com/)

## 📂 Project Structure

```
src/
├── components/      # Reusable UI components
│   ├── Auth/        # Authentication components (ProtectedRoute)
│   ├── Dashboard/   # Dashboard-specific widgets (IncidentTable)
│   ├── Layout/      # Layout components (Navbar, Sidebar)
│   └── Map/         # Map related components
├── pages/           # Main application pages
│   ├── Dashboard.jsx
│   ├── Locations.jsx
│   ├── Login.jsx
│   ├── Reports.jsx
│   └── Users.jsx
├── services/        # External services configuration
│   └── firebase.js  # Firebase initialization and config
└── App.jsx          # Main application component & Routing
```

## ⚙️ Installation & Setup

1.  **Prerequisites**: Ensure you have Node.js installed on your system.

2.  **Navigate to the project directory**:
    ```bash
    cd c:/laragon/www/safecampus-admin/react-admin-dashboard
    ```

3.  **Install Dependencies**:
    ```bash
    npm install
    ```

4.  **Run Development Server**:
    Start the local development server with hot-reload.
    ```bash
    npm run dev
    ```
    The application will typically run at `http://localhost:5173`.

5.  **Build for Production**:
    To create a production-ready build:
    ```bash
    npm run build
    ```

## 🔐 Configuration

The application connects to Firebase for backend services. The configuration is currently located in `src/services/firebase.js`.

