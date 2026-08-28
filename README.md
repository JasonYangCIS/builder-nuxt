# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

Create a `.env` file with your Builder.io Public API Key:

```bash
BUILDER_API_KEY=your-public-api-key
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## Builder.io Pages

Pages authored in Builder.io are served through the catch-all route at `app/pages/[...slug].vue`, which fetches the matching entry from the `page` model and renders it with `<Content>`. See the [Builder.io Vue/Nuxt integration guide](https://www.builder.io/c/docs/integrating-builder-pages) for details.
