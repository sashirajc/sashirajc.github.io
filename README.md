# sashirajc.github.io

Personal blog of Sashiraj Chandrasekaran built with Gatsby and [@lekoarts/gatsby-theme-minimal-blog](https://github.com/LekoArts/gatsby-themes/tree/main/themes/gatsby-theme-minimal-blog).

## Requirements

- **Node.js**: `>=18.0.0 <26.0.0` (Node 24 supported)
- **Package Manager**: `npm`

## Google Analytics

The site uses `gatsby-plugin-google-gtag` for Google Analytics 4 page views,
including navigation between pages. The Measurement ID is configured directly
in `gatsby-config.js`; no environment variable is needed. To use a different
property, update `trackingIds` there. Analytics runs in production builds, not
in development by default.

In GA4, useful reports include **Traffic acquisition** (source/medium),
**Pages and screens** (popular posts), and **Demographics details** (location,
when available). Reporting can take time to populate, and low-traffic or
privacy-limited data may be withheld or aggregated.

## Getting Started

1. **Use the configured Node version** (optional, if using `nvm`):
   ```bash
   nvm use
   ```

2. **Install dependencies**:
   ```bash
   npm install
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
   Push a commit to `main` to build and publish automatically with
   [GitHub Actions](./.github/workflows/deploy.yml). You can also run the
   workflow manually from the repository's **Actions** tab.

   For a local manual deployment instead:
   ```bash
   npm run deploy
   ```
   This builds the site and publishes the `public/` directory to the `gh-pages`
   branch.

## Project Structure

- `content/posts/`: Blog posts written in MDX.
- `content/pages/`: Static pages (e.g. `about`).
- `static/`: Static assets (favicons, robots.txt, banner).
- `src/@lekoarts/gatsby-theme-minimal-blog/`: Gatsby theme shadow overrides (e.g. `texts/`, `components/post-footer.tsx`).
