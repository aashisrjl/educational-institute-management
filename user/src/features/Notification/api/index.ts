import { httpClient } from '@eduPlatform/lib';
import { useTokenStore } from '../store';
import { useMutation, useQuery } from '@tanstack/react-query';
import { IAPIResponse } from '@eduPlatform/types';

export const NOTIFICATION_ENDPOINT = {
  REGISTER_USER: '/notification/register-device/',
  SUBSCRIBE_TO_TOPICS: '/notification/subscribe/',
  TOPIC_BACKEND: '/notification/log-subscription/',
  NOTIFICATION_COUNT: '/notification/get-notification-count/',
  NOTIFICATION_LIST: '/notification/user/notifications/',
};

// Register User in the backend using token
export const registerForNotification = async ({
  user,
  token,
}: {
  user: string;
  token: string;
}) => {
  return httpClient.post(NOTIFICATION_ENDPOINT.REGISTER_USER, {
    user,
    token,
  });
};

// Subscribe user to a specific topic
const subscribeToTopic = async ({
  registration_tokens,
  topics,
}: {
  topics: string[];
  registration_tokens: string[];
}) => {
  return httpClient.post(NOTIFICATION_ENDPOINT.SUBSCRIBE_TO_TOPICS, {
    registration_tokens,
    topics,
  });
};

export const useSubscribeToTopic = () => {
  const { deviceToken } = useTokenStore();
  return useMutation({
    mutationFn: ({ topics }: { topics: string[] }) =>
      subscribeToTopic({
        topics,
        registration_tokens: [deviceToken],
      }),
  });
};

// Send Topic to BE for LOG
const topicToBE = async ({ topics }: { topics: string[] }) => {
  return httpClient.post(NOTIFICATION_ENDPOINT.TOPIC_BACKEND, {
    topics,
  });
};

export const useSendTopicToBE = () => {
  return useMutation({
    mutationFn: ({ topics }: { topics: string[] }) =>
      topicToBE({
        topics,
      }),
  });
};

const getNotificationCount = () => {
  return httpClient.get<IAPIResponse<number>>(
    NOTIFICATION_ENDPOINT.NOTIFICATION_COUNT,
  );
};

export const useGetNotificationCount = (isAuthenticated?: boolean) => {
  return useQuery({
    queryKey: [NOTIFICATION_ENDPOINT.NOTIFICATION_COUNT],

    queryFn: getNotificationCount,
    select: (data) => data.data.data,
    enabled: !!isAuthenticated,
  });
};

interface INotificationList {
  notification_id: string;
  title: string;
  description: string;
  created_at: string;
  device: null | string;
  topic: number | null;
  data: null | string;
}

const getNotificationList = () => {
  return httpClient.get<IAPIResponse<INotificationList[]>>(
    NOTIFICATION_ENDPOINT.NOTIFICATION_LIST,
  );
};

export const useGetNotificationList = ({ isOpen }: { isOpen: boolean }) => {
  return useQuery({
    queryKey: [NOTIFICATION_ENDPOINT.NOTIFICATION_LIST],
    queryFn: getNotificationList,
    select: (data) => data.data.data,
    enabled: isOpen,
  });
};
