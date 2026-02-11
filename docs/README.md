# Zingaro AI - Video Generation Project

## Overview
A 60-second 4K promotional video for Zingaro AI built with Remotion (React-based video framework).

---

## Tech Stack
- **Remotion** - React-based video rendering
- **React Icons** - Integration logos
- **TypeScript** - Type safety
- **Satoshi Font** - Typography

---

## Project Structure
```
zingaro-intro-video/
├── src/
│   ├── components/
│   │   ├── OpeningHook.tsx      # Opening scene (0-6s)
│   │   ├── WorkflowShowcase.tsx # Workflows (6-22s)
│   │   ├── IntegrationsScene.tsx # Integrations (22-31s)
│   │   ├── MetricsScene.tsx     # Metrics (31-39s)
│   │   ├── UseCaseGrid.tsx      # Industries (39-50s)
│   │   ├── CTAScene.tsx         # Call to action (50-60s)
│   │   └── SceneHeader.tsx      # Persistent header
│   ├── Root.tsx                 # Composition registry
│   └── ZingaroIntro.tsx         # Main video composition
├── public/
│   ├── logo.png                 # Zingaro AI logo
│   └── logos/                   # Integration SVG logos
├── docs/                        # Documentation
├── out/                         # Rendered videos (gitignored)
└── voiceover-script.txt         # Voiceover script
```

---

## Commands

### Install Dependencies
```bash
npm install
```

### Preview Video
```bash
npx remotion studio
```

### Render Video
```bash
npx remotion render ZingaroIntro out/zingaro-final.mp4 --codec=h264
```

### Render Single Frame
```bash
npx remotion still ZingaroIntro out/frame.png --frame=500
```

### Check TypeScript
```bash
npx tsc --noEmit
```

---

## Video Specs
| Property | Value |
|----------|-------|
| Resolution | 3840 x 2160 (4K) |
| Duration | 60 seconds |
| FPS | 30 |
| Codec | H.264 |
| Format | MP4 |

---

## Push to GitHub

### Option 1: HTTPS (Recommended)
```bash
git remote set-url origin https://github.com/USERNAME/REPO.git
git push -u origin main
```
When prompted, use Personal Access Token as password.

### Option 2: SSH
```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your_email@example.com"

# Copy public key
cat ~/.ssh/id_ed25519.pub

# Add to GitHub: Settings → SSH Keys → New SSH Key

# Set remote to SSH
git remote set-url origin git@github.com:USERNAME/REPO.git
git push -u origin main
```

### Create Personal Access Token
1. GitHub → Settings → Developer Settings
2. Personal Access Tokens → Tokens (classic)
3. Generate new token
4. Select `repo` scope
5. Copy token and use as password

---

## Scenes Breakdown

| Scene | Duration | Content |
|-------|----------|---------|
| Opening | 0-6s | Logo + Tagline |
| Workflows | 6-22s | 4 voice agent workflows |
| Integrations | 22-31s | 8 integration cards |
| Metrics | 31-39s | 5 key metrics |
| Industries | 39-50s | 9 industry use cases |
| CTA | 50-60s | Call to action + loop fade |

---

## Customization

### Change Colors
Edit the color values in each component:
- Primary: `#ff8c00` (Orange)
- Text: `#1a1a2e` (Dark)
- Background: `#ffffff` (White)

### Add New Integration
1. Add icon to `public/logos/`
2. Update `IntegrationsScene.tsx` array

### Change Duration
Edit `src/Root.tsx`:
```tsx
durationInFrames={1800} // 60 seconds at 30fps
```

---

## Voiceover
See `voiceover-script.txt` for the full script with timestamps.
