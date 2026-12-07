import mongoose from 'mongoose';
let cached=global.mongooseCache;if(!cached)cached=global.mongooseCache={connection:null,promise:null};
export async function connectDB(){const uri=process.env.MONGODB_URI;if(!uri)throw new Error('MONGODB_URI is not configured');if(cached.connection)return cached.connection;if(!cached.promise)cached.promise=mongoose.connect(uri,{bufferCommands:false,maxPoolSize:10}).catch(error=>{cached.promise=null;throw error;});cached.connection=await cached.promise;return cached.connection;}
