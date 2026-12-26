# APST

An AI study site for AP Biology, Chemistry, Environmental Science, Psychology and Physics 1: tutor, flashcards, quizzes, FRQ grading, study guides and streaks.

It is plain HTML, CSS and JavaScript in `public/`, plus one server function, `api/ai.js`, which keeps the AI key private. There is no build step.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
```

```bash
cp .env.example .env.local   # then paste your ANTHROPIC_API_KEY into .env.local
```

```bash
node --env-file=.env.local dev-server.js
```

Open http://localhost:3000. Without a key, everything works except the AI features.

## Put it on your own domain

1. Create an Anthropic API key at https://platform.claude.com and set a monthly spend limit there.
2. Put this folder in a GitHub repository and import it at https://vercel.com/new. Leave the build settings as they are.
3. In the Vercel project, open Settings, then Environment Variables, and add `ANTHROPIC_API_KEY`. Redeploy.
4. In Settings, then Domains, add the domain you bought and copy the DNS records it shows to your domain registrar.

## Limits that control your bill

| Variable | Default | What it does |
|---|---|---|
| `DAILY_LIMIT_PER_PERSON` | 25 | AI requests per visitor per day. A school that shares one internet address counts as one visitor. |
| `DAILY_LIMIT_TOTAL` | 300 | AI requests per day for the whole site |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | none | Makes the counts exact. Without them, counts reset whenever the host restarts the function. |
| `APST_MODEL` | see `api/ai.js` | Which Claude model answers |

The spend limit in the Anthropic Console is the only hard stop. Always set it.

## Change things

- Units, exam dates, starter cards, quizzes and FRQs: `public/js/content.js`. Update the exam dates each autumn.
- How the tutor writes and grades: `public/js/prompts.js`
- Colors and layout: `public/style.css`
- Privacy page: `privacy` in `public/js/app.js`

Run `npm test` after a change.

## Notes

Progress is saved in each student's browser. There are no accounts and nothing syncs between devices.

AP® and Advanced Placement® are trademarks registered by the College Board, which is not affiliated with, and does not endorse, this site.
