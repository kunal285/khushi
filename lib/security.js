import { createHash, createHmac } from 'crypto';
import RateLimit from '@/models/RateLimit';
export function hash(value){return createHash('sha256').update(value).digest('hex');}
export function requestIp(request){return (request.headers.get('x-forwarded-for')||request.headers.get('x-real-ip')||'unknown').split(',')[0].trim().slice(0,100);}
export function ipKey(request){const secret=process.env.IP_HASH_SECRET;if(!secret)throw new Error('IP_HASH_SECRET is not configured');return createHmac('sha256',secret).update(requestIp(request)).digest('hex');}
export async function rateLimit(key,limit,windowMs){const now=new Date();const expiresAt=new Date(now.getTime()+windowMs);const doc=await RateLimit.findOneAndUpdate({key,expiresAt:{$gt:now}},{$inc:{count:1}},{new:true});if(doc)return doc.count<=limit;try{await RateLimit.create({key,count:1,expiresAt});return true;}catch(error){if(error.code===11000)return false;throw error;}}
export function sameOrigin(request){const origin=request.headers.get('origin');const referer=request.headers.get('referer');try{const target=new URL(request.url);if(origin)return new URL(origin).origin===target.origin;if(referer)return new URL(referer).origin===target.origin;return request.headers.get('sec-fetch-site')==='same-origin';}catch{return false;}}
export function jsonError(message,status=400){return Response.json({error:message},{status,headers:{'Cache-Control':'no-store'}});}
