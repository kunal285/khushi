import {connectDB} from '@/lib/mongodb';
import {readPhoto} from '@/lib/photo-storage';
import Photo from '@/models/Photo';
export const runtime='nodejs';
export async function GET(request,{params}){try{const {id}=await params;if(!/^[a-f0-9]{24}$/i.test(id))return new Response(null,{status:404});await connectDB();const photo=await Photo.findById(id).lean();if(!photo)return new Response(null,{status:404});const bytes=await readPhoto(photo.path);return new Response(bytes,{headers:{'Content-Type':'image/webp','Cache-Control':'public, max-age=31536000, immutable','X-Content-Type-Options':'nosniff'}});}catch{return new Response(null,{status:503});}}
