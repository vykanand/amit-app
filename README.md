# 🚀 Ionic WebView App with Payment & Push Notifications

A minimal Ionic Angular app that loads a URL in an iframe with full support for:

- 💳 Payment gateway integration (Stripe, PayPal, generic)
- 🔔 Push notifications via Capacitor
- 📱 Bidirectional communication between iframe and native app
- ⚡ Simple, clean, production-ready code

## 📋 Features

- **WebView Integration**: Full-screen iframe with customizable URL
- **Payment Gateway**: Process payments from iframe via postMessage
- **Push Notifications**: Native push notification support with Capacitor
- **Message Handler**: Complete communication bridge between web and native
- **Cross-Platform**: Works on iOS, Android, and web

## 🔧 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Ionic CLI: `npm install -g @ionic/cli`
- For iOS: Xcode and CocoaPods
- For Android: Android Studio and JDK

## 📦 Installation

1. **Install dependencies:**

```bash
cd c:\dev\amit-app
npm install
```

2. **Build the web app:**

```bash
npm run build
```

3. **Initialize Capacitor (first time only):**

```bash
npx cap init
```

4. **Add platforms:**

```bash
# For Android
npx cap add android

# For iOS (Mac only)
npx cap add ios
```

5. **Sync Capacitor:**

```bash
npx cap sync
```

## ⚙️ Configuration

### 1. Change WebView URL

Edit `src/app/home/home.page.ts`:

```typescript
webviewUrl = "https://your-website.com";
```

### 2. Configure Push Notifications

**For Android:**

- Add `google-services.json` to `android/app/`
- Follow: https://capacitorjs.com/docs/guides/push-notifications-firebase

**For iOS:**

- Enable Push Notifications in Xcode capabilities
- Configure APNs certificates in Apple Developer

### 3. Configure Payment Gateway

The app includes placeholder payment integration. To use real payments:

**Stripe:**

```bash
npm install @stripe/stripe-js
```

**PayPal:**

```bash
npm install @paypal/paypal-js
```

Then update `src/app/services/payment.service.ts` with your API keys.

## 🚀 Running the App

### Development (Browser)

```bash
npm start
# or
ionic serve
```

### Android

```bash
npx cap sync android
npx cap open android
```

Then run from Android Studio

### iOS (Mac only)

```bash
npx cap sync ios
npx cap open ios
```

Then run from Xcode

## 📱 Communication API

### From Iframe to Native App

Your website (inside the iframe) can communicate with the native app using `postMessage`:

#### Payment Examples:

```javascript
// Process generic payment
window.parent.postMessage(
  {
    type: "payment",
    action: "process",
    data: {
      amount: 99.99,
      currency: "USD",
      description: "Product purchase",
    },
  },
  "*"
);

// Initialize Stripe
window.parent.postMessage(
  {
    type: "payment",
    action: "initializeStripe",
    data: {
      amount: 99.99,
      currency: "USD",
    },
  },
  "*"
);

// Initialize PayPal
window.parent.postMessage(
  {
    type: "payment",
    action: "initializePayPal",
    data: {
      amount: 99.99,
      currency: "USD",
    },
  },
  "*"
);
```

#### Push Notification Example:

```javascript
// Send notification
window.parent.postMessage(
  {
    type: "notification",
    action: "send",
    data: {
      title: "Hello!",
      body: "This is a test notification",
    },
  },
  "*"
);
```

### From Native App to Iframe

The app sends responses back to your iframe:

```javascript
// Listen for messages in your iframe
window.addEventListener("message", function (event) {
  console.log("Message from app:", event.data);

  switch (event.data.type) {
    case "appReady":
      console.log("App is ready!");
      break;

    case "paymentResult":
      console.log("Payment result:", event.data.data);
      break;

    case "pushToken":
      console.log("Push token:", event.data.token);
      break;

    case "pushReceived":
      console.log("Notification received:", event.data.notification);
      break;
  }
});
```

## 🧪 Testing

A test page is included at `test-page.html`. To use it:

1. Host it locally or upload to a server
2. Update the `webviewUrl` in `home.page.ts` to point to it
3. Run the app and test all features

**Quick local test:**

