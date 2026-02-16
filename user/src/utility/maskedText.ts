const maskedEmail = (email: string) => {
  const [username, domain_name] = email.split('@');
  const initialText = username.slice(0, 2);
  return initialText + '*****' + '@' + domain_name;
};

export const maskedText = { maskedEmail };
