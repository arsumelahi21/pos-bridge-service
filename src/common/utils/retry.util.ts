// retry.util.ts

export async function retry<T>(
  fn: () => Promise<T>,
  retries = 3,
  delay = 1000,
): Promise<T> {
  let attempt = 0;

  while (attempt < retries) {
    try {
      return await fn();
    } catch (error) {
      attempt++;

      console.warn(
        `Retry attempt ${attempt} failed: ${error.message || error}`,
      );

      if (attempt >= retries) {
        throw error;
      }

      // Exponential backoff
      const backoff = delay * Math.pow(2, attempt - 1);

      await new Promise((res) => setTimeout(res, backoff));
    }
  }

  throw new Error('Retry failed unexpectedly');
}