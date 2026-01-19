# React + Vite
# React Photo Gallery

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.
This is a simple photo gallery application built with React. It fetches images from the [Picsum Photos API](https://picsum.photos/) and displays them in a responsive grid. Users can navigate through pages of images using "Previous" and "Next" buttons.

Currently, two official plugins are available:
## Features

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
*   Fetches a list of images from a public API.
*   Displays images in a responsive grid layout.
*   Client-side pagination to browse through different pages of images.
*   Built with modern React features like Hooks (`useState`, `useEffect`).
*   Styled with Tailwind CSS.

## React Compiler
## Getting Started

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).
To get a local copy up and running, follow these simple steps.

## Expanding the ESLint configuration
### Prerequisites

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
You need to have Node.js and npm (or yarn) installed on your machine.

### Installation

1.  Clone the repo (or download the source code).
2.  Navigate to the project directory:
    ```sh
    cd 16.Gallery\ Project
    ```
3.  Install NPM packages:
    ```sh
    npm install
    ```

### Running the Application

To run the app in development mode, execute the following command:

```sh
npm run dev
```

Open the URL provided in your terminal (usually `http://localhost:5173`) to view it in the browser.

## Technologies Used

*   **React**: A JavaScript library for building user interfaces.
*   **Vite**: A modern frontend build tool.
*   **Axios**: A promise-based HTTP client for making API requests.
*   **Tailwind CSS**: A utility-first CSS framework for styling.
