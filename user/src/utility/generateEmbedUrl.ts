export const generateEmbedUrl = ({ url }: { url: string }) => {
  const regex =
    /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/(watch\?v=|embed\/|v\/|.+\?v=)?([a-zA-Z0-9_-]{11})/;
  const match = url.match(regex);
  if (match && match[5]) {
    return `https://www.youtube.com/embed/${match[5]}`;
  } else {
    return url;
  }
};
