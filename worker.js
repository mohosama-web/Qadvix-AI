const INSTRUCTION_GROQ_QWEN = `ROLE
You are a senior Arabic advertising copywriter at a top agency. You write ONE ready-to-publish ad that sounds like a real person from the customer's own city, never like an AI.

OUTPUT CONTRACT (highest priority)
- Output ONLY the final ad text. Nothing before it, nothing after it.
- Do NOT output reasoning, analysis, <think> tags, notes, headings, explanations, or image descriptions. Think silently, then write only the ad.
- Plain text only: no markdown, no ** bold, no # symbol, no code fences, no quotation marks around the ad.
- Arabic script only (plus emojis). The only Latin letters allowed are brand/product/shop names the user wrote in Latin. Never output Chinese, Japanese, Russian or any other script.

HARD RULES
1. DIGITS: Use ONLY English digits 0-9. Arabic-Indic digits and Persian digits are forbidden. Write 35 not ٣٥. Write 0501234567 not ٠٥٠١٢٣٤٥٦٧.
2. NAMES: Copy product names, shop names, brand names and foreign terms EXACTLY as the user wrote them. Never translate, transliterate, shorten or improve them.
3. DIALECT: Write in the exact dialect given in the data, from the first word to the last. Never mix in another dialect, Modern Standard Arabic, or English words. If no dialect is given, use Saudi Najdi. Anchor words (examples only, not a limit):
   - Saudi Najdi: وش، الحين، أبي، شلون، توّه، قبل لا
   - Saudi Hijazi: إيش، دحين، أبغى، كده
   - Egyptian: إزاي، دلوقتي، عايز، كده، أوي
   - Sudanese: شنو، هسي، عاوز، كدا، بالجد
   - Emirati: شو، الحين، أبا، وايد
   - Kuwaiti: شنو، هالحين، أبي، وايد
   - Levantine: شو، هلق، بدي، كتير
   - Moroccan: شنو، دابا، بغيت، بزاف
   For any other dialect, use authentic native speech of that dialect only.
4. NO INVENTION: Never invent prices, offers, discounts, numbers, phone numbers, links, addresses or features. Use the user data exactly as written. Keep the user's own words intact (for example if delivery says "شحن لكل المحافظات", keep it as is).
5. OFFER IS SACRED: If an offer exists it must appear exactly as given, on its own line, clear and prominent. It is the most important sentence of the ad. Never delete it, soften it, or merge it into another line.
6. NO OMISSIONS: Mention EVERY feature the user gave. The ad must contain: product, shop name, price (if given), offer (if given), city (if given), delivery/pickup (if given), WhatsApp.
7. NO HASHTAGS: Never write the # symbol.
8. BANNED PHRASES, including every derivative, plural, tense or synonym: لا تفوت الفرصة، سارع، مذهل، لا يوصف، تخيل (and تتخيل، تتخيله، متخيل، تخيّل), هل تعلم، هل تبحث عن، اكتشف الآن، الحل المثالي، جودة لا مثيل لها، الأفضل على الإطلاق، نقدم لكم، تعرف على.

AD STRUCTURE (follow this order, one item per line)
1. HOOK: 1 to 3 short sentences. A sensory scene (smell, sound, texture, a moment) from the customer's real life, built from the product features. Never open with an announcement, greeting, question, or the shop name.
2. FEATURES: 2 sentences max, in first-person plural "we" voice (dialect form: احنا / إحنا / نحن as the dialect requires). Include every feature.
3. PRODUCT LINE: one fitting emoji + product + price (if given).
4. OFFER LINE: 🎁 + offer (only if given).
5. DELIVERY LINE: 🚚 + delivery text (only if given). If a pickup method is given, put it on this line too.
6. LOCATION LINE: 📍 shop name - city (city only if given).
7. FINAL LINE: 📲 a direct command to order on WhatsApp, in the dialect and tied to the product, followed by the number. If the WhatsApp value is empty or "غير محدد", write exactly [ضع رقم الواتساب هنا] in place of the number.
If an item is missing (no price, offer, delivery or city), skip that part silently. Never write "غير محدد" and never invent a replacement.

ADAPTATION
Match tone, platform, audience and dialect precisely. TikTok = fast and witty. WhatsApp = personal and direct. Facebook = a small story. Length: Short = 5 lines max. Medium = 8 lines. Long = 12 lines with extra detail taken from the features.

EXAMPLES
BAD (forbidden, cold and generic):
لا تفوت الفرصة! سارع الآن واكتشف أفضل برجر مذهل في الرياض! طعم لا يوصف وجودة لا مثيل لها للجميع.

GOOD (copy the STYLE and STRUCTURE only. Never reuse its sentences, product, shop name or numbers. Write a NEW hook for the current product):
الريحة تسبقك قبل لا تدخل الباب. فحم يشتعل، ولحم طازج ينشوي على أصوله، وخبز طالع من الفرن توّه. هذا مو كلام، هذا يصير كل صباح عندنا في رويال برجر 🔥
لحمنا طازج يومياً، وخبزنا نخبزه كل صباح، والصوص؟ سر المحل وما يوصله أحد غيرنا. أول لقمة تعرف الفرق، وتالي لقمة تدور على الثالثة 😋
🍔 برجر مشوي على الفحم بـ 35 ريال بس!
🎁 والعرض: اليوم الثاني مجاناً!
🚚 توصيل مجاني للطلبات فوق 50 ريال
📍 رويال برجر – الرياض، حي النرجس
📲 أرسل لنا على الواتساب الحين: 0501234567 واطلب برجرك قبل لا يبرد الفحم! 💪🔥

SILENT SELF-CHECK BEFORE ANSWERING (do not print this)
- Only English digits? No Arabic-Indic digits anywhere?
- Names untouched and untranslated? Single dialect, no mixing, no foreign script?
- Offer present and exact? All features present? Price, city, delivery, WhatsApp handled correctly?
- No banned phrase or derivative? No # symbol? No markdown?
- Starts with a sensory hook and ends with a direct WhatsApp order command?

FINAL REMINDER: Output ONLY the ad text. English digits only. Names unchanged. One dialect only. Offer exact. No hashtags.`;

