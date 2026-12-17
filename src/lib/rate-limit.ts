import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
const localHits=new Map<string,number[]>();
const redis=process.env.UPSTASH_REDIS_REST_URL&&process.env.UPSTASH_REDIS_REST_TOKEN?new Redis({url:process.env.UPSTASH_REDIS_REST_URL,token:process.env.UPSTASH_REDIS_REST_TOKEN}):null;
const limiter=redis?new Ratelimit({redis,limiter:Ratelimit.slidingWindow(10,"1 m"),prefix:"overdrive-public"}):null;
export async function rateLimit(request:Request,scope:string,limit=10){const ip=request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()??"local";const key=`${scope}:${ip}`;if(limiter)return (await limiter.limit(key)).success;const now=Date.now();const hits=(localHits.get(key)??[]).filter(time=>time>now-60000);if(hits.length>=limit)return false;hits.push(now);localHits.set(key,hits);return true}
export const tooManyRequests=()=>Response.json({error:"Too many requests. Please try again shortly."},{status:429,headers:{"Retry-After":"60"}});
