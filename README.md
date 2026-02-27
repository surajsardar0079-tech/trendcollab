# TrendCollab | Brand & Influencer Ecosystem

TrendCollab is a high-end, secure platform connecting trend-setting brands with top-tier influencers using AI-powered matching and escrow-protected syncs.

## 🚀 How to Push to GitHub

Follow these steps to get your code into a GitHub repository so you can deploy it.

### Step 1: Initialize Git
Open the **Terminal** in this workspace and run:
```bash
git init
```

### Step 2: Stage and Commit
Add all your files and create your first version:
```bash
git add .
git commit -m "Initial commit of TrendCollab ecosystem"
```

### Step 3: Create a Repository on GitHub
1. Log in to [github.com](https://github.com/).
2. Click the **+** icon in the top right and select **New repository**.
3. Name it `trendcollab-app`.
4. Leave it as "Public" or "Private" and click **Create repository**.
5. Copy the **HTTPS URL** provided (e.g., `https://github.com/your-username/trendcollab-app.git`).

### Step 4: Link and Push
In your terminal, replace `<your-repo-url>` with the URL you just copied:
```bash
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```

---

## ☁️ How to Deploy with Firebase App Hosting

Once your code is on GitHub:

1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Select your **TrendCollab** project.
3. In the left sidebar, go to **Build > App Hosting**.
4. Click **Get Started**.
5. Connect your GitHub account and select the `trendcollab-app` repository.
6. Follow the setup wizard. Firebase will automatically build and deploy your Next.js app to a live URL.

## Technical Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + ShadCN UI
- **Database**: Firebase Firestore (Live Beta Tracking)
- **Auth**: Firebase Authentication (Anonymous Sync)
- **AI**: Google Genkit (Synergy Scan Engine)
