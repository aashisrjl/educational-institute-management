import {
  LIVE_EXAM_LIST_KEY,
  RESULT_LIST_KEY,
} from '@eduPlatform/constants/queryKeys';
import { NOTIFICATION_ENDPOINT } from '@eduPlatform/features/Notification';
import { FirebaseMessaging } from '@eduPlatform/lib';
import { useQueryClient } from '@tanstack/react-query';
import { onMessage } from 'firebase/messaging';
import { useEffect } from 'react';
import toast from 'react-hot-toast';

export const useGetNotification = () => {
  const queryClient = useQueryClient();
  useEffect(() => {
    onMessage(FirebaseMessaging, (payload) => {
      queryClient.invalidateQueries({
        queryKey: [NOTIFICATION_ENDPOINT.NOTIFICATION_COUNT],
      });
      queryClient.invalidateQueries({
        queryKey: [NOTIFICATION_ENDPOINT.NOTIFICATION_LIST],
      });
      queryClient.invalidateQueries({
        queryKey: [LIVE_EXAM_LIST_KEY],
      });
      queryClient.invalidateQueries({
        queryKey: [RESULT_LIST_KEY],
      });
      toast(
        <div style={{ backgroundColor: 'white' }}>
          <p style={{ fontSize: '17px', marginBottom: '6px' }}>
            <b>{payload.notification?.title}</b>
          </p>
          {payload.notification?.body}
        </div>,
      );
    });
  }, []);
};
