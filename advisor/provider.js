import { RESPONSE_SCHEMA } from './schema.js';
export const MODEL='@cf/zai-org/glm-4.7-flash';
export async function runProvider(ai,messages) {
 if(!ai || typeof ai.run!=='function') throw new Error('binding unavailable');
 const requestMessages=messages.map((message,index)=>index===0?{...message,content:message.content+'\nRequired JSON schema: '+JSON.stringify(RESPONSE_SCHEMA)}:message);
 const result=await ai.run(MODEL,{messages:requestMessages,max_completion_tokens:800,temperature:0.2,response_format:{type:'json_object'}});
 return {response:result?.choices?.[0]?.message?.content};
}
