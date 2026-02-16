import { imagePath } from './imagePath';

export const convertToBase64 = (file?: File): Promise<string> => {
  if (typeof file === 'object') {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result;
        resolve(base64String as string);
      };

      reader.onerror = (error) => {
        reject(error);
      };
      reader.readAsDataURL(file);
    });
  } else {
    return Promise.resolve('');
  }
};

export const convertToBase64WithFileName = (
  file?: File,
): Promise<{ base64: string; fileName: string }> => {
  if (typeof file === 'object') {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result;
        resolve({ base64: base64String as string, fileName: file?.name });
      };

      reader.onerror = (error) => {
        reject(error);
      };
      reader.readAsDataURL(file);
    });
  } else {
    return Promise.resolve({ base64: '', fileName: '' });
  }
};

export const convertUrlToBase64 = async (
  imageUrl: string,
): Promise<{ base64: string; fileName: string }> => {
  const response = await fetch(imagePath(imageUrl));
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () =>
      resolve({
        base64: reader.result as string,
        fileName: imageUrl.split('/').at(-1) ?? '',
      });
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};
