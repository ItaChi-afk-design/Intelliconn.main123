# IntelliConn App - EAS Build Guide

Your project is ready to build! Follow these steps to create downloadable APK and IPA files.

## Step 1: Create an EAS Account
1. Go to https://expo.dev
2. Click "Sign Up"
3. Create an account with your email (or GitHub/Google)
4. Verify your email

## Step 2: Log In to EAS CLI
Open PowerShell and run:
```powershell
cd "c:\Users\Billy\Downloads\intelliconn-app-main"
eas login
```
- A browser window will open
- Log in with your EAS account
- Authorize the CLI
- Return to PowerShell (should show "Logged in as...")

## Step 3: Link Your Project to EAS
The project ID is already in `eas.json`:
```json
"projectId": "d9712aa8-805a-4be6-8269-9da334959738"
```

If needed, manually link with:
```powershell
eas project:info
```

## Step 4: Build for Android (APK)
Create a downloadable Android APK:

```powershell
eas build --platform android --auto-submit
```

**Build Options:**
- `--platform android` - Build for Android only
- `--profile production` - Optimized production build
- `--wait` - Wait for build to complete (may take 10-30 minutes)

Example:
```powershell
eas build --platform android --profile production --wait
```

## Step 5: Build for iOS (IPA)
Create a downloadable iOS IPA:

```powershell
eas build --platform ios --profile production --wait
```

**Note:** iOS builds require:
- An Apple Developer Account (paid: $99/year)
- A valid provisioning profile in your EAS account

## Step 6: Download Your Builds

Once the build completes, EAS will provide a download link.

### Option A: Download from EAS Dashboard
1. Go to https://expo.dev
2. Log in
3. Select your project
4. Click "Builds"
5. Find your build and click the download link

### Option B: Download from Terminal
```powershell
eas build:list
```
- Find your build ID
- Click the artifact URL to download

## Step 7: Install on Your Device

### Android APK
1. Download the APK file
2. Transfer to your Android phone
3. Open the APK file
4. Allow installation from unknown sources
5. Install the app

### iOS IPA
1. Download the IPA file
2. Use **Xcode** or **Transporter** app to install
3. Or upload to TestFlight for testing

---

## Troubleshooting

### "Not logged in" error
```powershell
eas logout
eas login
```

### "Project not linked"
```powershell
eas project:create
```

### Build fails
Check your `app.json` and `eas.json` files are valid JSON.

### Vulnerabilities warnings
These are low-priority. The app will still build fine.

---

## Build Duration
- Android: 5-15 minutes
- iOS: 10-30 minutes

**Your builds will be available for download even after you close the terminal!** Just log into https://expo.dev to download anytime.
