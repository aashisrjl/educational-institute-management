export function convertObjectToQueryParams(
  obj: Record<string, string | boolean | number | undefined>
) {
  const params = new URLSearchParams();

  Object.entries(obj).forEach(([key, value]) => {
    // Convert boolean values to string 'true' or 'false'
    if (value) {
      params.append(key, value?.toString());
    }
  });

  return params.toString();
}
