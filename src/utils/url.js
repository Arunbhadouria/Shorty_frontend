export const getShortUrl = (shortCode) => {
  const base = import.meta.env.VITE_API_URL.replace(/\/$/, "");
  return `${base}/${shortCode}`;
};
