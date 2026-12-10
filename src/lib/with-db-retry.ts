// Retry a database call a few times with backoff. For one-shot cron scripts (DingDong's daily
// import/gift-pull) hitting Neon: a serverless Postgres branch suspends after idle time, and its
// very first query after a suspend can fail or time out while it wakes back up. A long-running web
// request usually isn't the first query of the day, so this mostly matters for cron.
export async function withDbRetry<T>(fn: () => Promise<T>, attempts = 4, baseDelayMs = 1000): Promise<T> {
  let lastErr: unknown;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (e) {
      lastErr = e;
      if (i < attempts - 1) await new Promise((r) => setTimeout(r, baseDelayMs * 2 ** i));
    }
  }
  throw lastErr;
}
