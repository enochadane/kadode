export const formattedCurrentTime = () => {
  return new Date()
    .toISOString()
    .replace(/\.\d{3}/, "")
    .replace(/-/g, "")
    .replace(/:/g, "")
    .toUpperCase();
};
