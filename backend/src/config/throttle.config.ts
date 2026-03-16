import { ThrottlerAsyncOptions } from '@nestjs/throttler';

export const throttleConfig: ThrottlerAsyncOptions = {
  useFactory: () => ({
    throttlers: [
      {
        ttl: 60000,
        limit: 60,
      },
    ],
  }),
};
