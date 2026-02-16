import { FIREBASE_VAPID_KEY } from '@eduPlatform/constants';
import { FirebaseMessaging } from '@eduPlatform/lib';
import { getToken } from 'firebase/messaging';

const vapidKey = FIREBASE_VAPID_KEY;

export const generateToken = async () => {
  try {
    await Notification.requestPermission();
    const token = await getToken(FirebaseMessaging, {
      vapidKey,
    });
    return token;
  } catch (error) {
    console.error(error);
    return '';
  }
};
