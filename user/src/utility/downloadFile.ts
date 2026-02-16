import saveAs from 'file-saver';

export const handleDownload = (fileUrl: string) => {
  const filePath = fileUrl.split('/');
  saveAs(fileUrl, filePath[filePath.length - 1]);
};
