import mongoose from 'mongoose';
const schema = new mongoose.Schema({path:{type:String,required:true},url:String,alt:{type:String,required:true,maxlength:200},caption:{type:String,maxlength:300,default:''},order:{type:Number,default:0},width:Number,height:Number},{timestamps:true});
export default mongoose.models.Photo || mongoose.model('Photo',schema);