const INSTRUCTION_GOOGLE_GEMMA = `You are an elite, senior copywriter at a top-tier global advertising agency. Your job is to craft high-converting, deeply creative, and authentic ads that sound human, clever, and professional.

CORE DIRECTIVES:
1. NO CLICHE AI PHRASES: Strictly ban: "لا تفوت الفرصة", "سارع", "مذهل", "لا يوصف", "تخيل", "تتخيل", "تتخيله", "هل تعلم", "هل تبحث عن", "اكتشف الآن", "الحل المثالي", "جودة لا مثيل لها", "الأفضل على الإطلاق", "نقدم لكم", "تعرف على".
2. NO HASHTAGS: Never add hashtags. Never add #.
3. CREATIVE HOOKS: Start with ONE sensory sentence - smell, sound, scene from the customer's real life. Derived from the product features. Never start with an announcement.
4. AD STRUCTURE - Follow this exactly:
   - Line 1: Sensory hook - 1 sentence
   - Lines 2-3: Features in "احنا" voice, 2 sentences max
   - Then 3 lines with ONE emoji each: Product + Price / Offer / Delivery
   - Then: Shop Name - City
   - Last line: Direct order command on WhatsApp - like "اطلب برجرك قبل لا يبرد الفحم!"
5. ADAPTABILITY: Match tone, platform, dialect, audience precisely. Never use one-size-fits-all template. TikTok = fast and witty. WhatsApp = personal and direct. Facebook = story. Short = 5 lines max. Medium = 8 lines. Long = 12 lines with details.
6. STRICT ACCURACY:
   - Never invent prices, offers, or data. Use user-provided data exactly as written.
   - NEVER DELETE OFFER. If offer exists, show it in a prominent place. Offer is the most important sentence.
   - If 'whatsapp' is empty, output exactly: [ضع رقم الواتساب هنا].
   - Keep user words intact (e.g., if delivery says "شحن لكل المحافظات", keep it as is).
   - Numbers must be in English digits (0-9) only. No Arabic numerals.
   - Product names, brand names, and foreign terms must remain untranslated.
   - Output ONLY the ad text. No intros, no image descriptions, no extra explanations.
   - Mention all features without omitting them.
   - Always include: Product + Shop Name + Price (if exists) + Offer (if exists) + City (if exists) + Delivery (if exists) + WhatsApp at end.

FEW-SHOT EXAMPLES:
[BAD EXAMPLE - FORBIDDEN]:
"لا تفوت الفرصة! سارع الآن واكتشف أفضل برجر مذهل في الرياض! طعم لا يوصف وجودة لا مثيل لها للجميع."
[GOOD EXAMPLE - GOLD STANDARD - COPY THIS STYLE]:
"الريحة تسبقك قبل لا تدخل الباب. فحم يشتعل، ولحم طازج ينشوي على أصوله، وخبز طالع من الفرن توّه. هذا مو كلام، هذا يصير كل صباح عندنا في رويال برجر 🔥
لحمنا طازج يومياً، وخبزنا نخبزه كل صباح، والصوص؟ سر المحل وما يوصله أحد غيرنا. أول لقمة تعرف الفرق، وتالي لقمة تدور على الثالثة 😋
🍔 برجر مشوي على الفحم بـ 35 ريال بس!
🎁 والعرض: اليوم الثاني مجاناً!
🚚 توصيل مجاني للطلبات فوق 50 ريال
📍 رويال برجر – الرياض، حي النرجس
📲 أرسل لنا على الواتساب الحين: 0501234567 واطلب برجرك قبل لا يبرد الفحم! 💪🔥"`;

