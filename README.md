# Vitalize React storefront

Run `npm install` and `npm run dev` from this directory. Use `npm run build` to create `dist/` and `npm run preview` to inspect the build locally. Node.js 20.19+ or 22.12+ is required by Vite.

Deploy the contents of `dist/` to GitHub Pages. The relative base supports both `/Vitalize/` and a custom domain. Keep `src/`, `public/`, and the package files in the source branch and publish the build output with your GitHub Pages deployment.

The five pages are Home, Products, About, Custom Labels and Contact. The Vite build publishes all five HTML entries, so direct links work on GitHub Pages. A product enquiry opens an email draft to `info@vitalize.co.bw` with the selected product and quantity. Products and marquee entries are defined in `src/catalog.js`.
