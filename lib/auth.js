import { randomBytes } from 'crypto';
import { cookies } from 'next/headers';
import { connectDB } from './mongodb';
import { hash } from './security';
import AdminSession from '@/models/AdminSession';
import Admin from '@/models/Admin';
export const COOKIE_NAME='khushi_admin_session';
export async function createSession(adminId){await connectDB();const token=randomBytes(32).toString('hex');const expiresAt=new Date(Date.now()+7*24*60*60*1000);await AdminSession.create({tokenHash:hash(token),adminId,expiresAt});return {token,expiresAt};}
export function sessionCookie(token,expiresAt){return {name:COOKIE_NAME,value:token,httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'strict',path:'/',expires:expiresAt};}
export async function getAdmin(){const token=(await cookies()).get(COOKIE_NAME)?.value;if(!token||!/^[a-f0-9]{64}$/.test(token))return null;await connectDB();const session=await AdminSession.findOne({tokenHash:hash(token),expiresAt:{$gt:new Date()}}).lean();if(!session)return null;return Admin.findById(session.adminId).select('email name').lean();}
export async function revokeSession(){const token=(await cookies()).get(COOKIE_NAME)?.value;if(token&&/^[a-f0-9]{64}$/.test(token)){await connectDB();await AdminSession.deleteOne({tokenHash:hash(token)});}}
