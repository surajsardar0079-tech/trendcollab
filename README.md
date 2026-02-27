# TrendCollab | Brand & Influencer Ecosystem

TrendCollab is a high-end, secure platform connecting trend-setting brands with top-tier influencers using AI-powered matching and escrow-protected syncs.

## 🚀 Final Steps to Push to GitHub

If you have already created your repository on GitHub and copied the URL, run these final commands in your **Terminal**:

### Step 1: Link and Push
Replace `<URL>` with the link you copied (e.g., `https://github.com/username/repo.git`):

```bash
git remote add origin <URL>
git branch -M main
git push -u origin main
```

### Step 2: What to expect
*   **Username/Password:** If GitHub asks for a password, use a **Personal Access Token (PAT)**. GitHub no longer accepts account passwords for terminal pushes.
*   **Success:** Once you see a message like `Branch 'main' set up to track remote branch 'main' from 'origin'`, your code is live!

---

## ☁️ How to Deploy with Firebase App Hosting

Now that your code is on GitHub:

1.  Go to the [Firebase Console](https://console.firebase.google.com/).
2.  Select your **TrendCollab** project.
3.  In the left sidebar, go to **Build > App Hosting**.
4.  Click **Get Started**.
5.  Connect your GitHub account and select the `trendcollab-app` repository.
6.  Follow the setup wizard. Firebase will automatically build and deploy your Next.js app to a live URL.

## Technical Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + ShadCN UI
- **Database**: Firebase Firestore (Live Beta Tracking)
- **Auth**: Firebase Authentication (Anonymous Sync)
- **AI**: Google Genkit (Synergy Scan Engine)