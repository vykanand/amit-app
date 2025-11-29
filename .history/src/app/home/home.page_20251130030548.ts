import { Component, OnInit, OnDestroy } from '@angular/core';
import { PaymentService } from '../services/payment.service';
import { PushNotificationService } from '../services/push-notification.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements OnInit, OnDestroy {
  // Hardcoded URL - Change this to your desired URL
  webviewUrl = 'https://example.com';
  
  private messageListener: any;

  constructor(
    private paymentService: PaymentService,
    private pushNotificationService: PushNotificationService
  ) {}

  ngOnInit() {
    // Listen for messages from iframe
    this.messageListener = (event: MessageEvent) => {
      this.handleIframeMessage(event);
    };
    window.addEventListener('message', this.messageListener);
  }

  ngOnDestroy() {
    if (this.messageListener) {
      window.removeEventListener('message', this.messageListener);
    }
  }

  /**
   * Handle messages from iframe
   * The iframe can send messages like:
   * 
   * For Payment:
   * window.parent.postMessage({
   *   type: 'payment',
   *   action: 'process',
   *   data: { amount: 100, currency: 'USD', description: 'Product purchase' }
   * }, '*');
   * 
   * For Push Notification:
   * window.parent.postMessage({
   *   type: 'notification',
   *   action: 'send',
   *   data: { title: 'Hello', body: 'Test notification' }
   * }, '*');
   */
  private async handleIframeMessage(event: MessageEvent) {
    // Security: In production, validate event.origin
    // if (event.origin !== 'https://yourdomain.com') return;

    const message = event.data;
    console.log('Received message from iframe:', message);

    try {
      switch (message.type) {
        case 'payment':
          await this.handlePaymentMessage(message);
          break;
        
        case 'notification':
          await this.handleNotificationMessage(message);
          break;
        
        default:
          console.log('Unknown message type:', message.type);
      }
    } catch (error) {
      console.error('Error handling iframe message:', error);
      this.sendMessageToIframe({
        type: 'error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  private async handlePaymentMessage(message: any) {
    const { action, data } = message;

    switch (action) {
      case 'process':
        const result = await this.paymentService.processPayment(data);
        this.sendMessageToIframe({
          type: 'paymentResult',
          success: true,
          data: result
        });
        break;

      case 'initializeStripe':
        const stripeResult = await this.paymentService.initializeStripePayment(
          data.amount,
          data.currency
        );
        this.sendMessageToIframe({
          type: 'paymentInitialized',
          provider: 'stripe',
          data: stripeResult
        });
        break;

      case 'initializePayPal':
        const paypalResult = await this.paymentService.initializePayPalPayment(
          data.amount,
          data.currency
        );
        this.sendMessageToIframe({
          type: 'paymentInitialized',
          provider: 'paypal',
          data: paypalResult
        });
        break;

      default:
        console.log('Unknown payment action:', action);
    }
  }

  private async handleNotificationMessage(message: any) {
    const { action, data } = message;

    switch (action) {
      case 'send':
        await this.pushNotificationService.sendNotification(
          data.title,
          data.body
        );
        this.sendMessageToIframe({
          type: 'notificationSent',
          success: true
        });
        break;

      default:
        console.log('Unknown notification action:', action);
    }
  }

  private sendMessageToIframe(message: any) {
    const iframe = document.querySelector('iframe') as HTMLIFrameElement;
    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.postMessage(message, '*');
    }
  }

  onIframeLoad(event: any) {
    console.log('Iframe loaded successfully');
    // Notify iframe that app is ready
    this.sendMessageToIframe({
      type: 'appReady',
      platform: 'native'
    });
  }

  onIframeError(event: any) {
    console.error('Iframe load error:', event);
  }
}
