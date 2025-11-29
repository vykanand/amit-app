# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Set Your URL

Edit `src/app/home/home.page.ts` and change:

```typescript
webviewUrl = "https://your-website-here.com";
```

### 3️⃣ Run the App

**In Browser (for testing):**

```bash
npm start
```

**On Android:**

```bash
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

**On iOS (Mac only):**

```bash
npm run build
npx cap add ios
npx cap sync ios
npx cap open ios
```

## 🧪 Test with Sample Page

1. Use the included `test-page.html`:

```bash
npx http-server . -p 8080
```

2. Set URL in `home.page.ts`:

```typescript
webviewUrl = "http://localhost:8080/test-page.html";
```

3. Run the app and test payments & notifications!

## 📱 Use in Your Website

Add this code to your website (inside iframe):

```javascript
// Send payment request
window.parent.postMessage(
  {
    type: "payment",
    action: "process",
    data: { amount: 100, currency: "USD" },
  },
  "*"
);

// Listen for response
window.addEventListener("message", (event) => {
  if (event.data.type === "paymentResult") {
    console.log("Payment success!", event.data);
  }
});
```

For complete documentation, see [README.md](README.md)
