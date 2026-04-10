# 🚀 FaultLog Play Store Deployment Guide

This guide covers the final steps to upload your **FaultLog** app to the Google Play Store.

## 1. Setup Your Accounts
- **Expo Account:** If you don't have one, go to [expo.dev](https://expo.dev/signup) and create one.
- **Google Play Console Account:** Go to [play.google.com/console](https://play.google.com/console/signup) and pay the one-time $25 fee.

## 2. Connect Your App locally 
I've already prepared your `app.json` and `eas.json`. Now, open your terminal (PowerShell or Bash) in the project folder and run:
`npx eas login`
(Log into your Expo account)

Then, configure the project once by running:
`npx eas build:configure`
(This will securely link your local code to your Expo account)

## 3. Generate the App for Google Play
To compile your final `.aab` file, run:
`npx eas build --platform android`

Once complete, it will provide a **Download Link**. Save that file—it's what you will upload to Google!

## 4. Final Submission
1. In the **Google Play Console**, create a new app called **FaultLog**.
2. Go to **Production** > **Create New Release**.
3. Upload the `.aab` file you just downloaded.
4. Follow the remaining "Store Listing" steps (screenshots, description, and privacy policy) until you see the **"Start Rollout to Production"** button.

---

### Key Information:
- **Package Name:** `com.hamza.faultlog`
- **Build Tool:** EAS (Expo Application Services)
- **File Format:** Android App Bundle (.aab)
