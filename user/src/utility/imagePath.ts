import { MEDIA_URL } from '@eduPlatform/constants';

export const imagePath = (image_url: string) => {
  return MEDIA_URL + image_url;
};
