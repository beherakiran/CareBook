import { ipKeyGenerator, rateLimit } from "express-rate-limit";

const limiterOptions = {
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: {
    _status: false,
    _message: "Too many requests. Please try again later.",
    _data: null,
  },
  standardHeaders: "draft-8",
  legacyHeaders: false,
  // On Render, Cloudflare sets CF-Connecting-IP and rejects client-supplied values.
  // ipKeyGenerator groups IPv6 addresses by subnet, so changing address does not avoid the limit.
  keyGenerator: (request) =>
    ipKeyGenerator(
      (process.env.RENDER && request.headers["cf-connecting-ip"]) || request.ip
    ),
};

// Only failed logins (status 400 and above) count towards the limit
export const loginLimiter = rateLimit({
  ...limiterOptions,
  skipSuccessfulRequests: true,
});

// Every registration counts, to prevent bulk account creation
export const registerLimiter = rateLimit(limiterOptions);
