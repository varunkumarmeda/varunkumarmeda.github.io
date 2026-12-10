# Portfolio Chatbot Proxy (Cloudflare Worker + Google Gemini Free Tier)

This Worker keeps your `GEMINI_API_KEY` off GitHub Pages, enforces strict CORS for `https://varunkumarmeda.github.io`, rate-limits bursts, and grounds Gemini on your resume.

## 1. Create a Free Gemini API Key ($0, no card required)
1. Visit https://aistudio.google.com/apikey
2. Sign in with your Google account and click **Create API key** (do not enable Cloud billing).

## 2. Deploy the Cloudflare Worker ($0, no card required)
From `g:\git_website\cloudflare-worker`:

```powershell
# 1. Authenticate with your free Cloudflare account (opens browser)
npx.cmd wrangler login

# 2. Save your Gemini API key as an encrypted Cloudflare secret
npx.cmd wrangler secret put GEMINI_API_KEY

# 3. Deploy the Worker
npx.cmd wrangler deploy
```

Wrangler will output your live Worker URL, for example:
`https://varun-portfolio-chat.<your-subdomain>.workers.dev`

## 3. Connect Your Website to the Live Worker
Either:
- **Option A (Recommended):** In your GitHub repo (`varunkumarmeda/varunkumarmeda.github.io`), go to **Settings → Secrets and variables → Actions → Variables** and add a repository variable named `VITE_CHAT_API_URL` set to your `https://varun-portfolio-chat.<your-subdomain>.workers.dev` URL, then re-run or push to `main`.
- **Option B:** Paste the Worker URL directly into `CHAT_API_URL` in `src/data/portfolioData.js`, commit, and push to `main`.
