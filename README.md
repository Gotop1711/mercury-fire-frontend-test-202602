# Vue Frontend Interview Test (2025)

This project is a solution for the MercuryFire Frontend Engineer Interview. It is a Vue 3 application built with Vite, TypeScript, Quasar, and Pinia.

## Features

- **Vue 3 + Composition API:** Utilizes `<script setup>` syntax.
- **Quasar Framework:** Provides a responsive and polished Material Design UI.
- **Pinia State Management:** Manages Authentication and Account data.
- **TypeScript:** Fully typed codebase with Interfaces and Enums.
- **Axios API Client:** Encapsulated with Interceptors for Auth headers and Error handling.
- **Simulated Authentication:** Uses "Interview Name" as a token, persisted in LocalStorage.
- **CRUD Operations:** Create, Read, Update, Delete accounts.
- **Filtering:** Filter accounts by Name and Email.

## Prerequisites

- Node.js (v18+ recommended)
- npm

## Setup & Run

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Start Development Server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

3.  **Build for Production:**
    ```bash
    npm run build
    ```

## Project Structure

```
src/
├── api/            # Axios instance and interceptors
├── components/     # Reusable components (if any)
├── layouts/        # MainLayout and AuthLayout
├── pages/          # Application views (Login, Dashboard, CreateAccount)
├── router/         # Vue Router configuration & Guards
├── stores/         # Pinia stores (auth, account)
├── types/          # TypeScript interfaces and enums
└── App.vue         # Root component
```

## Authentication Note

Since the provided API documentation did not include a specific Login endpoint, this application simulates authentication by asking for your "Interview Name". This name is stored in `localStorage` and sent as the `interviewerName` header in all API requests, fulfilling the API requirement.
