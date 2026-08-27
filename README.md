# RollingTail Website

Documentation site for RollingTail, built with [Docusaurus](https://docusaurus.io/).

The production site is available at [rollingtail.szabee.me](https://rollingtail.szabee.me).

## Requirements

- Node.js 20 or newer
- npm

## Local Development

Install dependencies and start the development server:

```bash
npm install
npm start
```

The site will be available at `http://localhost:3000`.

## Build

Create a production build and serve it locally:

```bash
npm run build
npm run serve
```

Run the TypeScript check with:

```bash
npm run typecheck
```

## Documentation

Add Markdown or MDX files under `docs/`. The sidebar is generated automatically from the documentation directory structure. Platform-specific documentation belongs under `docs/platforms/`.

## Deployment

The project is configured for GitHub Pages deployment with the `npm run deploy` script. Update the repository and deployment settings in `docusaurus.config.ts` if the hosting target changes.
