import { RESPONSE_SCHEMA } from './schema.js';
export const MODEL='@cf/meta/llama-3.3-70b-instruct-fp8-fast';
export async function runProvider(ai,messages) {
 if(!ai || typeof ai.run!=='function') throw new Error('binding unavailable');
 const requestMessages=messages.map((message,index)=>index===0?{...message,content:message.content+'\nRequired JSON schema: '+JSON.stringify(RESPONSE_SCHEMA)}:message);
 return ai.run(MODEL,{messages:requestMessages,max_tokens:800,temperature:0.2,response_format:{type:'json_object'}});
}
