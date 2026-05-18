export const throttlerConfig = {
  throttlers: [
    {
      ttl: 60000, // 1 minute
      limit: 100, // 100 requests per minute (global default; overridden per-endpoint where needed)
    },
  ],
};
