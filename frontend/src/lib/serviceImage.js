import placeholderImage from "@/assets/images/service_placeholder.webp";

// New images are full Cloudinary URLs, older ones are local /uploads paths
export const getServiceImage = (image) => {
  if (!image) return placeholderImage;
  return image.startsWith("https://")
    ? image
    : `${import.meta.env.VITE_api_URL}${image}`;
};

// If an uploaded file is missing on the server, show the placeholder instead
export const handleImageError = (event) => {
  event.currentTarget.onerror = null;
  event.currentTarget.src = placeholderImage;
};
