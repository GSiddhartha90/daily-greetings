# Daily Greetings App — Session Notes 🐶
**Date:** 2026-04-13
**Project:** Daily Greetings Webapp

---

## 📍 What We Built
A vibrant webapp that gives each of your 6 team members a **unique greeting every day** from a pool of 140+ greetings. Editable names, shuffle preview, responsive design, Walmart colors.

## 🔗 Links
- **GitHub Repo:** https://github.com/GSiddhartha90/daily-greetings
- **Vercel Dashboard:** https://vercel.com (check your projects for the live URL)
- **Local Code:** `/Users/g0s01ms/workspace/daily-greetings`

## 🛠️ Tech Stack
- Pure HTML + Tailwind CDN + Vanilla JS (zero build step)
- Vercel for hosting (auto-deploys on git push)
- GitHub for source control

## 📁 File Structure
```
daily-greetings/
├── index.html       # Main page w/ modals
├── app.js           # Core logic (rendering, editing, localStorage)
├── greetings.js     # 140+ greeting strings
├── vercel.json      # Vercel routing config
└── .gitignore
```

## 🔑 Setup Steps (for reference)
1. Installed GitHub CLI (`gh`) from Walmart artifact proxy
2. Authenticated via `gh auth login --web` (device code flow)
3. Created repo: `gh repo create daily-greetings --public`
4. Pushed code to GitHub
5. Connected GitHub to Vercel:
   - Login Connections: `vercel.com/account/login-connections`
   - GitHub App Install: `github.com/apps/vercel/installations/new`
6. Imported & deployed on Vercel

## 🔄 To Update
```bash
cd /Users/g0s01ms/workspace/daily-greetings
# Make changes, then:
git add -A && git commit -m "your message" && git push
# Vercel auto-deploys on push!
```

## 💡 Future Ideas
- Add confetti animation on page load
- Dark mode toggle
- Slack integration to send daily greetings
- Add more greeting categories (holidays, birthdays)
- Team photo avatars
