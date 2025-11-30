# Seoul Guide AI Project

## Project Overview

This project is a React-based web application built with Vite and TypeScript, designed to interact with the Gemini API. It serves as an AI Studio app, likely providing a guide or interactive experience related to Seoul, leveraging generative AI capabilities.

**Key Technologies:**
*   **Frontend:** React, TypeScript, Vite
*   **AI Integration:** Google Gemini API (`@google/genai`)
*   **Package Management:** npm

## Building and Running

### Prerequisites
*   Node.js (LTS recommended)

### Local Development

1.  **Install Dependencies:**
    ```bash
    npm install
    ```
2.  **Configure Gemini API Key:**
    Create a `.env.local` file in the project root and set your Gemini API key:
    ```
    GEMINI_API_KEY=YOUR_GEMINI_API_KEY
    ```
    Replace `YOUR_GEMINI_API_KEY` with your actual API key.

3.  **Run the Development Server:**
    ```bash
    npm run dev
    ```
    This will start the development server, usually accessible at `http://localhost:5173`.

### Building for Production

To create a production-ready build of the application:
```bash
npm run build
```
The build artifacts will be placed in the `dist` directory.

### Preview Production Build

To locally preview the production build:
```bash
npm run preview
```

## Development Conventions

*   **Language:** TypeScript
*   **Framework:** React
*   **Build Tool:** Vite
*   **Component Structure:** Components are located in the `components/` directory.
*   **Services:** API interaction logic is organized in the `services/` directory, specifically `services/gemini.ts` for Gemini API calls.
*   **Configuration:** Project configuration is handled via `vite.config.ts` and `tsconfig.json`.
*   **Environment Variables:** Sensitive information like API keys are managed using `.env.local`.
