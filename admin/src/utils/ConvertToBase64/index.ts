export const convertToBase64 = (file?: File): Promise<string> => {
  if (typeof file === "object") {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result;
        resolve(base64String as string);
      };

      reader.onerror = error => {
        reject(error);
      };
      reader.readAsDataURL(file);
    });
  } else {
    return Promise.resolve("");
  }
};

export const urlToObject = async (url: string): Promise<any> => {
  const response = await fetch(url);
  const blob = await response.blob();

  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsText(blob);
  }).then((objectData: string) => {
    // Parse the object data as needed
    const parsedObject = JSON.parse(objectData);
    return parsedObject;
  });
};

export const reorder = <T>(
  list: T[],
  startIndex: number,
  endIndex: number
): T[] => {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);

  return result;
};
