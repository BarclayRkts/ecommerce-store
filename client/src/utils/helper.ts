const API_BASE = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";

const getImageUrl = (image: string | null) => {
  if (!image) return null;
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  return `${API_BASE}${image.startsWith("/") ? "" : "/"}${image}`;
};

const getCookie = (name: string) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(";").shift();
};

export { getImageUrl, getCookie };