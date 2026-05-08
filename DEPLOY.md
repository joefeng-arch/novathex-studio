# Deployment Guide

Step-by-step guide to deploy Novathex Studio to production.

## Prerequisites

- [x] Domain registered: novathexstudio.com
- [x] DNS managed by Cloudflare
- [x] Email Routing configured
- [ ] GitHub account
- [ ] Code pushed to GitHub
- [ ] Cloudflare Pages connected

## Deployment Steps

### 1. Initialize Git Repository

Open terminal in project folder:

```bash
cd E:\novathex-studio
git init
git add .
git commit -m "Initial commit: Novathex Studio website"
```

### 2. Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `novathex-studio`
3. Set to **Private** (recommended)
4. Don't initialize with README (we have one)
5. Click "Create repository"

### 3. Push to GitHub

```bash
git remote add origin https://github.com/joefeng-arch/novathex-studio.git
git branch -M main
git push -u origin main
```

If asked for credentials:
- Username: your GitHub username
- Password: use a Personal Access Token (not your GitHub password)
  - Generate at: https://github.com/settings/tokens
  - Scope: `repo` (full control of private repositories)

### 4. Connect Cloudflare Pages

1. Go to https://dash.cloudflare.com
2. Left menu → **Workers & Pages**
3. Click **Create Application** → **Pages** tab → **Connect to Git**
4. Authorize Cloudflare to access GitHub
5. Select repository: `novathex-studio`
6. Configure build settings:
   - **Project name**: `novathex-studio`
   - **Production branch**: `main`
   - **Build command**: (leave empty)
   - **Build output directory**: `/`
7. Click **Save and Deploy**

### 5. Wait for First Deployment

- Cloudflare will build and deploy (usually 1-2 minutes)
- You'll get a temporary URL like `novathex-studio.pages.dev`
- Visit it to verify everything works

### 6. Connect Custom Domain

1. In Cloudflare Pages → Your project → **Custom domains** tab
2. Click **Set up a custom domain**
3. Enter: `novathexstudio.com`
4. Click **Continue**
5. Click **Activate domain**

Cloudflare will automatically:
- Add CNAME records
- Issue SSL certificate
- Route traffic

### 7. Set up www Redirect (Optional)

To make `www.novathexstudio.com` also work:

1. Click **Set up a custom domain** again
2. Enter: `www.novathexstudio.com`
3. Cloudflare will set up redirect to apex domain

### 8. Test Everything

- [ ] Visit https://novathexstudio.com → should load with HTTPS
- [ ] Test contact form submission
- [ ] Check mobile responsiveness
- [ ] Verify SSL certificate (green padlock)

## Updating the Website

After making code changes:

```bash
git add .
git commit -m "Update: [describe what changed]"
git push origin main
```

Cloudflare Pages will automatically rebuild and deploy within 1-2 minutes.

## Troubleshooting

### Form not sending?
- Check Web3Forms access key in `index.html`
- Verify network tab in browser DevTools

### Site not loading?
- Check Cloudflare Pages deployment logs
- Verify DNS in Cloudflare dashboard

### SSL error?
- Wait 5-15 minutes for SSL to provision
- Check SSL/TLS settings in Cloudflare → set to "Full"

## Performance Tips

- Optimize images before uploading (use TinyPNG)
- Keep video file sizes small (use YouTube embed instead of self-hosting)
- Cloudflare automatically minifies HTML/CSS/JS

## Support

Email: hello@novathexstudio.com