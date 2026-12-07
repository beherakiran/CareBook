const errorHandler = (error, request, response, next) => {
  console.error(error);
  let statusCode = error.statusCode || 500;

  if (error.name === "ValidationError") {
    statusCode = 400;
  }

  if (error.name === "CastError") {
    statusCode = 400;
     message = "Invalid ID.";
  }
   if (error.code === 11000) {
    statusCode = 409;
    message = "Record already exists.";
  }

  return response.status(statusCode).send({
    _status: false,
    _message: statusCode === 500 ? "Something went wrong" : error.message,
    _data: null,
  });
};

export default errorHandler;
