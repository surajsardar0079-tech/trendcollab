# TrendCollab | Brand & Influencer Ecosystem

TrendCollab is a high-end, secure platform connecting trend-setting brands with top-tier influencers using AI-powered matching and escrow-protected syncs.

## 🚀 How to Push to GitHub

Follow these steps exactly in your terminal. **Do NOT type the word "bash" or any backticks (`)**.

### Step 1: Open the Terminal
Look at the **bottom of your screen**. Click the tab that says **Terminal**.
*If you don't see it, go to the top menu: **Terminal > New Terminal**.*

### Step 2: Initialize Git
Type this and press Enter:
```
git init
```

### Step 3: Stage and Commit
Type these two lines (press Enter after each):
```
git add .
git commit -m "Initial commit of TrendCollab ecosystem"
```
*If it says "nothing to commit", you have already finished this step!*

### Step 4: Create a Repository on GitHub
1.  Log in to [github.com](https://github.com/).
2.  Click the **+** icon (top right) and select **New repository**.
3.  Name it `trendcollab-app`.
4.  Click **Create repository**.
5.  Copy the **HTTPS URL** provided (e.g., `https://github.com/username/repo.git`).

### Step 5: Link and Push (Final Step)
In your terminal, replace `<URL>` with the link you just copied and press Enter after each line:

1. **Link your repo:**
```
git remote add origin <URL>
```
2. **Set the branch name:**
```
git branch -M main
```
3. **Upload the code:**
```
git push -u origin main
```

---

## ☁️ How to Deploy with Firebase App Hosting

Once your code is on GitHub:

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
