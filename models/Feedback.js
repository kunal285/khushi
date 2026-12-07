import mongoose from 'mongoose';
import { relationships } from '@/lib/questions';
const fields=['positiveQualities','mostAdmiredQuality','uniqueTraits','weaknesses','negativeBehaviours','uncomfortableTruth','untappedPotential','personalAdvice','finalMessage'];
const schema=new mongoose.Schema({fullName:{type:String,required:true,trim:true,maxlength:100},profession:{type:String,required:true,trim:true,maxlength:100},relationship:{type:String,required:true,enum:relationships},...Object.fromEntries(fields.map(key=>[key,{type:String,required:!['negativeBehaviours','uncomfortableTruth'].includes(key),trim:true,maxlength:2000}])),idempotencyKey:{type:String,required:true,unique:true,select:false},fingerprint:{type:String,required:true,unique:true,select:false}},{collection:'feedback',timestamps:true});
schema.index({createdAt:-1});schema.index({relationship:1,createdAt:-1});
export default mongoose.models.Feedback||mongoose.model('Feedback',schema);
