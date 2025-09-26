# NiceApp - A Manifest-Powered React Application

This is a full-stack application built with React for the frontend and Manifest for the backend. It's a simple item management tool that demonstrates user authentication, CRUD operations, and ownership-based permissions.

## Features

- **User Authentication**: Sign up, log in, and session management powered by Manifest.
- **CRUD for Items**: Logged-in users can create, read, and delete their own items.
- **Role-Based Access**: A simple `admin` vs `user` role system defined in `manifest.yml`.
- **Ownership**: Users can only modify or delete items they own, enforced by backend policies.
- **Auto-Generated Admin Panel**: Access a full-featured admin dashboard at `/admin` to manage users and items.

## Tech Stack

- **Backend**: Manifest (auto-generates REST API, database, auth, and more from a single YAML file).
- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS
- **SDK**: `@mnfst/sdk` for seamless frontend-backend communication.

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn

### Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository_url>
    cd <repository_name>
    ```

2.  **Install frontend dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    The frontend will be connected to the deployed Manifest backend specified in `src/constants.js`.
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

## Using the App

- **Demo User**: You can log in with the demo credentials: `user@example.com` / `password123`.
- **Admin Panel**: Access the admin panel at `https://[your-backend-url]/admin`.
  - **Default Admin Credentials**: `admin@manifest.build` / `admin`
