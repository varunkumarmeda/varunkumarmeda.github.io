# Portfolio Chatbot Proxy (Cloudflare Worker + Google Gemini + D1 Logs)

This Worker keeps your `GEMINI_API_KEY` off GitHub Pages, enforces strict CORS for `https://varunkumarmeda.github.io`, rate-limits bursts, grounds Gemini on your resume, and optionally logs every question, reply, IP address, location, and device metadata to a free **Cloudflare D1** SQLite database.

## 1. Create a Free Gemini API Key (\$0, no card required)
1. Visit https://aistudio.google.com/apikey
2. Sign in with your Google account and click **Create API key** (do not enable Cloud billing).

## 2. Create the Free D1 SQL Database for Chat Logs (\$0)
From `g:\git_website\cloudflare-worker`:

```powershell
# 1. Create the D1 database (prints a [[d1_databases]] block with your database_id)
npx.cmd wrangler d1 create varun-chat-logs
```

Paste the `[[d1_databases]]` block (`binding = "CHAT_DB"`, `database_name = "varun-chat-logs"`, `database_id = "..."`) into `wrangler.toml`, then create the table:

```powershell
# 2. Initialize the chat_logs table in Cloudflare D1
npx.cmd wrangler d1 execute varun-chat-logs --remote --file=schema.sql

# 3. Deploy the Worker
npx.cmd wrangler deploy
```

## 3. View Logged Questions, IPs & Devices Anytime
Either view the `chat_logs` table directly in **Cloudflare Dashboard → Storage & Databases → D1**, or run in PowerShell:

```powershell
npx.cmd wrangler d1 execute varun-chat-logs --remote --command "SELECT id, created_at, question, reply, ip_address, device_type, os, browser, city, country FROM chat_logs ORDER BY id DESC LIMIT 25;"
```