```bash
# Serve test page locally (install http-server if needed)
npx http-server . -p 8080

# Then set webviewUrl to 'http://localhost:8080/test-page.html'
```

## 📂 Project Structure

```
amit-app/
├── src/
│   ├── app/
│   │   ├── home/              # Main WebView page
│   │   │   ├── home.page.ts   # WebView logic & message handler
│   │   │   ├── home.page.html # Iframe template
│   │   │   └── home.page.scss # Styles
│   │   ├── services/
│   │   │   ├── payment.service.ts        # Payment processing
│   │   │   └── push-notification.service.ts  # Push notifications
│   │   ├── app.component.ts   # Root component
│   │   └── app.module.ts      # App module
│   ├── environments/          # Environment configs
│   ├── global.scss           # Global styles
│   └── index.html            # Entry point
├── capacitor.config.ts       # Capacitor configuration
├── ionic.config.json         # Ionic configuration
├── angular.json              # Angular CLI config
├── package.json              # Dependencies
├── test-page.html           # Test webpage for iframe
└── README.md                # This file
```

## 🔒 Security Considerations

1. **Origin Validation**: In production, validate `event.origin` in message handlers:

```typescript
if (event.origin !== "https://yourdomain.com") return;
```

2. **HTTPS Only**: Always use HTTPS URLs for the webview in production

3. **Payment Security**: Never store payment credentials in the app. Use tokenization.

4. **API Keys**: Store sensitive keys in environment variables, not in code

## 🐛 Troubleshooting

### Iframe not loading

- Check CORS settings on your website
- Verify the URL is accessible
- Check if the website allows iframe embedding (X-Frame-Options)

### Push notifications not working

- Ensure you've configured Firebase/APNs correctly
- Check device permissions
- Verify the app is registered for push notifications

### Payment not processing

- Check browser console for errors
- Verify postMessage communication is working
- Ensure payment service is properly configured

### Build errors

```bash
# Clean and rebuild
rm -rf node_modules www
npm install
npm run build
npx cap sync
```

## 📝 Message Types Reference

### Iframe → Native

| Type           | Action             | Data                              | Description            |
| -------------- | ------------------ | --------------------------------- | ---------------------- |
| `payment`      | `process`          | `{amount, currency, description}` | Process payment        |
| `payment`      | `initializeStripe` | `{amount, currency}`              | Init Stripe            |
| `payment`      | `initializePayPal` | `{amount, currency}`              | Init PayPal            |
| `notification` | `send`             | `{title, body}`                   | Send push notification |

### Native → Iframe

| Type                  | Data                                                    | Description                 |
| --------------------- | ------------------------------------------------------- | --------------------------- |
| `appReady`            | `{platform}`                                            | App initialization complete |
| `paymentResult`       | `{success, transactionId, amount, currency, timestamp}` | Payment processed           |
| `paymentInitialized`  | `{provider, data}`                                      | Payment gateway initialized |
| `notificationSent`    | `{success}`                                             | Notification sent           |
| `pushToken`           | `{token}`                                               | Device push token           |
| `pushReceived`        | `{notification}`                                        | Notification received       |
| `pushActionPerformed` | `{notification}`                                        | User tapped notification    |
| `error`               | `{error}`                                               | Error occurred              |

## 🎯 Production Checklist

- [ ] Update `webviewUrl` to production URL
- [ ] Configure proper payment gateway (Stripe/PayPal)
- [ ] Set up Firebase/APNs for push notifications
- [ ] Add origin validation in message handlers
- [ ] Update app ID in `capacitor.config.ts`
- [ ] Add proper app icons in `src/assets/icon/`
- [ ] Configure splash screen
- [ ] Test on real devices (iOS & Android)
- [ ] Set up error tracking (Sentry, etc.)
- [ ] Enable ProGuard (Android) for code obfuscation

## 📄 License

MIT License - feel free to use this in your projects!

## 🤝 Support

For issues or questions:

1. Check the troubleshooting section
2. Review Ionic docs: https://ionicframework.com/docs
3. Check Capacitor docs: https://capacitorjs.com/docs

---

**Built with ❤️ using Ionic + Capacitor**
