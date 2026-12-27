import placeholderImage from "@/assets/images/service_placeholder.webp";

export const getServiceImage = (image) =>
  image ? `${import.meta.env.VITE_api_URL}${image}` : placeholderImage;

// If an uploaded file is missing on the server, show the placeholder instead
export const handleImageError = (event) => {
  event.currentTarget.onerror = null;
  event.currentTarget.src = placeholderImage;
};
