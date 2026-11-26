# sashirajc.github.io

Personal blog of Sashiraj Chandrasekaran built with Gatsby and [@lekoarts/gatsby-theme-minimal-blog](https://github.com/LekoArts/gatsby-themes/tree/main/themes/gatsby-theme-minimal-blog).

## Requirements

- **Node.js**: `^16.0.0 || ^18.0.0` (LTS Node 18 recommended)
- **Package Manager**: `npm`

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   Copy `.env.example` to `.env` and set your Google Analytics ID (if needed):
   ```bash
   cp .env.example .env
   ```

3. **Start local development**:
   ```bash
   npm run develop
   ```
   Open [http://localhost:8000](http://localhost:8000) to view your site.

4. **Production Build & Test**:
   ```bash
   npm run build
   npm run serve
   ```

5. **Deploy**:
   ```bash
   npm run deploy
   ```
   This builds the site and publishes the `public/` directory to GitHub Pages.

## Project Structure

- `content/posts/`: Blog posts written in MDX.
- `content/pages/`: Static pages (e.g. `about`).
- `static/`: Static assets (favicons, robots.txt, banner).
- `src/@lekoarts/gatsby-theme-minimal-blog/`: Gatsby theme shadow overrides (e.g. `texts/`, `components/post-footer.tsx`).
