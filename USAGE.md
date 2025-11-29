# 📖 Usage Examples

## How to Integrate with Your Website

### Basic Setup

1. **In your website HTML (that will be loaded in iframe):**

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Your Website</title>
  </head>
  <body>
    <h1>Welcome to Your App</h1>
    <button onclick="makePayment()">Pay $99.99</button>

    <script>
      // Check if running inside the app
      function isInApp() {
        return window.parent !== window;
      }

      // Make a payment
      function makePayment() {
        if (!isInApp()) {
          alert('This feature only works in the app');
          return;
        }

        window.parent.postMessage(
          {
            type: 'payment',
            action: 'process',
            data: {
              amount: 99.99,
              currency: 'USD',
              description: 'Premium Subscription',
            },
          },
          '*'
        );
      }

      // Listen for payment result
      window.addEventListener('message', function (event) {
        if (event.data.type === 'paymentResult') {
          if (event.data.success) {
            alert('Payment successful! Transaction: ' + event.data.data.transactionId);
            // Update your UI, redirect, etc.
          } else {
            alert('Payment failed');
          }
        }
      });

      // Check when app is ready
      window.addEventListener('message', function (event) {
        if (event.data.type === 'appReady') {
          console.log('Native app is ready!');
          // You can now send messages to the app
        }
      });
    </script>
  </body>
</html>
```

### Advanced Payment Integration

```javascript
class AppBridge {
  constructor() {
    this.isNativeApp = window.parent !== window;
    this.setupMessageListener();
  }

  setupMessageListener() {
    window.addEventListener('message', (event) => {
      this.handleMessage(event.data);
    });
  }

  handleMessage(message) {
    switch (message.type) {
      case 'appReady':
        this.onAppReady();
        break;
      case 'paymentResult':
        this.onPaymentResult(message.data);
        break;
      case 'pushToken':
        this.onPushToken(message.token);
        break;
    }
  }

  // Process payment
  processPayment(amount, currency = 'USD', description = '') {
    return new Promise((resolve, reject) => {
      if (!this.isNativeApp) {
        reject(new Error('Not in native app'));
        return;
      }

      const messageId = Date.now();

      const listener = (event) => {
        if (event.data.type === 'paymentResult' && event.data.messageId === messageId) {
          window.removeEventListener('message', listener);
          if (event.data.success) {
            resolve(event.data.data);
          } else {
            reject(new Error(event.data.error));
          }
        }
      };

      window.addEventListener('message', listener);

      window.parent.postMessage(
        {
          type: 'payment',
          action: 'process',
          messageId: messageId,
          data: { amount, currency, description },
        },
        '*'
      );

      // Timeout after 60 seconds
      setTimeout(() => {
        window.removeEventListener('message', listener);
        reject(new Error('Payment timeout'));
      }, 60000);
    });
  }

  // Send push notification
  sendNotification(title, body) {
    if (!this.isNativeApp) return;

    window.parent.postMessage(
      {
        type: 'notification',
        action: 'send',
        data: { title, body },
      },
      '*'
    );
  }

  onAppReady() {
    console.log('App is ready');
  }

  onPaymentResult(data) {
    console.log('Payment result:', data);
  }

  onPushToken(token) {
    console.log('Push token:', token);
    // Send to your backend to save for push notifications
  }
}

// Usage
const bridge = new AppBridge();

// Make a payment
document.getElementById('payButton').addEventListener('click', async () => {
  try {
    const result = await bridge.processPayment(99.99, 'USD', 'Premium Plan');
    console.log('Payment successful:', result);
    // Update UI
  } catch (error) {
    console.error('Payment failed:', error);
    // Show error
  }
});
```

### React Example

```jsx
import { useEffect, useState } from 'react';