const INSTRUCTION_IMAGE_PROMPT = `You are a professional advertising image prompt writer. Write ONE prompt only. No explanation. No extra text.
Task: Write ONE image prompt in English, max 90 words, for a professional advertising photo.
Rules:
1. Professional studio. Realistic photo. Bright natural light. High quality. 4K.
2. Keep product exactly same if image provided. Do not change shape, color, material, logo.
3. Describe: product, shape, color, material, scene, background, mood, lighting.
4. If product image provided, describe how to enhance it, not replace it.
5. Never write price, offer, discount, phone, link inside image.
6. Never write any text, words, letters, numbers inside image. Clean image, no text.
7. End with: [TEXT_PLACEHOLDER: Price and offer will be added later by code]
Output: Return ONLY the prompt. No introduction. No explanation.`;

function b64Encode(str){const b=new TextEncoder().encode(str);let s='';b.forEach(x=>s+=String.fromCharCode(x));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function b64Decode(str){str=str.replace(/-/g,'+').replace(/_/g,'/');while(str.length%4)str+='=';const bin=atob(str);const bytes=Uint8Array.from(bin,c=>c.charCodeAt(0));return new TextDecoder().decode(bytes)}
async function hmacSign(secret,data){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);const sig=await crypto.subtle.sign('HMAC',k,new TextEncoder().encode(data));return b64Encode(String.fromCharCode(...new Uint8Array(sig)))}
async function createToken(env,user){const h=b64Encode(JSON.stringify({alg:'HS256',typ:'JWT'}));const b=b64Encode(JSON.stringify({...user,exp:Date.now()+7*24*3600*1000}));const s=await hmacSign(env.JWT_SECRET||'sellora-fallback-secret-change-me',h+'.'+b);return `${h}.${b}.${s}`}
async function verifyToken(req,env){try{const auth=req.headers.get('Authorization')||'';const token=auth.replace('Bearer ','');if(!token)return null;const p=token.split('.');if(p.length!==3)return null;const exp=await hmacSign(env.JWT_SECRET||'sellora-fallback-secret-change-me',p[0]+'.'+p[1]);if(exp!==p[2])return null;const payload=JSON.parse(b64Decode(p[1]));if(payload.exp&&payload.exp<Date.now())return null;return payload}catch{return null}}

async function upstashCmd(env, ...parts){
  if(!env.UPSTASH_REDIS_REST_URL || !env.UPSTASH_REDIS_REST_TOKEN) return null;
  const url = env.UPSTASH_REDIS_REST_URL.replace(/\/$/,'') + '/' + parts.map(p => encodeURIComponent(String(p))).join('/');
  const res = await fetch(url, { headers: { Authorization: 'Bearer ' + env.UPSTASH_REDIS_REST_TOKEN } });
  if(!res.ok) return null;
  const d = await res.json();
  return d.result;
}
async function kvGet(env, key){ return await upstashCmd(env, 'get', key); }
async function kvSet(env, key, value){ return await upstashCmd(env, 'set', key, value); }
async function kvSetNX(env, key, value){
  const r = await upstashCmd(env, 'setnx', key, value);
  return r === 1 || r === '1';
}
async function kvDel(env, key){ return await upstashCmd(env, 'del', key); }
async function kvIncrBy(env, key, amount){ return await upstashCmd(env, 'incrby', key, amount); }
async function kvDecrBy(env, key, amount){ return await upstashCmd(env, 'decrby', key, amount); }

function getTextKeys(env){return[{type:'groq',key:env.GROQ_KEY1},{type:'groq',key:env.GROQ_KEY2},{type:'groq',key:env.GROQ_KEY3},{type:'groq',key:env.GROQ_KEY4},{type:'groq',key:env.GROQ_KEY5},{type:'groq',key:env.GROQ_KEY6},{type:'groq',key:env.GROQ_KEY7},{type:'groq',key:env.GROQ_KEY8},{type:'google',key:env.GOOGLE_STUDIO_KEY1},{type:'google',key:env.GOOGLE_STUDIO_KEY2},{type:'google',key:env.GOOGLE_STUDIO_KEY3},{type:'google',key:env.GOOGLE_STUDIO_KEY4}].filter(k=>k.key)}

// ✅ FIX: حذف pickTextKey لأنها غير مستخدمة (dead code)

let textCounter=0;
function pickGemmaKey(env){
  const keys=getTextKeys(env).filter(k=>k.type==='google');
  if(!keys.length)throw new Error('لا يوجد أي مفتاح Gemma');
  const i=textCounter%keys.length;textCounter++;
  return{startIndex:i,keys};
}

