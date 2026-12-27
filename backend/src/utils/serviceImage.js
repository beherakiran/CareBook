import cloudinary from "../config/cloudinary.js";

// Uploads a local file and returns the fields stored on the service
export const uploadServiceImage = async (filePath) => {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder: "carebook/services",
      resource_type: "image",
      allowed_formats: ["jpg", "png", "webp"],
    });
    return { image: result.secure_url, image_public_id: result.public_id };
  } catch (cause) {
    // The SDK rejects with a plain object, nested under "error" for network failures
    const details = cause?.error || cause;
    console.error("Cloudinary upload failed:", details?.message);

    const isInvalidImage =
      details?.http_code === 400 &&
      /invalid image|format .*not allowed/i.test(details.message);
    const error = new Error(
      isInvalidImage
        ? "The uploaded file is not a valid JPG, PNG or WEBP image."
        : "Unable to upload image. Please try again."
    );
    error.statusCode = isInvalidImage ? 400 : 502;
    throw error;
  }
};

// Never throws, because a failed cleanup must not fail the request.
// Services without a public_id (old local images) are ignored.
export const deleteServiceImage = async (publicId) => {
  if (!publicId) return;
  try {
    const { result } = await cloudinary.uploader.destroy(publicId, {
      resource_type: "image",
      invalidate: true,
    });
    if (result !== "ok" && result !== "not found") {
      console.error(`Unable to delete Cloudinary image ${publicId}:`, result);
    }
  } catch (cause) {
    const details = cause?.error || cause;
    console.error(
      `Unable to delete Cloudinary image ${publicId}:`,
      details?.message
    );
  }
};
