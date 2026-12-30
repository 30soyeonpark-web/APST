# APST

A free study guide for AP Biology, Chemistry, Environmental Science, Psychology, Physics 1, Physics 2, Physics C: Mechanics and Physics C: E&M. Every topic on the College Board's official unit lists has a lesson with diagrams, worked examples, key words and common mistakes. Students can highlight the notes in five colors, open a book of extra worked examples on every topic, and download one topic or a whole unit as a PDF. Every unit has practice questions with answers students can show or hide. Each course has a timed mock exam in the real format and a weekly study plan that counts back from the exam date.

It is plain HTML, CSS and JavaScript in `public/`, plus one small server function, `api/config.js`, that tells the page whether accounts are on. There is no build step, no AI and nothing to pay for.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
node dev-server.js
```

Open http://localhost:3000.

## Put it on your own domain

1. Import this repository at https://vercel.com/new. Leave the build settings as they are.
2. In Settings, then Domains, add the domain you bought and copy the DNS records it shows to your domain registrar.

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

## Change things

- Units, topics, exam dates, exam format and score data: `public/js/syllabus.js`. Update the dates and scores each autumn from the College Board pages listed there.
- Lessons: `public/lessons/<course>-<unit>.js`. Practice questions: `public/practice/<course>-<unit>.js`. The writing format is explained at the top of `public/js/lesson.js`.
- College Board questions: `public/js/pastlist.js` lists each question's official PDF, page, points and topics. Each summer, add the new year's free-response questions and take out the oldest year once the College Board removes it. Never copy the questions themselves.
- Free-response questions: every unit needs at least 15, counting the official ones, and a test checks this. When an old year goes away, add new questions at the end of `public/practice/<course>-<unit>.js`. New ones always go last, because saved progress is matched by position.
- Mock exams: `public/mock/<course>-1.js` holds the multiple-choice questions, in the same writing format. The free-response half uses the College Board sets from 2025 on, so it updates with `pastlist.js`. The pages are in `public/js/mock.js`.
- Extra worked examples: `public/examples/<course>-<unit>.js`, shown as a book by `public/js/notebook.js` (page turning is in `flip.js`).
- Highlighter pens: `public/js/notes.js`
- PDF downloads: `public/js/printout.js` is the Download window, `sheet.js` lays out the pages and `pdf.js` writes the file. The PDF fonts are in `public/fonts/pdf`, made by `tools/pdf-fonts.py`.
- The weekly plan and mock exam scoring: `public/js/study.js`
- Colors and layout: `public/style.css`
- Logo and icons: `public/js/art.js` and `public/apst-ring.svg`. Sounds: `public/js/chime.js`
- The interactive science toys: `public/js/toys.js`. The model on the front page: `public/js/model.js`. The sample book: `public/js/book.js`
- The About page: `public/js/about.js` holds the words and the five things to try, and `ring.js` draws the logo that comes apart.
- The course drawings and progress rings: `public/js/emblem.js`. The 100 dots of exam scores: `dots.js`. The front page samples and score scale: `front.js`. The confetti: `play.js`
- Privacy page: `privacy` in `public/js/app.js`

Run `npm test` after a change. It checks that every topic has a lesson with a picture and key words, that every question has four different choices and an explanation, that the sums in the answers are right, that each mock exam matches the real number of questions and unit weights, that labels fit inside their diagrams, that every topic has extra examples, and that the PDF files are built correctly.

## Notes

With accounts on, progress is saved to the student's account and follows them between devices. With accounts off, it stays in their browser.

The lessons and questions are original. AP® and Advanced Placement® are trademarks registered by the College Board, which is not affiliated with, and does not endorse, this site.