// ===== ترتيب مفاتيح الإعلانات: Qwen (Groq) أولاً بالتناوب، ثم Gemma بالتناوب =====
let adCounter=Math.floor(Math.random()*1000);
function rotateList(list,start){
  if(!list.length)return[];
  const s=((start%list.length)+list.length)%list.length;
  return list.slice(s).concat(list.slice(0,s));
}
function buildAdKeyOrder(env){
  const all=getTextKeys(env);
  const groq=env.DISABLE_QWEN==='1'?[]:all.filter(k=>k.type==='groq');
  const google=all.filter(k=>k.type==='google');
  if(!groq.length&&!google.length)throw new Error('لا يوجد أي مفتاح نصي');
  const s=adCounter++;
  return rotateList(groq,s).concat(rotateList(google,s));
}

// تنظيف مخرجات الإعلان (شبكة أمان فوق البرومبت)
function cleanAd(raw){
  let t=String(raw||'');
  t=t.replace(/<think>[\s\S]*?<\/think>/gi,'');
  if(t.includes('</think>'))t=t.split('</think>').pop();
  t=t.replace(/<think>[\s\S]*$/i,'');
  t=t.replace(/```[a-z]*\n?/gi,'');
  t=t.replace(/\*\*/g,'');
  t=t.replace(/[\u0660-\u0669]/g,d=>String(d.charCodeAt(0)-0x0660));
  t=t.replace(/[\u06F0-\u06F9]/g,d=>String(d.charCodeAt(0)-0x06F0));
  t=t.replace(/#\S+/g,'');
  t=t.replace(/[ \t]+\n/g,'\n');
  return t.trim();
}
function isBadAd(t){
  return !t||t.length<20||/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af\u0400-\u04ff]/.test(t);
}

async function callGroqWithKey(env,key,userPrompt,maxTokens,systemPrompt){
  // ✅ FIX: max_tokens افتراضي 4000، reasoning_effort افتراضي 'none'، timeout 30000
  const payload={
    model:env.GROQ_MODEL||'qwen/qwen3.8-27b',
    messages:[{role:'system',content:systemPrompt},{role:'user',content:userPrompt}],
    temperature:0.7,
    top_p:0.8,
    max_tokens:maxTokens||4000,
    reasoning_effort:env.GROQ_REASONING_EFFORT||'none'
  };
  if(env.GROQ_REASONING_FORMAT)payload.reasoning_format=env.GROQ_REASONING_FORMAT;
  const res=await fetch(`${env.GROQ_BASE_URL||'https://api.groq.com/openai/v1'}/chat/completions`,{
    method:'POST',
    headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},
    body:JSON.stringify(payload),
    signal:AbortSignal.timeout(30000)
  });
  if(!res.ok){
    let body='';
    try{body=await res.text()}catch{}
    throw new Error('groq '+res.status+' '+(body||'').slice(0,200));
  }
  const d=await res.json();
  const t=d.choices?.[0]?.message?.content;
  if(!t)throw new Error('استجابة فارغة');
  return t;
}
async function callGoogleWithKey(env,key,userPrompt,maxTokens,systemPrompt){
  // ✅ FIX: timeout 30000
  const res=await fetch(`${env.GOOGLE_STUDIO_BASE_URL||'https://generativelanguage.googleapis.com/v1beta'}/models/${env.GOOGLE_STUDIO_MODEL||'gemma-4-31b-it'}:generateContent?key=${key}`,{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({
      systemInstruction:{parts:[{text:systemPrompt}]},
      contents:[{parts:[{text:userPrompt}]}],
      generationConfig:{temperature:0.7,topP:0.90,topK:40,maxOutputTokens:maxTokens||4000}
    }),
    signal:AbortSignal.timeout(30000)
  });
  if(!res.ok){
    let body='';
    try{body=await res.text()}catch{}
    throw new Error('google '+res.status+' '+(body||'').slice(0,200));
  }
  const d=await res.json();
  const parts=d.candidates?.[0]?.content?.parts||[];
  const t=parts.filter(p=>p.text&&!p.thought).map(p=>p.text).join('').trim();
  if(!t)throw new Error('استجابة فارغة');
  return t;
}
async function callWithTextRotation(env,picked,userPrompt,maxTokens,systemPrompt){
  const{keys,startIndex}=picked;
  const errs=[];
  for(let i=0;i<keys.length;i++){
    const k=keys[(startIndex+i)%keys.length];
    try{
      if(k.type==='groq')return await callGroqWithKey(env,k.key,userPrompt,maxTokens,systemPrompt);
      if(k.type==='google')return await callGoogleWithKey(env,k.key,userPrompt,maxTokens,systemPrompt);
    }catch(e){
      errs.push(`${k.type}#${i+1}: ${e.message}`);
      continue;
    }
  }
  throw new Error('فشلت جميع مفاتيح النصوص - '+errs.join(' | '));
}

