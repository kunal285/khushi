import mongoose from 'mongoose';
const schema=new mongoose.Schema({tokenHash:{type:String,required:true,unique:true},adminId:{type:mongoose.Schema.Types.ObjectId,ref:'Admin',required:true},expiresAt:{type:Date,required:true}},{timestamps:true});schema.index({expiresAt:1},{expireAfterSeconds:0});
export default mongoose.models.AdminSession||mongoose.model('AdminSession',schema);
