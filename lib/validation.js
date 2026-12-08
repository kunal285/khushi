import { z } from 'zod';
const cleaned=(max,min=2)=>z.string().trim().min(min).max(max).transform(value=>value.replace(/[\u0000-\u001F\u007F]/g,' ').replace(/\s+/g,' ').trim());
const paragraph=(required=true)=>required?z.string().trim().min(10).max(2000).transform(value=>value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,'').trim()):z.string().trim().max(2000).transform(value=>value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,'').trim());
export const feedbackSchema=z.object({
  fullName:cleaned(100),
  mobileNumber:z.string().trim().regex(/^[+\d\s()-]{7,20}$/,'Please enter a valid mobile number.').refine(v=>v.replace(/\D/g,'').length>=7,'Please enter a valid mobile number.'),
  email:z.email('Please enter a valid email address.').max(150).transform(s=>s.toLowerCase()),
  profession:cleaned(100),relationship:cleaned(100),
  positiveQualities:paragraph(),mostAdmiredQuality:paragraph(),uniqueTraits:paragraph(),
  weaknesses:paragraph(),negativeBehaviours:paragraph(false),uncomfortableTruth:paragraph(false),
  untappedPotential:paragraph(),personalAdvice:paragraph(),finalMessage:paragraph(),
  website:z.string().max(100).optional().default(''),startedAt:z.number().int().positive()
}).strict();
export const loginSchema=z.object({email:z.email().max(254).transform(s=>s.toLowerCase()),password:z.string().min(1).max(256)}).strict();
