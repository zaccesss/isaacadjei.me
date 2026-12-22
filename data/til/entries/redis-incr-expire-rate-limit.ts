import type { TILEntry } from "../index"

const _redis_incr_expire_rate_limit: TILEntry = {
    id: "redis-incr-expire-rate-limit",
    title: "Redis INCR with EXPIRE is the simplest rate limiter",
    date: "2026-12-22",
    category: "Database",
    published: true,
    body: "Give each client a key per time window, [`INCR`](https://redis.io/docs/latest/commands/incr/) it on every request and reject once the count passes the limit. Setting [`EXPIRE`](https://redis.io/docs/latest/commands/expire/) on the same key means old windows clean themselves up. Redis's own docs show the pattern and wrap the two commands in `MULTI` and `EXEC` so a key can never be left without its expiry. For a small free-tier service it costs one round trip per request and no extra infrastructure.",
    detail: [
      {
        type: "code",
        lang: "python",
        code: `import time
import redis

r = redis.Redis()

def allow(ip: str, limit: int = 10, window: int = 60) -> bool:
    key = f"rate:{ip}:{int(time.time()) // window}"
    pipe = r.pipeline()          # MULTI ... EXEC by default
    pipe.incr(key)
    pipe.expire(key, window * 2)
    count, _ = pipe.execute()
    return count <= limit`,
        caption: "Ten requests per IP per minute, with keys that expire on their own",
      },
      {
        type: "note",
        text: "A fixed window allows a burst of up to twice the limit across a window boundary. If that matters, move to a sliding window, but for protecting a sign-up form the simple version is usually enough.",
      },
    ],
    tags: ["Redis", "rate limiting", "backend"],
    source: { label: "Redis docs: INCR, rate limiter pattern", url: "https://redis.io/docs/latest/commands/incr/" },
  }

export default _redis_incr_expire_rate_limit
