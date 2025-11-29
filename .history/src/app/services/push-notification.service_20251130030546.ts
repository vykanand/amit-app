import { Injectable } from '@angular/core';
import { PushNotifications, Token, PushNotificationSchema, ActionPerformed } from '@capacitor/push-notifications';
import { Capacitor } from '@capacitor/core';

@Injectable({
  providedIn: 'root'
})
export class PushNotificationService {
  constructor() {}

  async initPushNotifications() {
    if (!Capacitor.isNativePlatform()) {
      console.log('Push notifications only work on native platforms');
      return;
    }

    try {
      // Request permission
      const result = await PushNotifications.requestPermissions();
      
      if (result.receive === 'granted') {
        await PushNotifications.register();
      }

      // On registration success
      PushNotifications.addListener('registration', (token: Token) => {
        console.log('Push registration success, token: ' + token.value);
        // Send token to iframe if needed
        this.sendMessageToIframe({ type: 'pushToken', token: token.value });
      });

      // On registration error
      PushNotifications.addListener('registrationError', (error: any) => {
        console.error('Error on registration: ' + JSON.stringify(error));
      });

      // Show notification payload if app is in foreground
      PushNotifications.addListener('pushNotificationReceived', (notification: PushNotificationSchema) => {
        console.log('Push received: ' + JSON.stringify(notification));
        // Send to iframe
        this.sendMessageToIframe({ type: 'pushReceived', notification });
      });

      // Notification action performed
      PushNotifications.addListener('pushNotificationActionPerformed', (notification: ActionPerformed) => {
        console.log('Push action performed: ' + JSON.stringify(notification));
        // Send to iframe
        this.sendMessageToIframe({ type: 'pushActionPerformed', notification });
      });
    } catch (error) {
      console.error('Error initializing push notifications:', error);
    }
  }

  async sendNotification(title: string, body: string) {
    // This would typically be triggered from your backend
    // This is a placeholder showing how to trigger from native side
    console.log('Send notification:', title, body);
  }

  private sendMessageToIframe(message: any) {
    // Send message to iframe via window postMessage
    const iframe = document.querySelector('iframe') as HTMLIFrameElement;
    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.postMessage(message, '*');
    }
  }
}