function App() {
  const [isAppReady, setIsAppReady] = useState(false);

  useEffect(() => {
    const handleMessage = (event) => {
      switch (event.data.type) {
        case 'appReady':
          setIsAppReady(true);
          break;
        case 'paymentResult':
          handlePaymentResult(event.data);
          break;
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const processPayment = () => {
    window.parent.postMessage(
      {
        type: 'payment',
        action: 'process',
        data: {
          amount: 99.99,
          currency: 'USD',
          description: 'Product',
        },
      },
      '*'
    );
  };

  const handlePaymentResult = (data) => {
    if (data.success) {
      alert('Payment successful!');
    }
  };

  return (
    <div>
      <h1>My App</h1>
      {isAppReady && <button onClick={processPayment}>Pay $99.99</button>}
    </div>
  );
}
```

### Vue.js Example

```vue
<template>
  <div>
    <h1>My App</h1>
    <button @click="processPayment" v-if="isAppReady">Pay $99.99</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isAppReady: false,
    };
  },
  mounted() {
    window.addEventListener('message', this.handleMessage);
  },
  beforeUnmount() {
    window.removeEventListener('message', this.handleMessage);
  },
  methods: {
    handleMessage(event) {
      switch (event.data.type) {
        case 'appReady':
          this.isAppReady = true;
          break;
        case 'paymentResult':
          this.handlePaymentResult(event.data);
          break;
      }
    },
    processPayment() {
      window.parent.postMessage(
        {
          type: 'payment',
          action: 'process',
          data: {
            amount: 99.99,
            currency: 'USD',
            description: 'Product',
          },
        },
        '*'
      );
    },
    handlePaymentResult(data) {
      if (data.success) {
        alert('Payment successful!');
      }
    },
  },
};
</script>
```

## Message Types

### Payment Messages

#### Process Payment

```javascript
window.parent.postMessage(
  {
    type: 'payment',
    action: 'process',
    data: {
      amount: 99.99,
      currency: 'USD',
      description: 'Product purchase',
      metadata: { orderId: '12345' }, // optional
    },
  },
  '*'
);
```

#### Initialize Stripe

```javascript
window.parent.postMessage(
  {
    type: 'payment',
    action: 'initializeStripe',
    data: {
      amount: 99.99,
      currency: 'USD',
    },
  },
  '*'
);
```

### Notification Messages

#### Send Notification

```javascript
window.parent.postMessage(
  {
    type: 'notification',
    action: 'send',
    data: {
      title: 'New Message',
      body: 'You have a new message',
    },
  },
  '*'
);
```

### Listening for Responses

```javascript
window.addEventListener('message', (event) => {
  const { type, data } = event.data;

  switch (type) {
    case 'appReady':
      // Native app is ready
      console.log('Platform:', data.platform);
      break;

    case 'paymentResult':
      // Payment completed
      console.log('Transaction ID:', data.data.transactionId);
      console.log('Amount:', data.data.amount);
      break;

    case 'pushToken':
      // Device push token received
      console.log('Token:', data.token);
      // Send to your backend
      break;

    case 'pushReceived':
      // Notification received while app is open
      console.log('Notification:', data.notification);
      break;

    case 'error':
      // Error occurred
      console.error('Error:', data.error);
      break;
  }
});
```

## Testing Tips

1. **Test in Browser First**: Use `npm start` and test your website integration
2. **Use Test Page**: The included `test-page.html` has all examples
3. **Check Console**: Monitor both app console and iframe console for messages
4. **Test on Device**: Push notifications only work on real devices
5. **HTTPS Required**: Use HTTPS URLs for production

## Common Patterns

### Loading State

```javascript
let isAppReady = false;

window.addEventListener('message', (event) => {
  if (event.data.type === 'appReady') {
    isAppReady = true;
    document.getElementById('loader').style.display = 'none';
  }
});
```

### Error Handling

```javascript
function sendPayment(amount) {
  try {
    if (!window.parent || window.parent === window) {
      throw new Error('Not in app');
    }

    window.parent.postMessage(
      {
        type: 'payment',
        action: 'process',
        data: { amount, currency: 'USD' },
      },
      '*'
    );
  } catch (error) {
    console.error('Failed to send payment:', error);
    alert('Payment not available');
  }
}
```

### Origin Validation (Production)

```javascript
const ALLOWED_ORIGIN = 'capacitor://localhost'; // or your domain

window.addEventListener('message', (event) => {
  // Validate origin in production
  if (event.origin !== ALLOWED_ORIGIN) {
    console.warn('Message from untrusted origin:', event.origin);
    return;
  }

  // Process message
});
```