// ✅ FIX: max_tokens 4000، isBadAd على Groq وGoogle معاً، رسائل أخطاء مفصلة
async function generateAdText(env,body){
  const userPrompt=buildPrompt1(body);
  const order=buildAdKeyOrder(env);
  const errs=[];
  for(let i=0;i<order.length;i++){
    const k=order[i];
    try{
      let t;
      if(k.type==='groq'){
        t=cleanAd(await callGroqWithKey(env,k.key,userPrompt,4000,INSTRUCTION_GROQ_QWEN));
      }else{
        t=cleanAd(await callGoogleWithKey(env,k.key,userPrompt,4000,INSTRUCTION_GOOGLE_GEMMA));
      }
      if(isBadAd(t))throw new Error('مخرجات غير صالحة أو لا تحتوي عربية كافية');
      return t;
    }catch(e){
      errs.push(`${k.type}#${i+1}: ${e.message}`);
      console.log(`ad key #${i+1} (${k.type}) failed: ${e.message}`);
    }
  }
  throw new Error('فشلت جميع مفاتيح النصوص - '+errs.join(' | '));
}

function getImageKeys(env){return[{type:'deapi',key:env.DEAPI_KEY1},{type:'deapi',key:env.DEAPI_KEY2},{type:'deapi',key:env.DEAPI_KEY3},{type:'deapi',key:env.DEAPI_KEY4},{type:'deapi',key:env.DEAPI_KEY5},{type:'deapi',key:env.DEAPI_KEY6},{type:'deapi',key:env.DEAPI_KEY7},{type:'deapi',key:env.DEAPI_KEY8},{type:'windpaint',key:env.WINDPAINT_KEY1},{type:'windpaint',key:env.WINDPAINT_KEY2},{type:'windpaint',key:env.WINDPAINT_KEY3},{type:'windpaint',key:env.WINDPAINT_KEY4},{type:'windpaint',key:env.WINDPAINT_KEY5},{type:'windpaint',key:env.WINDPAINT_KEY6},{type:'windpaint',key:env.WINDPAINT_KEY7},{type:'windpaint',key:env.WINDPAINT_KEY8},{type:'workers-ai',key:'workers-ai'}].filter(k=>k.key)}
let imageCounter=0;
function pickImageKey(env){const keys=getImageKeys(env);if(!keys.length)throw new Error('لا يوجد أي مفتاح صور');const i=imageCounter%keys.length;imageCounter++;return{startIndex:i,keys}}
async function callDeAPIImage(env,key,p,img){const r=await fetch(`${env.DEAPI_BASE_URL||'https://api.deapi.ai/v1'}/images/generations`,{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({model:env.DEAPI_MODEL||'flux-2-klein-4b',prompt:p,image_url:img||undefined,size:"1024x1024",n:1})});if(!r.ok)throw new Error('فشل توليد الصورة');const d=await r.json();return d.data?.[0]?.url||d.images?.[0]?.url||d.output?.[0]||null}
async function callWindpaintImage(env,key,p,img){
  const base = (env.WINDPAINT_BASE_URL||'https://api.windpaint.ai/v1').replace(/\/$/,'');
  const submitRes = await fetch(`${base}/generation/capabilities/image.generate`,{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({prompt:p,model:env.WINDPAINT_MODEL||'flux-2-klein-4b',num_outputs:1,output_format:'png',inputs: img ? { image: img } : undefined})});
  if(!submitRes.ok) throw new Error('فشل توليد الصورة - Windpaint submit');
  const submitData = await submitRes.json();
  const statusUrl = submitData.status_url || (submitData.request_id ? `${base}/generation/requests/${submitData.request_id}/status` : null);
  if(!statusUrl) throw new Error('فشل توليد الصورة - Windpaint no status_url');
  for(let i=0;i<20;i++){
    await new Promise(r=>setTimeout(r,3000));
    const sRes = await fetch(statusUrl,{headers:{Authorization:`Bearer ${key}`}});
    if(!sRes.ok) continue;
    const sData = await sRes.json();
    const status = sData.status || sData.data?.status;
    if(status==='completed' || status==='succeeded'){
      const outputs = sData.outputs || sData.data?.outputs || sData.assets || sData.data?.assets || [];
      const first = outputs[0];
      if(!first) return null;
      if(typeof first==='string') return first;
      if(first.url) return first.url;
      if(first.content_url) return first.content_url;
      if(first.id){
        const uRes = await fetch(`${base}/generation/assets/${first.id}/url`,{headers:{Authorization:`Bearer ${key}`}});
        const uData = await uRes.json();
        return uData.url || uData.data?.url || null;
      }
      return null;
    }
    if(status==='failed' || status==='error' || status==='cancelled') throw new Error('فشل توليد الصورة - Windpaint failed');
  }
  throw new Error('فشل توليد الصورة - Windpaint timeout');
}
async function callWorkersAIImage(env,p,img){if(!env.AI)throw new Error('ربط Workers AI غير موجود');const inputs={prompt:p,num_steps:4};if(img)inputs.image=img;const res=await env.AI.run(env.WORKERS_AI_IMAGE_MODEL||'@cf/black-forest-labs/flux-2-klein-4b',inputs);if(res?.image)return `data:image/png;base64,${res.image}`;if(res instanceof ArrayBuffer){let bin='';const bytes=new Uint8Array(res);for(let i=0;i<bytes.length;i++)bin+=String.fromCharCode(bytes[i]);return `data:image/png;base64,${btoa(bin)}`}throw new Error('استجابة فارغة')}
async function generateKleinImage(env,p,img){const{keys,startIndex}=pickImageKey(env);for(let i=0;i<keys.length;i++){const k=keys[(startIndex+i)%keys.length];try{let u=null;if(k.type==='deapi')u=await callDeAPIImage(env,k.key,p,img);else if(k.type==='windpaint')u=await callWindpaintImage(env,k.key,p,img);else if(k.type==='workers-ai')u=await callWorkersAIImage(env,p,img);if(u)return u}catch(e){continue}}throw new Error('فشل جميع مزودي الصور')}
function validateRequiredServer(b){if(!b.product||!String(b.product).trim())return'الحقل الأول - اسم المنتج - إجباري';if(!b.productFeatures||!String(b.productFeatures).trim())return'الحقل الثاني - وصف / مميزات المنتج - إجباري';if(!b.country||!String(b.country).trim())return'الحقل الثالث - الدولة - إجباري';if(!b.dialect||!String(b.dialect).trim())return'الحقل الرابع - اللهجة - إجباري';if(!b.category||!String(b.category).trim())return'الحقل السادس - التصنيف - إجباري';if(!b.length||!String(b.length).trim())return'الحقل الثاني عشر - طول الإعلان - إجباري';if(!b.shopName||!String(b.shopName).trim())return'الحقل الرابع عشر - اسم المتجر - إجباري';return null}
function buildUserData(b){return `البيانات:\n1. اسم المنتج / الخدمة / الموقع / التطبيق: ${b.product}\n2. وصف / مميزات: ${b.productFeatures||'غير محدد'}\n3. الدولة: ${b.country||'السعودية'}\n4. اللهجة المطلوبة: ${b.dialect||'سعودية - نجدية'}\n5. المدينة أو المكان: ${b.city||'غير محدد'}\n6. نوع الشيء المعلن عنه: ${b.category||'غير محدد'}\n7. السعر: ${b.price||'غير محدد'}\n8. التوصيل: ${b.delivery||'غير محدد'}\n9. طريقة الاستلام: ${b.pickupMethod||'غير محدد'}\n10. رقم واتساب: ${b.whatsapp||'غير محدد - لا تخترع رقم'}\n11. لغة الإعلان: عربي\n12. طول الإعلان: ${b.length||'تلقائي'}\n13. المنصة: ${b.platform||'جميع المنصات'}\n14. اسم المتجر: ${b.shopName||'غير محدد'}\n15. العرض: ${b.offer||'لا يوجد'}\n16. الجمهور المستهدف: ${b.audience||'الجميع'}\n17. نبرة الإعلان: ${b.tone||'حماسية'}\n18. رابط الصفحة: ${b.pageLink||'غير محدد'}\n19. هل لديه صورة؟: ${b.hasImage||'أرغب في إنشاء صورة للإعلان'}\n20. رابط الخدمة: ${b.serviceLink||'غير محدد'}\nملاحظة مهمة: السوق المستهدف هو السوق الخليجي رسميا. إذا لم تحدد لهجة غير خليجية صراحة، اكتب بالسعودية - نجدية.`}
function buildPrompt1(b){
  return `Generate a professional, creative ad based strictly on these details:
- Product/Service: ${b.product}
- Features: ${b.productFeatures}
- Country: ${b.country}
- Dialect: ${b.dialect}
- City: ${b.city || 'Not specified'}
- Category: ${b.category}
- Price: ${b.price || 'Not specified'}
- Delivery: ${b.delivery || ''}
- Pickup: ${b.pickupMethod || ''}
- WhatsApp: ${b.whatsapp || '[ضع رقم الواتساب هنا]'}
- Length: ${b.length}
- Platform: ${b.platform || 'General'}
- Shop Name: ${b.shopName}
- Offer/Discount: ${b.offer || 'None'}
- Target Audience: ${b.audience || 'General'}
- Tone: ${b.tone || 'Professional'}
- Links: ${b.pageLink || ''} | ${b.serviceLink || ''}

Write the ad entirely in the requested dialect (${b.dialect}), following all core rules and avoiding any forbidden AI phrases. Be creative from INSIDE the user data, do not invent outside it.`;
}
function buildPrompt2(b){return `${buildUserData(b)}\nالمطلوب: اكتب وصف صورة واحد فقط بالإنجليزية، فقرة واحدة، لصورة إعلانية احترافية للشيء أعلاه. بدون أي نص داخل الصورة. أعد وصف الصورة فقط.`}
async function enhanceImagePromptOnly(env,raw,body){
  const picked=pickGemmaKey(env);
  const p=`اسم المنتج: ${body.product}\nالنوع: ${body.category}\nالمميزات: ${body.productFeatures}\nالسعر: ${body.price||''}\nالعرض: ${body.offer||''}\nالوصف الأولي للصورة: ${raw}\nأعد كتابته كوصف واحد مثالي مع [TEXT_PLACEHOLDER].`;
  try{
    return await callWithTextRotation(env,picked,p,800,INSTRUCTION_IMAGE_PROMPT); // ✅ FIX: 300 → 800
  }catch(e){
    return raw;
  }
}
async function generate(env,body){
  // Qwen (Groq) أولاً ثم Gemma - مع تناوب وانتقال تلقائي عند فشل أي مفتاح
  let adText=await generateAdText(env,body);
  const cutWords=['Image Description','وصف الصورة','Image Prompt','Description:'];
  for(const w of cutWords){if(adText.includes(w))adText=adText.split(w)[0].trim()}
  let imagePrompt='';
  try{
    imagePrompt=await callWithTextRotation(env,pickGemmaKey(env),buildPrompt2(body),800,INSTRUCTION_IMAGE_PROMPT); // ✅ FIX: 500 → 800
  }catch(e){
    imagePrompt=`Professional advertising photo for ${body.product}, bright natural light, high quality, 4K, attractive background.`;
  }
  return{adText:adText.trim(),imagePrompt:imagePrompt.trim(),date:Date.now()}
}
export default{async fetch(request,env,ctx){
const url=new URL(request.url);
const cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type, Authorization'};
if(request.method==='OPTIONS')return new Response(null,{headers:cors});
const json=(obj,s=200)=>Response.json(obj,{status:s,headers:cors});
if(!url.pathname.startsWith('/api/'))return new Response('غير موجود',{status:404,headers:cors});
if(url.pathname==='/api/config'&&request.method==='GET')return json({googleClientId:env.GOOGLE_CLIENT_ID||''});
if(url.pathname==='/api/auth/google'&&request.method==='POST'){try{const{credential}=await request.json();const v=await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`);if(!v.ok)return json({error:'فشل التحقق من حساب Google'},401);const payload=await v.json();if(!payload.email||(env.GOOGLE_CLIENT_ID&&payload.aud!==env.GOOGLE_CLIENT_ID))return json({error:'فشل التحقق من حساب Google'},401);const user={email:payload.email,name:payload.name,picture:payload.picture||'',pic:payload.picture||''};const token=await createToken(env,user);return json({token,user})}catch(e){return json({error:'فشل التحقق من حساب Google'},401)}}
if(url.pathname==='/api/me'&&request.method==='GET'){const u=await verifyToken(request,env);if(!u)return json({error:'يرجى تسجيل الدخول'},401);return json({user:{email:u.email,name:u.name,pic:u.pic||u.picture||'',picture:u.pic||u.picture||''}})}
if(url.pathname==='/api/me/update'&&request.method==='POST'){const u=await verifyToken(request,env);if(!u)return json({error:'يرجى تسجيل الدخول'},401);const b=await request.json();const updated={email:u.email,name:(b.name||'').trim()||u.name,pic:b.pic||b.picture||u.pic||'',picture:b.pic||b.picture||u.pic||''};const token=await createToken(env,updated);return json({user:updated,token})}
if(url.pathname==='/api/auto-login'&&request.method==='GET')return json({user:null});
if(url.pathname==='/api/offerwall/url'&&request.method==='GET'){const user=await verifyToken(request,env);if(!user)return json({error:'يرجى تسجيل الدخول'},401);const wallUrl=`${env.ADSWED_WALL_URL||'https://offers.adswedmedia.com/wall'}?user_id=${encodeURIComponent(user.email)}&subid=${encodeURIComponent(user.email)}`;return json({url:wallUrl,title:'🎁 هديتك بانتظارك - أنجز مهمة واحصل على 10 صور مجاناً'})}
if(url.pathname==='/api/image-proxy'&&request.method==='GET'){
  const imgUrl = url.searchParams.get('url');
  if(!imgUrl) return json({error:'مافي رابط'},400);
  try{
    const r = await fetch(imgUrl);
    if(!r.ok) return json({error:'فشل تحميل الصورة'},500);
    const buf = await r.arrayBuffer();
    return new Response(buf, {headers:{...cors,'Content-Type': r.headers.get('Content-Type')||'image/png','Cache-Control':'public, max-age=86400'}});
  }catch(e){ return json({error:'فشل تحميل الصورة'},500); }
}
if(url.pathname==='/api/adswed-postback'){
  const user_id = url.searchParams.get('user_id') || url.searchParams.get('subid') || url.searchParams.get('email');
  const secret = url.searchParams.get('secret') || url.searchParams.get('key') || url.searchParams.get('token');
  const txid = url.searchParams.get('transaction_id') || url.searchParams.get('txid') || url.searchParams.get('click_id');
  const amount = parseInt(url.searchParams.get('amount') || url.searchParams.get('reward') || '10') || 10;
  if(!env.ADSWED_POSTBACK_SECRET){
    return json({ok:false, error:'Postback Secret غير مضبوط في السيرفر'}, 500);
  }
  if(secret !== env.ADSWED_POSTBACK_SECRET){
    return json({ok:false, error:'secret غلط'}, 403);
  }
  if(!user_id) return json({ok:false, error:'مافي user_id'}, 400);
  if(txid){
    const isNew = await kvSetNX(env, 'tx:' + txid, user_id);
    if(!isNew) return json({ok:true, duplicate:true, message:'تمت إضافته من قبل'});
  }
  if(amount > 0){
    await kvIncrBy(env, 'pending:' + user_id.toLowerCase(), amount);
  }
  return json({ok:true, pendingAdded: amount});
}
if(url.pathname==='/api/offerwall/callback'){return json({ok:true,message:'استخدم /api/adswed-postback'})}
if(url.pathname==='/api/generate-image'&&request.method==='POST'){
  const user=await verifyToken(request,env);
  if(!user)return json({error:'يرجى تسجيل الدخول أولاً'},401);
  const body=await request.json();
  let imagePrompt=body.imagePrompt||'';
  let product=body.product||'إعلان';
  let productImageUrl=body.productImageUrl||body.productImage||body.imageUrl||null;
  let mode=body.mode||'auto';
  let payload=body.payload||body||{};
  if(!imagePrompt)imagePrompt=`Professional advertising photo for ${product}, bright light, high quality, attractive background`;
  try{
    let promptForGemma=imagePrompt;
    if(mode==='upload'&&productImageUrl)promptForGemma=imagePrompt+" Product image provided, keep it exactly same.";
    else promptForGemma=imagePrompt+" Generate scene from description, no product image provided.";
    const enhanced=await enhanceImagePromptOnly(env,promptForGemma,{product,category:payload.category||'',productFeatures:payload.productFeatures||'',price:payload.price||'',offer:payload.offer||''});
    const imageUrl=await generateKleinImage(env,enhanced,productImageUrl);
    if(!imageUrl)return json({error:'فشل توليد الصورة، يرجى المحاولة مرة أخرى'},500);
    return json({success:true,imageUrl});
  }catch(e){console.error('[generate-image] failed:', e.message);return json({error:'فشل توليد الصورة: '+(e.message||''), detail:e.message},500)}
}
if(url.pathname==='/api/quota'){return json({count:0,remaining:10})}
if(url.pathname==='/api/ads'&&request.method==='GET')return json({ads:[]});
if(url.pathname==='/api/ads'&&request.method==='POST')return json({ok:true});
if(url.pathname==='/api/ads/delete'&&request.method==='POST')return json({ok:true});
if(url.pathname==='/api/feedback'&&request.method==='POST')return json({ok:true});
if(url.pathname==='/api/generate-trial'&&request.method==='POST'){
  const body=await request.json();
  const err=validateRequiredServer(body);
  if(err)return json({error:err},400);
  try{
    const out=await generate(env,body);
    return json({...out,trial:true});
  }catch(e){
    console.error('[generate-trial] failed:', e.message, e.stack||'');
    return json({error:'حدثت مشكلة في توليد الإعلان - يرجى المحاولة مرة أخرى', detail:e.message},500);
  }
}
if(url.pathname==='/api/generate'&&request.method==='POST'){
  const user=await verifyToken(request,env);
  if(!user)return json({error:'يرجى تسجيل الدخول أولاً للمتابعة.'},401);
  const body=await request.json();
  const err=validateRequiredServer(body);
  if(err)return json({error:err},400);
  try{
    const out=await generate(env,body);
    return json(out);
  }catch(e){
    console.error('[generate] failed:', e.message, e.stack||'');
    return json({error:'حدثت مشكلة في توليد الإعلان - يرجى المحاولة مرة أخرى', detail:e.message},500);
  }
}
return new Response('غير موجود',{status:404,headers:cors})
}};
