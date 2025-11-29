# ✅ Installation & Verification Checklist

## Pre-Installation Checks

- [ ] Node.js installed (v16 or higher) - Check: `node --version`
- [ ] npm installed - Check: `npm --version`
- [ ] You're in the correct directory: `c:\dev\amit-app`

## Installation Steps

### 1. Install Dependencies

```bash
cd c:\dev\amit-app
npm install
```

**Expected Result:**

- ✅ No errors
- ✅ `node_modules` folder created
- ✅ All packages installed successfully

**If errors occur:**

- Try: `npm install --legacy-peer-deps`
- Or: Delete `package-lock.json` and try again

### 2. Verify Installation

```bash
npm list @ionic/angular
npm list @capacitor/core
```

**Expected Result:**

- ✅ Both packages show installed versions

### 3. Build the Project

```bash
npm run build
```

**Expected Result:**

- ✅ Build completes successfully
- ✅ `www` folder created with compiled files

## Configuration Steps

### 1. Set Your WebView URL

- [ ] Open `src/app/home/home.page.ts`
- [ ] Find line 13: `webviewUrl = 'https://example.com';`
- [ ] Change to your URL: `webviewUrl = 'https://your-website.com';`
- [ ] Save the file

### 2. (Optional) Test with Test Page

- [ ] Keep URL as: `webviewUrl = 'http://localhost:8080/test-page.html';`
- [ ] Run: `npx http-server . -p 8080` (in a separate terminal)
- [ ] Continue with next steps

## Testing Steps

### Browser Test (Recommended First)

```bash
npm start
```

**Expected Result:**

- ✅ Browser opens at `http://localhost:8100`
- ✅ Iframe loads your URL
- ✅ No console errors
- ✅ Page displays correctly

**Verification:**

- [ ] Iframe appears full-screen
- [ ] Your website loads inside iframe
- [ ] No error messages in browser console
- [ ] Page is responsive

### Android Test

#### Initial Setup

```bash
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

**Expected Result:**

- ✅ Android Studio opens
- ✅ Project loads without errors
- ✅ Gradle sync succeeds

#### Run on Device/Emulator

- [ ] Click "Run" button in Android Studio
- [ ] Select device/emulator
- [ ] App installs and launches
- [ ] Iframe displays correctly
- [ ] Test payment feature (if using test page)
- [ ] Test notification feature (if using test page)

### iOS Test (Mac Only)

#### Initial Setup

```bash
npm run build
npx cap add ios
npx cap sync ios
npx cap open ios
```

**Expected Result:**

- ✅ Xcode opens
- ✅ Project loads without errors
- ✅ Pod install succeeds

#### Run on Device/Simulator

- [ ] Select device/simulator in Xcode
- [ ] Click "Play" button
- [ ] App installs and launches
- [ ] Iframe displays correctly
- [ ] Test payment feature (if using test page)
- [ ] Test notification feature (if using test page)

## Feature Verification

### WebView Feature

- [ ] Iframe loads immediately
- [ ] Full-screen display (no margins)
- [ ] URL loads correctly
- [ ] No loading errors

### Payment Feature (with test page)

- [ ] Click "Process Payment" button
- [ ] Payment result appears after 2 seconds
- [ ] Transaction ID is generated
- [ ] Success message displays

### Push Notification Feature (Native Only)

- [ ] Permission request appears on first launch
- [ ] Click "Allow" on permission dialog
- [ ] Push token appears in console
- [ ] (Optional) Send test notification from test page

### Communication Feature

- [ ] "App Ready" message appears (check console)
- [ ] Messages sent from iframe reach native app
- [ ] Responses return to iframe
- [ ] No message errors in console

## Troubleshooting Checklist

### Build Errors

- [ ] Try: `rm -rf node_modules package-lock.json; npm install`
- [ ] Check Node.js version: `node --version` (should be 16+)
- [ ] Check npm version: `npm --version`
- [ ] Try: `npm install --legacy-peer-deps`

### Iframe Not Loading

- [ ] Check URL is correct in `home.page.ts`
- [ ] Verify URL is accessible in browser
- [ ] Check CORS settings on your website
- [ ] Check X-Frame-Options header
- [ ] Try with test page first

### Push Notifications Not Working

- [ ] Running on real device (not browser)
- [ ] Permissions granted
- [ ] Firebase configured (for production)
- [ ] Check Capacitor sync: `npx cap sync`

### Payment Not Working

- [ ] Check console for errors
- [ ] Verify postMessage communication
- [ ] Test with included test page first
- [ ] Check message format

### Android Build Errors

- [ ] Update Android Studio
- [ ] Sync Gradle files
- [ ] Check Java version (JDK 11 or 17)
- [ ] Run: `npx cap sync android`

### iOS Build Errors

- [ ] Run: `pod install` in ios folder
- [ ] Update Xcode
- [ ] Check signing certificates
- [ ] Run: `npx cap sync ios`

## Final Verification

After all tests pass:

- [ ] App launches successfully
- [ ] WebView loads your URL
- [ ] No console errors
- [ ] Full-screen display works
- [ ] Communication works (if using test page)
- [ ] Payment integration works (if using test page)
- [ ] Push notifications work (on device)
- [ ] App is responsive
- [ ] No crashes or freezes

## Success Indicators

✅ **Browser Test Passed** - Iframe loads, no errors
✅ **Android Test Passed** - App runs on device/emulator
✅ **iOS Test Passed** - App runs on device/simulator (Mac only)
✅ **Communication Works** - postMessage working
✅ **Features Work** - Payment and notifications tested

## Quick Commands Reference

```bash
# Install
npm install

# Build
npm run build

# Run in browser
npm start

# Android
npx cap sync android
npx cap open android

# iOS
npx cap sync ios
npx cap open ios

# Serve test page
npx http-server . -p 8080

# Clean rebuild
rm -rf node_modules www
npm install
npm run build
```

## Need Help?

1. ✅ Check `README.md` - Complete documentation
2. ✅ Check `USAGE.md` - Integration examples
3. ✅ Check `QUICKSTART.md` - Quick start guide
4. ✅ Check browser console - Error messages
5. ✅ Check `test-page.html` - Working example

## Post-Installation Tasks

After successful installation:

1. **Customize URL**: Change `webviewUrl` in `home.page.ts`
2. **Add Icons**: Replace icons in `src/assets/icon/`
3. **Configure Push**: Set up Firebase (production)
4. **Configure Payment**: Add payment SDK (production)
5. **Update App ID**: Change in `capacitor.config.ts`
6. **Add Origin Validation**: Secure postMessage (production)

## All Done! 🎉

If all checkboxes are ticked, your app is:

- ✅ Fully installed
- ✅ Properly configured
- ✅ Tested and working
- ✅ Ready for customization
- ✅ Ready for deployment (after production setup)

---

**Questions?** Check the documentation files in this directory!
