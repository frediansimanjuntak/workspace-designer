# Deployment Guide

Follow these steps to get the app on GitHub and live on Vercel.

---

## 1. Unzip & verify locally (optional but recommended)

```bash
unzip workspace-designer.zip
cd workspace-designer
npm install
npm run dev      # open http://localhost:3000 to test
```

> Note: a `.git` folder with one commit is already included, so you can skip
> `git init`. If you'd rather start fresh, delete `.git` and run `git init`.

---

## 2. Push to GitHub

Create a new **empty** repo on GitHub (no README/license — the project already
has them). Then, from inside the `workspace-designer` folder:

```bash
# set your identity if this machine doesn't have it configured
git config user.email "you@example.com"
git config user.name  "Your Name"

# point at your new repo (swap in YOUR username + repo name)
git remote add origin https://github.com/YOUR_USERNAME/workspace-designer.git

git branch -M main
git push -u origin main
```

If `git remote add origin` errors with "remote origin already exists", run:

```bash
git remote set-url origin https://github.com/YOUR_USERNAME/workspace-designer.git
git push -u origin main
```

---

## 3. Add `desent-bot` as a collaborator

On GitHub:

1. Open your repo
2. **Settings** → **Collaborators** (left sidebar) → **Add people**
3. Enter `desent-bot`, select it, and send the invite

---

## 4. Deploy to Vercel

**Option A — Dashboard (easiest):**

1. Go to https://vercel.com/new
2. **Import** your `workspace-designer` GitHub repo
3. Vercel auto-detects Next.js — leave all defaults
4. Click **Deploy**
5. After ~1 min you get a public URL like
   `https://workspace-designer-xxxx.vercel.app`

**Option B — Vercel CLI:**

```bash
npm i -g vercel
vercel            # follow prompts, accept defaults
vercel --prod     # promote to production / get the public URL
```

Every future `git push` to `main` auto-deploys.

---

## 5. Submit

Send over:
- The GitHub repo URL (with `desent-bot` added)
- The public Vercel URL

---

## Troubleshooting

- **Build fails on Vercel?** Make sure Node 18+ is selected (Vercel default
  is fine). The project uses Next.js 16 + Tailwind v4.
- **Fonts not loading?** They load at runtime from Google Fonts via a
  stylesheet `<link>` — no build-time fetch needed, works on any host.
- **Want to change products/prices?** Edit `src/lib/catalog.ts` — the scene
  and checkout update automatically.
