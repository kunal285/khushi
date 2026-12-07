import { getAdmin } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import { jsonError } from '@/lib/security';
import Feedback from '@/models/Feedback';
export const runtime='nodejs';
export async function GET(){try{if(!await getAdmin())return jsonError('Unauthorized.',401);await connectDB();const [total,byRelationship,recent]=await Promise.all([Feedback.countDocuments(),Feedback.aggregate([{$group:{_id:'$relationship',count:{$sum:1}}},{$sort:{count:-1}}]),Feedback.find().select('fullName relationship createdAt finalMessage').sort({createdAt:-1}).limit(5).lean()]);return Response.json({total,byRelationship,recent:recent.map(item=>({...item,_id:String(item._id)}))},{headers:{'Cache-Control':'no-store'}});}catch(error){console.error('Summary failed:',error);return jsonError('Could not load dashboard.',500);}}
