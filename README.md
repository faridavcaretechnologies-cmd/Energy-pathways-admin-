# Energy Pathways Admin

React (Create React App) + Tailwind CSS. Login with API + dashboard with sidebar toggle and file upload form.

## Run

    npm install
    npm start

## Build

    npm run build

## Structure

    public/images/      logo
    src/
      components/       Header, Sidebar, Layout, ProtectedRoute, PublicRoute
      context/          sidebarContext (sidebar open / close)
      pages/auth/       Login
      pages/dashboard/  Dashboard
      App.jsx           routes
      index.js          entry
    vercel.json         /api proxy for Vercel
