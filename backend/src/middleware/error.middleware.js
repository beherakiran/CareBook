import multer from "multer";

const errorHandler = (error, request, response, next) => {
  console.error(error);
  let statusCode = error.statusCode || 500;
  let message = error.message;

  if (error.name === "ValidationError") {
    statusCode = 400;
  }

  if (error.name === "CastError") {
    statusCode = 400;
    message =
      error.kind === "ObjectId"
        ? "Invalid ID."
        : `Invalid value for ${error.path}.`;
  }

  if (error instanceof multer.MulterError) {
    statusCode = 400;

    if (error.code === "LIMIT_FILE_SIZE") {
      message = "Image size must not exceed 5 MB.";
    }
  }

   if (error.code === 11000) {
    statusCode = 409;
    message = "Record already exists.";
  }

  return response.status(statusCode).send({
    _status: false,
    _message: statusCode === 500 ? "Something went wrong" : message,
    _data: null,
  });
};

export default errorHandler;
