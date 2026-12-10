
type Bucket = { count: number; resetTime: number };
const store = new Map<string, Bucket>();
const MAX_BUCKETS = 10000;

// Per-process protection. A shared store is needed for a multi-instance deployment.
// Scope by route so traffic to one endpoint cannot consume another's allowance (e.g. uploads vs. contact).
export async function rateLimit(req: { headers: Headers; nextUrl: { pathname: string } }, limit = 60, windowMs = 60000) {
  const ip = (req.headers.get('x-forwarded-for')?.split(',')[0] || req.headers.get('x-real-ip') || 'unknown').trim();
  const key = `${req.nextUrl.pathname}:${ip}`;
  const now = Date.now();
  if (store.size >= MAX_BUCKETS) {
    for (const [id, bucket] of store) if (bucket.resetTime <= now) store.delete(id);
    if (store.size >= MAX_BUCKETS && !store.has(key)) return { success: false, remaining: 0 };
  }
  let bucket = store.get(key);
  if (!bucket || now >= bucket.resetTime) {
    bucket = { count: 0, resetTime: now + windowMs };
    store.set(key, bucket);
  }
  bucket.count++;
  return { success: bucket.count <= limit, remaining: Math.max(0, limit - bucket.count) };
}
