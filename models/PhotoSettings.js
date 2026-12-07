import mongoose from 'mongoose';
const schema=new mongoose.Schema({_id:String,heroId:String});
export default mongoose.models.PhotoSettings||mongoose.model('PhotoSettings',schema);
