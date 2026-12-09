import { RESPONSE_SCHEMA } from './schema.js';
export const MODEL='@cf/zai-org/glm-4.7-flash';
export async function runProvider(ai,messages) {
 if(!ai || typeof ai.run!=='function') throw new Error('binding unavailable');
 const requestMessages=messages.map((message,index)=>index===0?{...message,content:message.content+'\nRequired JSON schema: '+JSON.stringify(RESPONSE_SCHEMA)}:message);
 const result=await ai.run(MODEL,{messages:requestMessages,max_completion_tokens:2048,chat_template_kwargs:{enable_thinking:false},temperature:0.2,response_format:{type:'json_object'}});
 const choice=result?.choices?.[0];
 if(choice?.message?.content==null) console.warn('advisor: empty_completion',{finishReason:['length','stop','content_filter','tool_calls'].includes(choice?.finish_reason)?choice.finish_reason:'unknown',completionTokens:Number.isSafeInteger(result?.usage?.completion_tokens)?result.usage.completion_tokens:null});
 return {response:choice?.message?.content};
}
