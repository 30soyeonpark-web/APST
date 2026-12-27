# APST

An AI study site for AP Biology, Chemistry, Environmental Science, Psychology and Physics 1: tutor, flashcards, quizzes, FRQ grading, unit checklists and streaks.

It is plain HTML, CSS and JavaScript in `public/`, plus two small server functions in `api/`. `ai.js` keeps the AI key private, and `config.js` tells the page what is switched on. There is no build step.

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

## Turn on accounts

Accounts run on [Supabase](https://supabase.com), which stores passwords safely and keeps each student's progress. Until both settings in step 5 exist, the site stays open to everyone without a log in. Once they exist, students must log in to study.

1. Create a project at https://supabase.com/dashboard.
2. Open SQL Editor, paste all of `supabase/setup.sql`, and press Run.
3. Open Authentication, URL Configuration. Set Site URL to your site, such as `https://apst.vercel.app`, and add `https://apst.vercel.app/**` under Redirect URLs. Do this again if you change domain.
4. Set up at least one way to log in, under Authentication, Sign In / Providers:
   - **Google** (free): follow https://supabase.com/docs/guides/auth/social-login/auth-google and paste the Client ID and Secret.
   - **Apple** (needs a paid Apple Developer account, and a new secret key every 6 months): https://supabase.com/docs/guides/auth/social-login/auth-apple
   - **Email and password**: on by default, but Supabase's own email service only writes to your project's team. For real students, connect an email service: https://supabase.com/docs/guides/auth/auth-smtp. Without one, confirmation and password reset emails don't arrive.
5. In Vercel, add `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` (Supabase, Settings, API Keys). Never use the secret key. Redeploy.

The Google and Apple buttons appear by themselves once each one is switched on in Supabase. Email sign-up accepts only the addresses listed in `EMAIL_DOMAINS` in `public/js/auth.js`.

## Limits that control your bill

| Variable | Default | What it does |
|---|---|---|
| `DAILY_LIMIT_PER_PERSON` | no limit | AI requests per student per day. If you set one, students see how many are left. Counted by account, or by internet address while accounts are off. |
| `DAILY_LIMIT_TOTAL` | 300 | AI requests per day for the whole site |
| `FREE_AI` | tests only | `on` tries Vercel's free monthly AI credit before Claude; `off` never uses it. Don't buy AI credit on Vercel: that ends the free credit. |
| `FREE_AI_MODEL` | see `api/_free.js` | Which model the free credit pays for. It must be on https://vercel.com/ai-gateway/models?freeTier=true |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | none | Makes the counts exact while accounts are off. Without them, counts reset whenever the host restarts the function. With accounts on, Supabase keeps exact counts. |
| `APST_MODEL` | see `api/ai.js` | Which Claude model answers |

The spend limit in the Anthropic Console is the only hard stop. Always set it.

## Change things

- Units, exam dates, starter cards, quizzes and FRQs: `public/js/content.js`. Update the exam dates each autumn.
- How the tutor writes and grades: `public/js/prompts.js`
- Colors and layout: `public/style.css`. Course colors are in `public/js/content.js`.
- Logo and icons: `public/js/art.js` and `public/apst-ring.svg`. Sounds: `public/js/chime.js`
- Unit checklists (what students need to know): `public/js/checklists.js`
- The interactive science toys: `public/js/toys.js`. The model on the front page: `public/js/model.js`. The sample book: `public/js/book.js`
- Privacy page: `privacy` in `public/js/app.js`

Run `npm test` after a change.

## Notes

With accounts on, progress is saved to the student's account and follows them between devices. With accounts off, it stays in their browser.

AP® and Advanced Placement® are trademarks registered by the College Board, which is not affiliated with, and does not endorse, this site.
