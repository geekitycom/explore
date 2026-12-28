export type Limit = { max: number; windowMs: number };

const MINUTE = 60_000;

export const AUTH_LIMITS = {
  signupsPerAddress: { max: 20, windowMs: 60 * MINUTE },
  loginsPerAddress: { max: 30, windowMs: 15 * MINUTE },
  failedLoginsPerAddressAndUsername: { max: 10, windowMs: 15 * MINUTE },
} satisfies Record<string, Limit>;

/** Guesses at visit codes: 23^5 codes against these budgets is not a brute force anyone finishes. */
export const VISIT_LIMITS = {
  codesPerUser: { max: 10, windowMs: 15 * MINUTE },
  codesPerAddress: { max: 30, windowMs: 15 * MINUTE },
} satisfies Record<string, Limit>;

export const SUGGEST_LIMITS = {
  perUser: { max: 6, windowMs: 5 * MINUTE },
} satisfies Record<string, Limit>;

/**
 * What one player's sockets may send. The client's longest message is a few hundred bytes, and it
 * sends about ten a second. The window leaves room for a minute of walking that arrives at once
 * after a stalled connection.
 */
export const SOCKET_LIMITS = {
  messageBytes: 16 * 1024,
  messagesPerUser: { max: 1000, windowMs: 10_000 },
} satisfies { messageBytes: number; messagesPerUser: Limit };

export type RateLimiter = ReturnType<typeof createRateLimiter>;

// `() => Date.now()`, not `Date.now`: tests that fake Date after a limiter exists still move it.
export function createRateLimiter({ max, windowMs }: Limit, now: () => number = () => Date.now()) {
  const windows = new Map<string, { count: number; resetAt: number }>();
  let sweepAt = 0;

  const current = (key: string, now: number) => {
    if (now >= sweepAt) {
      for (const [k, w] of windows) if (now >= w.resetAt) windows.delete(k);
      sweepAt = now + windowMs;
    }
    const w = windows.get(key);
    return w && now < w.resetAt ? w : undefined;
  };

  return {
    /** Milliseconds until `key` may try again, or 0 when it is not blocked. */
    retryAfterMs(key: string): number {
      const t = now();
      const w = current(key, t);
      return w && w.count >= max ? w.resetAt - t : 0;
    },
    hit(key: string): void {
      const t = now();
      const w = current(key, t);
      if (w) w.count++;
      else windows.set(key, { count: 1, resetAt: t + windowMs });
    },
    reset(key: string): void {
      windows.delete(key);
    },
    clear(): void {
      windows.clear();
    },
  };
}

export type RateLimits = ReturnType<typeof createRateLimits>;

/** Every limiter one server keeps, on one clock, so they can all be cleared at once. */
export function createRateLimits(now: () => number = () => Date.now()) {
  const made: RateLimiter[] = [];
  return {
    limiter(limit: Limit): RateLimiter {
      const limiter = createRateLimiter(limit, now);
      made.push(limiter);
      return limiter;
    },
    clear(): void {
      for (const limiter of made) limiter.clear();
    },
  };
}
