
# TrendCollab | Brand & Influencer Ecosystem

TrendCollab is a high-end, secure platform connecting trend-setting brands with top-tier influencers using AI-powered matching and escrow-protected syncs.

## 🛠️ How to View Your App (Local Test)
To see your changes immediately:
1.  **Open Terminal**: Click the **Terminal** tab at the bottom.
2.  **Start the Server**: Type:
    ```bash
    npm run dev
    ```
3.  **Open Preview**: Wait for the terminal to say "Ready". Then click the **Preview** button in the top toolbar of Firebase Studio.

---

## 🚀 How to Push to GitHub (Fixing the "Rejected" Error)
If you saw an error saying `[rejected] main -> main (fetch first)`, it's because GitHub has files that your local computer doesn't. 

**Run this command to fix it and force your code to GitHub:**
```bash
git push -f origin main
```

### Full Step-by-Step for Push:
1.  **Stop the app**: Press `Ctrl + C` in the terminal.
2.  **Add your files**: `git add .`
3.  **Save your changes**: `git commit -m "Initial commit of TrendCollab ecosystem"`
4.  **Connect to your URL**: (Only if not already done) `git remote add origin https://github.com/surajsardar0079-tech/trendcollab`
5.  **Force the upload**: `git push -f origin main`

---

## ☁️ How to Deploy (Live URL)
1.  **Upgrade to Blaze**: Click the **Upgrade** button in the bottom-left of the Firebase Console.
2.  **Go to App Hosting**: In the left sidebar, navigate to **Build > App Hosting**.
3.  **Connect GitHub**: Select your `trendcollab` repository and follow the wizard.

## Technical Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + ShadCN UI
- **Database**: Firebase Firestore
- **AI**: Google Genkit (Synergy Scan Engine)
