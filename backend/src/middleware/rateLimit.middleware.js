import { rateLimit } from "express-rate-limit";

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: {
    _status: false,
    _message: "Too many requests. Please try again later.",
    _data: null,
  },
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

export default authLimiter;
