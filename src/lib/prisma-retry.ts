// Bounded retry helper strictly for read-only public Prisma queries.
// Never mutates data, never fabricates records, and never caches errors.

function isTransientDbError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const err = error as { name?: string; code?: string; message?: string };
  if (err.name === "PrismaClientInitializationError") return true;
  if (err.code === "P1001" || err.code === "P1002" || err.code === "P1008" || err.code === "P1017") {
    return true;
  }
  const msg = String(err.message ?? "");
  return /Can't reach database server|timed out|Connection closed|ECONNRESET/i.test(msg);
}

export async function withReadRetry<T>(
  operation: () => Promise<T>,
  retries = 2,
  baseDelayMs = 400
): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;
      if (!isTransientDbError(error) || attempt === retries) {
        throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, baseDelayMs * (attempt + 1)));
    }
  }
  throw lastError;
}
