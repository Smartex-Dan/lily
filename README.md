# LILY

Experience Premium Beauty and Cosmetics. LILY offers a carefully curated selection of skincare and beauty products, designed to enhance your natural glow with premium ingredients.

## Features

- **Storefront**: Browse and shop the beauty collection, filterable by category (skincare, cosmetics, accessories).
- **Product Details**: Finish, key ingredients, and variant options for every product.
- **Guest Cart**: No account or login required — every visitor gets a persistent cart via a signed, anonymous session cookie.
- **AI Assistant**: A chat widget that gives personalized skincare recommendations and beauty tips (optional — see [Environment Variables](#environment-variables)).
- **Responsive Design**: Fully optimized for desktop and mobile devices.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, wouter
- **Backend**: Express, tRPC, Drizzle ORM
- **Database**: SQLite (local file, zero setup — no hosted database account needed)
- **AI**: Any OpenAI-compatible chat completions API (optional)

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd LILY
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Copy `.env.example` to `.env` and fill in your own values (see below).
   ```bash
   cp .env.example .env
   ```

4. Push the schema to your database:
   ```bash
   npm run db:push
   ```

5. (Optional) Seed a handful of sample products so the storefront isn't empty:
   ```bash
   npm run db:seed
   ```

6. Run the development server:
   ```bash
   npm run dev
   ```

### Environment Variables

| Variable       | Required | Description                                                              |
| -------------- | -------- | ------------------------------------------------------------------------- |
| `DATABASE_URL` | Yes      | SQLite file path, e.g. `file:./data/lily.sqlite`. Created automatically on first run — nothing to install or sign up for. |
| `JWT_SECRET`   | Yes      | Random secret used to sign the guest-session cookie (`openssl rand -hex 32`). |
| `AI_API_URL`   | No       | Base URL of an OpenAI-compatible chat completions API. Defaults to OpenAI. |
| `AI_API_KEY`   | No       | API key for the above. Leave unset to disable the AI chat widget.         |

There is no OAuth or login system — cart state is tied to an anonymous, signed session cookie so visitors can shop immediately. There's also no external database to provision: SQLite lives as a single file inside `data/`, created the first time the server starts.

### Building for Production

To create a production build:
```bash
npm run build
```

To start the production server:
```bash
npm run start
```

### Other Scripts

```bash
npm run check    # TypeScript type-check
npm run format   # Prettier
npm run test     # Vitest
```

## Project Structure

```
client/          React frontend (Vite)
server/          Express + tRPC backend
  _core/         Framework plumbing (server bootstrap, session, tRPC context, LLM client)
drizzle/          Database schema and migrations
shared/           Types and constants shared between client and server
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
