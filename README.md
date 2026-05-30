# A.N.T. Agent - AI Test Plan Creator

A.N.T. Agent, short for Agentic Neural Tester, is a React and Node.js application that helps QA engineers and product teams generate structured test plans from project management tickets. The app can fetch a Jira issue, send the requirement to an LLM, generate a B.L.A.S.T.-style test plan, and export or push the result back into delivery tools.

## Objective

The objective of this project is to reduce manual test-plan writing effort by turning a ticket or requirement into a ready-to-review QA test plan. It is designed for teams that want consistent test coverage, faster requirement analysis, and a repeatable test planning workflow before development or release validation.

## What This Project Does

- Connects to Jira using a base URL, email, and API token.
- Fetches ticket summary, description, priority, labels, and assignee.
- Falls back to mock ticket data when Jira credentials are missing or the Jira fetch fails.
- Sends the story and extra QA context to an LLM.
- Generates a structured Markdown test plan using the B.L.A.S.T. framework.
- Lets the user copy the generated plan, download it as Markdown, or push it to Jira as a comment.
- Includes a placeholder Confluence publishing flow for a future version.

## Why This Project

QA teams often repeat the same planning steps for every story: read the ticket, identify scope, define entry and exit criteria, create functional scenarios, and format everything for Jira or documentation. This project centralizes that workflow into one assistant-style interface so test plans are faster, more consistent, and easier to share.

## How It Works

1. The user opens the React dashboard.
2. The user saves LLM and Jira settings in browser local storage.
3. The wizard fetches a Jira ticket through the Express API.
4. The backend calls the Jira REST API when credentials are available.
5. The user adds optional testing context.
6. The backend sends the story to the configured LLM provider.
7. The generated test plan is reviewed in the UI.
8. The user exports Markdown or pushes the result back to Jira.

## Architecture

```mermaid
flowchart LR
    User["QA / Product User"] --> Frontend["React + Vite Frontend"]
    Frontend --> LocalStorage["Browser Local Storage<br/>LLM + Jira settings"]
    Frontend --> Api["Express API<br/>api/index.js"]
    Api --> Jira["Jira REST API"]
    Api --> Groq["Groq Chat Completions API"]
    Api --> Mock["Mock Fallback Data"]
    Api --> Markdown["B.L.A.S.T. Markdown Test Plan"]
    Markdown --> Frontend
    Frontend --> Download["Markdown Download"]
    Frontend --> JiraComment["Jira Comment Sync"]
```

## Tech Stack

- Frontend: React 19, Vite, React Router, Tailwind CSS, Lucide React
- Backend: Node.js, Express, CORS, Axios
- Deployment: Vercel static frontend with serverless API
- PM integration: Jira REST API
- LLM integration: Groq API currently implemented in the backend

## Project Structure

```text
.
|-- api/
|   `-- index.js              # Express API and Vercel serverless export
|-- frontend/
|   |-- src/
|   |   |-- App.jsx
|   |   |-- layout/
|   |   |-- components/
|   |   `-- pages/            # Wizard, settings, fetch, review, export screens
|   |-- package.json
|   `-- vite.config.js
|-- test_plan_template/       # Existing Word test plan template
|-- ui_screenshots/           # Existing UI screenshots
|-- B.L.A.S.T_Framework.md    # Framework reference
|-- package.json              # Serverless API dependencies
|-- vercel.json               # Vercel build and routing config
`-- README.md
```

## Prerequisites

- Node.js 18 or newer
- npm
- Groq API key for real test plan generation
- Jira API token if you want live Jira fetch and push

## Local Setup

Install backend dependencies from the project root:

```bash
npm install
```

Install frontend dependencies:

```bash
cd frontend
npm install
```

On Windows PowerShell, if `npm` is blocked by execution policy, use `npm.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
```

## Run Locally

Open two terminals.

Terminal 1: start the backend API from the project root:

```bash
node api/index.js
```

The API runs at:

```text
http://localhost:3000
```

Health check:

```bash
curl http://localhost:3000/api/health
```

Terminal 2: start the frontend:

```bash
cd frontend
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

The frontend calls the backend at `http://localhost:3000` by default.

## Optional Frontend API URL

If your backend is running on another URL, create `frontend/.env.local`:

```env
VITE_API_URL=http://localhost:3000
```

Then restart the Vite dev server.

## App Configuration

Open the app and go to `Settings & Connections`.

For LLM setup:

- Provider: select `GROQ`
- Model: for example `llama-3.3-70b-versatile`
- API Key: your Groq API key

For Jira setup:

- Jira Base URL: `https://your-domain.atlassian.net`
- Email Address: your Atlassian account email
- API Token: your Atlassian API token

Settings are currently stored in browser local storage.

## API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Confirms the API is online |
| POST | `/api/fetch-issue` | Fetches a Jira issue or returns mock fallback data |
| POST | `/api/generate-plan` | Generates a Markdown test plan using the LLM |
| POST | `/api/push-jira` | Pushes the generated test plan to Jira as a comment |
| POST | `/api/push-confluence` | Placeholder/mock Confluence publish flow |

## Build and Quality Commands

Build the frontend:

```bash
cd frontend
npm run build
```

Preview the production build:

```bash
cd frontend
npm run preview
```

Run lint:

```bash
cd frontend
npm run lint
```

Current note: the frontend production build passes. The lint command currently reports existing React/ESLint issues in `DashboardLayout.jsx`, `FetchIssuesMode.jsx`, `ReviewMode.jsx`, and `SettingsMode.jsx`.

## Vercel Deployment

The project is configured for Vercel using `vercel.json`:

```json
{
  "buildCommand": "cd frontend && npm install && npm run build",
  "outputDirectory": "frontend/dist",
  "rewrites": [
    { "source": "/api/(.*)", "destination": "/api/index.js" },
    { "source": "/(.*)", "destination": "/$1" }
  ]
}
```

Vercel builds the React app from `frontend/` and serves `api/index.js` as the serverless API entry.

## GitHub Push Checklist

Before pushing to GitHub:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Make sure `.gitignore` is present so `node_modules`, local environment files, temporary files, and build output are not committed.

## Security Notes

- Do not commit real API keys, Jira tokens, `.env`, or `.env.local` files.
- Jira and LLM keys are entered in the browser UI and stored locally in browser storage.
- For production-grade usage, move sensitive token handling to a secure backend-side secret flow.

## Current Limitations

- The backend currently implements real LLM generation only for Groq.
- The UI lists Ollama and Gemini, but the API will return an error for providers that are not fully implemented.
- Confluence publishing is currently a mock/placeholder response.
- Browser local storage is convenient for demos but not ideal for enterprise secrets.
