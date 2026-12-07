import {mkdir,readFile,writeFile,unlink} from 'node:fs/promises';
import {resolve,basename,sep} from 'node:path';
export const photoDirectory=resolve(process.cwd(),'public/images/khushi');
function localPath(key){const name=basename(key);if(!/^[a-zA-Z0-9_-]+\.(webp|png|jpe?g)$/i.test(name)||(key!==name&&key!=='khushi/'+name))throw new Error('Invalid local photo path');const target=resolve(photoDirectory,name);if(!target.startsWith(photoDirectory+sep))throw new Error('Invalid photo path');return target;}
export async function savePhoto(key,bytes){const target=localPath(key);await mkdir(photoDirectory,{recursive:true});await writeFile(target,bytes,{flag:'wx'});}
export async function readPhoto(key){return readFile(localPath(key));}
export async function deletePhoto(key){await unlink(localPath(key));}
