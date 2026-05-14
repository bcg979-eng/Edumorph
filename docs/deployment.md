# Deployment Notes

## Environment

Create `server/.env` from `server/.env.example`.

```bash
PORT=8080
MONGODB_URI=mongodb+srv://...
JWT_SECRET=...
OPENAI_API_KEY=...
GEMINI_API_KEY=...
```

## Production Build

```bash
npm install
npm run build
npm run start
```

## Suggested Hosting

- Frontend: Vercel, Netlify, Cloudflare Pages, or static hosting from `client/dist`.
- Backend: Render, Railway, Fly.io, AWS ECS, Azure App Service, or Google Cloud Run.
- Database: MongoDB Atlas.
- Auth: Firebase Auth, Auth0, or a JWT issuer behind the Express API.

## AI Providers

The `server/src/services/aiAgents.ts` file is the integration boundary for OpenAI or Gemini. Keep deterministic fallback responses for local demos and CI.
