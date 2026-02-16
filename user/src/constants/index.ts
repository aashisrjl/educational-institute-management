export const API_URL = import.meta.env.VITE_APP_ENDPOINT;
export const MEDIA_URL = import.meta.env.VITE_APP_MEDIA_URL;
export const RECHAPTCHA_SITE_KEY = import.meta.env.VITE_APP_RECHAPTCHA_SITE_KEY;

export const FIREBASE_API_KEY = import.meta.env.VITE_FIREBASE_API_KEY;
export const FIREBASE_AUTH_DOMAIN = import.meta.env.VITE_FIREBASE_AUTH_DOMAIN;
export const FIREBASE_PROJECT_ID = import.meta.env.VITE_FIREBASE_PROJECT_ID;
export const FIREBASE_STORAGE_BUCKET = import.meta.env
  .VITE_FIREBASE_STORAGE_BUCKET;
export const FIREBASE_MESSAGING_SENDER_ID = import.meta.env
  .VITE_FIREBASE_MESSAGING_SENDER_ID;
export const FIREBASE_APP_ID = import.meta.env.VITE_FIREBASE_APP_ID;
export const FIREBASE_MEASUREMENT_ID = import.meta.env
  .VITE_FIREBASE_MEASUREMENT_ID;
export const FIREBASE_VAPID_KEY = import.meta.env.VITE_FIREBASE_VAPID_KEY;

export const gender = [
  { value: 'M', label: 'Male' },
  { value: 'F', label: 'Female' },
  { value: 'O', label: 'Other' },
];

export const applyExamStatus = {
  AP: 'Approved',
  NR: 'Not Requested',
  P: 'Pending',
  DE: 'Declined',
};

export const applyExamColor = {
  AP: {
    background: 'success.100',
    color: 'success.500',
  },
  NR: {
    background: 'primary.200',
    color: 'primary.700',
  },
  P: {
    background: 'secondary.200',
    color: 'secondary.700',
  },
  DE: {
    background: 'error.100',
    color: 'error.500',
  },
};

export const totalExamQuestionPageSize = 4;

export enum ExamApproval {
  PENDING = 'pe',
  APPROVED = 'ap',
  DECLINED = 'de',
}

export const GenderData = {
  M: 'Male',
  F: 'Female',
  O: 'Others',
};
