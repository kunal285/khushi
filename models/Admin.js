import mongoose from 'mongoose';
const schema=new mongoose.Schema({email:{type:String,required:true,unique:true,lowercase:true,trim:true},passwordHash:{type:String,required:true,select:false},name:{type:String,default:'Admin'}},{timestamps:true});
export default mongoose.models.Admin||mongoose.model('Admin',schema);
