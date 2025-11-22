# Deployment Guide

To deploy your portfolio to GitHub Pages, follow these steps:

1.  **Initialize Git**:
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    ```

2.  **Create a Repository on GitHub**:
    - Go to [GitHub.com](https://github.com/new).
    - Create a new repository named `portfolio` (or whatever you prefer).
    - **Important**: If you name it something else, update `vite.config.js` to match (e.g., `base: '/my-repo-name/'`).

3.  **Push your code**:
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
    git branch -M main
    git push -u origin main
    ```

4.  **Deploy**:
    ```bash
    npm run deploy
    ```

5.  **View your site**:
    - Your site will be live at `https://YOUR_USERNAME.github.io/portfolio/`.
