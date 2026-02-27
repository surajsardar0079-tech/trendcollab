# TrendCollab | Brand & Influencer Ecosystem

TrendCollab is a high-end, secure platform connecting trend-setting brands with top-tier influencers. This project is built with Next.js 15, React, Tailwind CSS, and Firebase.

## How to Push to GitHub

To deploy your app using Firebase App Hosting, you first need to push your code to a GitHub repository. Follow these steps in your terminal:

1. **Initialize Git**:
   ```bash
   git init
   ```

2. **Add all files**:
   ```bash
   git add .
   ```

3. **Commit your changes**:
   ```bash
   git commit -m "Initial commit of TrendCollab"
   ```

4. **Create a GitHub Repository**:
   - Go to [github.com/new](https://github.com/new).
   - Give it a name (e.g., `trendcollab-app`).
   - Click **Create repository**.

5. **Link and Push**:
   - Copy the URL of your new repository.
   - Run these commands (replace `<your-repo-url>` with the URL you copied):
   ```bash
   git remote add origin <your-repo-url>
   git branch -M main
   git push -u origin main
   ```

## How to Deploy with Firebase App Hosting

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
- **Database**: Firebase Firestore
- **Auth**: Firebase Authentication (Anonymous + Email)
- **AI**: Google Genkit (for Opportunity Matching)
