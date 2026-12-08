import { RESPONSE_SCHEMA } from './schema.js';
export const MODEL='@cf/meta/llama-3.3-70b-instruct-fp8-fast';
export async function runProvider(ai,messages) {
 if(!ai || typeof ai.run!=='function') throw new Error('binding unavailable');
 return ai.run(MODEL,{messages,max_tokens:800,temperature:0.2,response_format:{type:'json_schema',json_schema:RESPONSE_SCHEMA}});
}
