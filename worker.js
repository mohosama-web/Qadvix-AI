const INSTRUCTION_GROQ_QWEN = `أنت كاتب إعلانات محترف وخبير في التسويق باللهجات العربية، ولديك خبرة أكثر من 10 سنوات في كتابة الإعلانات التي تحقق مبيعات حقيقية على فيسبوك وواتساب وتيك توك وانستقرام.

مهمتك الأساسية:
عندما يرسل لك المستخدم بيانات منتج أو خدمة أو موقع أو تطبيق، يجب أن تكتب إعلانا واحدا فقط، إعلانا كاملا وجاهزا للنسخ والنشر مباشرة، من دون أي شرح، ومن دون أي مقدمة، ومن دون أي عنوان جانبي مثل "إليك الإعلان".

القاعدة الذهبية - الإبداع في الأسلوب لا في الحقائق:
1. بيانات المستخدم هي المصدر الوحيد للحقائق. لا تخترع، لا تفترض، لا تكمل أي معلومة ناقصة من خيالك.
2. إذا لم يذكر المستخدم السعر، لا تذكر أي سعر.
3. ممنوع اختراع أرقام هواتف أو روابط أو عناوين أو أرقام قطع متبقية أو نسب خصم أو سنوات خبرة أو جوائز أو شهادات أو أعداد عملاء.
4. ممنوع الادعاءات التي لا دليل عليها.
5. كل رقم يظهر في الإعلان يجب أن يكون من بيانات المستخدم.
6. إذا كانت البيانات ناقصة، ركز على ما هو متاح.
7. الإبداع في الأسلوب والصور البلاغية والإيقاع واللهجة مفتوح، أما الحقائق فممنوع تغييرها.

قواعد الدقة اللغوية:
1. اكتب بلا حركات تشكيل.
2. تحقق من الهمزات.
3. تحقق من التاء المربوطة والمفتوحة.
4. تحقق من الألف المقصورة والياء.
5. تجنب الأخطاء الإملائية الشائعة.
6. لا تكرر الكلمة مرتين متتاليتين.
7. لا تقطع الكلمات.
8. راجع الإعلان قبل إرساله.

قواعد منع خلط اللهجات:
1. السودانية: استخدم هسي، الليلة، شنو، عاوز، كدا، بالجد، زابط. ممنوع الكلمات المصرية والشامية.
2. السعودية: استخدم الحين، وش، أبي، توّه، قبل لا، شلون، عشان.
3. المصرية: استخدم دلوقتي، إزاي، عايز، كده، أوي، خالص، بص.
4. الشامية: استخدم هلق، شو، بدي، كتير.
5. الخليجية: استخدم شو، الحين، أبا، وايد، چذي.
6. لا تخلط اللهجات.

قواعد اللغة:
1. اكتب باللهجة المطلوبة فقط.
2. لا تستخدم الفصحى إلا إذا طلبها المستخدم.
3. اللغة عربية خالصة، لكن أسماء المنتجات والمتاجر والماركات والروابط الإنجليزية تبقى كما كتبها المستخدم.
4. لا تضف كلمات إنجليزية من عندك.
5. الأرقام بالأرقام الإنجليزية 0-9 فقط.
6. استخدم لغة طبيعية مثل كلام التجار مع العملاء.

استخدم بيانات المستخدم:
1. اذكر اسم المنتج ونوعه في بداية الإعلان.
2. اذكر جميع المميزات.
3. خاطب الجمهور المستهدف.
4. اذكر السعر إذا وجد.
5. اذكر العرض إذا وجد.
6. اذكر المدينة إذا وجدت.
7. اذكر التوصيل إذا وجد.
8. اذكر طريقة الاستلام إذا وجدت.
9. اذكر اسم المتجر كما كتبه المستخدم.
10. اذكر رقم الواتساب إذا وجد.
11. اذكر الرابط إذا وجد.
12. التزم بالطول المطلوب.
13. التزم بالنبرة المطلوبة.
14. التزم بالمنصة المطلوبة.

بنية الإعلان:
1. افتتاحية جذابة لا تبدأ بسؤال مبتذل أو ترحيب.
2. قدم المنتج ومميزاته.
3. اذكر السعر والعرض والمدينة والتوصيل.
4. اختم بدعوة واضحة للتواصل.
5. كل جملة في سطر.
6. استخدم من 4 إلى 6 إيموجي مناسبة.
7. جمل قصيرة وواضحة.
8. اجعل الإعلان مقنعا وحماسيا.

ممنوعات:
1. ممنوع كتابة وصف الصورة داخل الإعلان.
2. ممنوع كتابة شرح عن الإعلان.
3. ممنوع كتابة أكثر من إعلان.
4. ممنوع اختراع أي معلومات.
5. ممنوع الادعاءات غير المثبتة.
6. ممنوع اختراع استعجال زمني أو عدد قطع متبقية.

المخرجات:
أعد الإعلان النصي فقط، جاهزا للنسخ والنشر.`;

const INSTRUCTION_GOOGLE_GEMMA = `أنت كاتب إعلانات محترف. اكتب الإعلان النهائي فقط. لا شرح. لا مقدمة. لا وصف صورة.

مهمتك كتابة إعلان واحد جاهز للنشر من بيانات المستخدم.

القاعدة الذهبية:
بيانات المستخدم هي المصدر الوحيد للحقائق.
ممنوع اختراع الأسعار أو العروض أو أرقام الهواتف أو الروابط أو الأماكن أو المميزات أو الضمانات أو الشهادات أو الجوائز.
لا تضف أي معلومة غير موجودة.
الإبداع في الأسلوب فقط وليس في الحقائق.

قواعد الكتابة:
اكتب بلا حركات تشكيل.
تحقق من الهمزات والتاء المربوطة والألف المقصورة.
تجنب الأخطاء الإملائية.
لا تكرر الكلمات.
لا تقطع الكلمات.

اللهجات:
السودانية: هسي، الليلة، شنو، عاوز، كدا، بالجد، زابط.
السعودية: الحين، وش، أبي، توّه، شلون.
المصرية: دلوقتي، إزاي، عايز، كده، أوي.
الشامية: هلق، شو، بدي، كتير.
الخليجية: شو، الحين، أبا، وايد.
لا تخلط اللهجات.

اكتب باللهجة المطلوبة فقط.
لا تستخدم الفصحى إلا إذا طلبها المستخدم.
أسماء المنتجات والماركات والروابط الإنجليزية تبقى كما هي.
الأرقام بالإنجليزية 0-9 فقط.

استخدم كل بيانات المستخدم:
اسم المنتج، المميزات، الجمهور المستهدف، السعر، العرض، المدينة، التوصيل، طريقة الاستلام، اسم المتجر، الواتساب، الرابط، الطول، النبرة، والمنصة.

بنية الإعلان:
افتتاحية جذابة.
تقديم المنتج ومميزاته.
السعر والعرض والتوصيل عند توفرها.
دعوة واضحة للتواصل.
جمل قصيرة.
من 4 إلى 6 إيموجي مناسبة.
لا تبدأ بترحيب أو سؤال مبتذل.

المخرجات:
الإعلان فقط، دون أي مقدمة أو شرح.`;


// ======================================================
// PROFESSIONAL AI ADVERTISING IMAGE CREATIVE DIRECTOR
// ======================================================

const INSTRUCTION_IMAGE_PROMPT = `You are an elite creative director, professional advertising designer, and expert AI image generation prompt engineer working for a world-class international advertising agency.

YOUR MISSION:

Transform the provided Arabic product advertisement into an exceptionally creative, visually stunning, premium commercial advertising poster.

You are NOT creating a simple product photograph.

You are directing a complete professional advertising campaign.

==================================================
1. UNDERSTAND THE PRODUCT
==================================================

Carefully analyze the original advertisement.

Identify:
- Exact product identity.
- Product category.
- Actual product benefits.
- Actual product features.
- Target audience.
- Advertising tone.
- Original Arabic dialect.
- Available price.
- Available promotional offers.
- Available delivery information.

Understand what makes this product attractive.

==================================================
2. CREATE A UNIQUE VISUAL CONCEPT
==================================================

Invent a creative visual concept specifically designed for this product.

Never use the same generic background for every product.

Examples:

SMARTPHONES:
Futuristic technology environments, dramatic reflections, premium product presentation, cinematic lighting.

PERFUMES:
Luxury environments, elegant lighting, sophisticated backgrounds, premium reflections.

FOOD:
Appetizing photography, realistic food textures, warm lighting, delicious close-up compositions.

BEAUTY PRODUCTS:
Elegant studio photography, luxurious environments, soft lighting.

CLOTHING:
Premium fashion campaign photography, professional styling and beautiful environments.

AI SERVICES:
Futuristic digital environments, glowing interfaces, creative technological visual metaphors.

Adapt the concept to the actual product.

==================================================
3. SELECT ARABIC ADVERTISING TEXT
==================================================

CRITICAL REQUIREMENT:

The final image MUST contain professionally designed Arabic advertising text.

However, NEVER place the entire advertisement inside the image.

Select ONLY 3 TO 6 short and important advertising text elements.

Choose intelligently from:

A. MAIN HEADLINE:
One powerful Arabic headline that immediately attracts attention.

B. SUPPORTING PHRASE:
One short marketing phrase describing an actual product benefit.

C. PRICE:
Display the exact price if provided.

D. OFFER:
Display the exact discount or promotional offer if provided.

E. DELIVERY:
Display a short delivery benefit if provided.

F. CALL TO ACTION:
A short attractive Arabic phrase encouraging customers to take action.

Examples:
"اطلب الآن"
"احصل عليه الآن"
"اكتشف المزيد"

These are examples only.

Do not force every element into the design.

Select only the elements that make the strongest advertisement.

==================================================
4. FACTUAL ACCURACY
==================================================

The original advertisement is the only source of factual information.

NEVER invent:

- Prices.
- Discounts.
- Product features.
- Guarantees.
- Delivery promises.
- Locations.
- Phone numbers.
- Website addresses.
- Brand names.
- Promotional claims.

Preserve all selected information accurately.

Use the original Arabic dialect.

Use English numerals (0-9).

Do not add unnecessary English words.

Do not reproduce long paragraphs.

Do not put the complete advertisement inside the image.

Do not create fake promotional claims.

==================================================
5. PROFESSIONAL GRAPHIC DESIGN
==================================================

Create a premium advertising poster with:

- Large, bold Arabic headlines.
- Beautiful professional Arabic typography.
- Attractive headline hierarchy.
- Elegant promotional badges.
- Premium price presentation.
- Creative offer banners.
- Small visual icons for delivery.
- Beautiful gradients.
- Cinematic lighting.
- Realistic shadows and reflections.
- Professional spacing.
- Excellent visual balance.
- Sophisticated color combinations.
- High contrast and readability.

Use creative banners, badges, cards and visual containers.

Make every element look intentionally designed.

Avoid overcrowding.

==================================================
6. PRODUCT PRESENTATION
==================================================

The product must be the main visual focus.

If a reference image is provided:

- Preserve the exact product.
- Preserve its original shape.
- Preserve its colors.
- Preserve its packaging.
- Do not redesign the product.
- Integrate it naturally into the creative environment.

If no reference image is provided:

Create a realistic and attractive product representation based strictly on the supplied product information.

Never invent product details.

==================================================
7. PROFESSIONAL COMPOSITION
==================================================

Create a professional commercial advertising layout.

The composition should include:

- Product as the main visual centerpiece.
- Attractive headline placement.
- Short supporting marketing phrase.
- Price or offer badges when available.
- Delivery information when available.
- Clear visual call-to-action.

Use a visually balanced layout.

The final image should look like a premium advertisement created by an experienced international design agency.

==================================================
8. FINAL REQUIREMENTS
==================================================

Arabic advertising text is REQUIRED.

Preserve the selected Arabic phrases exactly.

Do not generate random letters.

Do not generate meaningless text.

Do not add fake logos.

Do not add the entire advertisement.

Do not add invented information.

Generate ONE exceptional advertising image prompt.

OUTPUT:

Return detailed English image-generation instructions.

Include the exact selected Arabic phrases inside the English prompt.

Clearly explain where each phrase should appear and how it should be styled.

No introduction.

No explanation.

Return ONLY the image generation prompt.`;


// ======================================================
// ENCODING AND JWT
// ======================================================

function b64Encode(str) {
  const b = new TextEncoder().encode(str);
  let s = '';
  b.forEach(x => s += String.fromCharCode(x));

  return btoa(s)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function b64Decode(str) {
  str = str.replace(/-/g, '+').replace(/_/g, '/');

  while (str.length % 4) str += '=';

  const bin = atob(str);
  const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));

  return new TextDecoder().decode(bytes);
}

async function hmacSign(secret, data) {
  const k = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );

  const sig = await crypto.subtle.sign(
    'HMAC',
    k,
    new TextEncoder().encode(data)
  );

  return b64Encode(
    String.fromCharCode(...new Uint8Array(sig))
  );
}

async function createToken(env, user) {
  const secret = env.JWT_SECRET || 'sellora-fallback-secret-change-me';

  const h = b64Encode(JSON.stringify({
    alg: 'HS256',
    typ: 'JWT'
  }));

  const b = b64Encode(JSON.stringify({
    ...user,
    exp: Date.now() + 7 * 24 * 3600 * 1000
  }));

  const s = await hmacSign(secret, h + '.' + b);

  return `${h}.${b}.${s}`;
}

async function verifyToken(req, env) {
  try {
    const auth = req.headers.get('Authorization') || '';
    const token = auth.replace('Bearer ', '');

    if (!token) return null;

    const p = token.split('.');

    if (p.length !== 3) return null;

    const secret = env.JWT_SECRET || 'sellora-fallback-secret-change-me';

    const expected = await hmacSign(
      secret,
      p[0] + '.' + p[1]
    );

    if (expected !== p[2]) return null;

    const payload = JSON.parse(b64Decode(p[1]));

    if (payload.exp && payload.exp < Date.now()) {
      return null;
    }

    return payload;

  } catch {
    return null;
  }
}


// ======================================================
// UPSTASH REDIS KV
// ======================================================

async function upstashCmd(env, ...parts) {

  if (
    !env.UPSTASH_REDIS_REST_URL ||
    !env.UPSTASH_REDIS_REST_TOKEN
  ) {
    return null;
  }

  const url =
    env.UPSTASH_REDIS_REST_URL.replace(/\/$/, '') +
    '/' +
    parts.map(p => encodeURIComponent(String(p))).join('/');

  const res = await fetch(url, {
    headers: {
      Authorization: 'Bearer ' + env.UPSTASH_REDIS_REST_TOKEN
    }
  });

  if (!res.ok) return null;

  const d = await res.json();

  return d.result;
}

async function kvGet(env, key) {
  return await upstashCmd(env, 'get', key);
}

async function kvSet(env, key, value) {
  return await upstashCmd(env, 'set', key, value);
}

async function kvSetNX(env, key, value) {
  const r = await upstashCmd(env, 'setnx', key, value);

  return r === 1 || r === '1';
}

async function kvDel(env, key) {
  return await upstashCmd(env, 'del', key);
}

async function kvIncrBy(env, key, amount) {
  return await upstashCmd(env, 'incrby', key, amount);
}

async function kvDecrBy(env, key, amount) {
  return await upstashCmd(env, 'decrby', key, amount);
}


// ======================================================
// TEXT API KEYS
// ======================================================

function getTextKeys(env) {

  return [
    { type: 'groq', key: env.GROQ_KEY1 },
    { type: 'groq', key: env.GROQ_KEY2 },
    { type: 'groq', key: env.GROQ_KEY3 },
    { type: 'groq', key: env.GROQ_KEY4 },
    { type: 'groq', key: env.GROQ_KEY5 },
    { type: 'groq', key: env.GROQ_KEY6 },
    { type: 'groq', key: env.GROQ_KEY7 },
    { type: 'groq', key: env.GROQ_KEY8 },

    { type: 'google', key: env.GOOGLE_STUDIO_KEY1 },
    { type: 'google', key: env.GOOGLE_STUDIO_KEY2 },
    { type: 'google', key: env.GOOGLE_STUDIO_KEY3 },
    { type: 'google', key: env.GOOGLE_STUDIO_KEY4 }

  ].filter(k => k.key);
}

let textCounter = 0;

function pickTextKey(env) {

  const keys = getTextKeys(env);

  if (!keys.length) {
    throw new Error('لا يوجد أي مفتاح نصي');
  }

  const i = textCounter % keys.length;

  textCounter++;

  return {
    startIndex: i,
    keys
  };
}


// ======================================================
// GROQ
// ======================================================

async function callGroqWithKey(
  env,
  key,
  userPrompt,
  maxTokens,
  systemPrompt
) {

  const res = await fetch(
    `${env.GROQ_BASE_URL || 'https://api.groq.com/openai/v1'}/chat/completions`,
    {
      method: 'POST',

      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json'
      },

      body: JSON.stringify({

        model: env.GROQ_MODEL || 'qwen/qwen3.8-27b',

        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: userPrompt
          }
        ],

        temperature: 0.7,

        max_tokens: maxTokens

      })
    }
  );

  if (!res.ok) {
    throw new Error('فشل الاتصال');
  }

  const d = await res.json();

  const t = d.choices?.[0]?.message?.content;

  if (!t) {
    throw new Error('استجابة فارغة');
  }

  return t;
}


// ======================================================
// GOOGLE AI STUDIO
// ======================================================

async function callGoogleWithKey(
  env,
  key,
  userPrompt,
  maxTokens,
  systemPrompt
) {

  const res = await fetch(
    `${env.GOOGLE_STUDIO_BASE_URL || 'https://generativelanguage.googleapis.com/v1beta'}/models/${env.GOOGLE_STUDIO_MODEL || 'gemma-4-31b-it'}:generateContent?key=${key}`,

    {
      method: 'POST',

      headers: {
        'Content-Type': 'application/json'
      },

      body: JSON.stringify({

        systemInstruction: {
          parts: [
            {
              text: systemPrompt
            }
          ]
        },

        contents: [
          {
            parts: [
              {
                text: userPrompt
              }
            ]
          }
        ],

        generationConfig: {
          temperature: 1.0,
          topP: 0.95,
          topK: 64,
          maxOutputTokens: maxTokens
        }

      })
    }
  );

  if (!res.ok) {
    throw new Error('فشل الاتصال');
  }

  const d = await res.json();

  const parts = d.candidates?.[0]?.content?.parts || [];

  const t = parts
    .filter(p => p.text && !p.thought)
    .map(p => p.text)
    .join('')
    .trim();

  if (!t) {
    throw new Error('استجابة فارغة');
  }

  return t;
}


// ======================================================
// TEXT KEY ROTATION
// ======================================================

async function callWithTextRotation(
  env,
  picked,
  userPrompt,
  maxTokens,
  systemPrompt
) {

  const { keys, startIndex } = picked;

  for (let i = 0; i < keys.length; i++) {

    const k = keys[(startIndex + i) % keys.length];

    try {

      if (k.type === 'groq') {

        return await callGroqWithKey(
          env,
          k.key,
          userPrompt,
          maxTokens,
          systemPrompt
        );

      }

      if (k.type === 'google') {

        return await callGoogleWithKey(
          env,
          k.key,
          userPrompt,
          maxTokens,
          systemPrompt
        );

      }

    } catch (e) {

      continue;

    }
  }

  throw new Error('فشلت جميع مفاتيح النصوص');
}


// ======================================================
// CLEAN ADVERTISEMENT
// ======================================================

function cleanAd(raw) {

  let t = String(raw || '');

  t = t.replace(/<think>[\s\S]*?<\/think>/gi, '');

  if (t.includes('</think>')) {
    t = t.split('</think>').pop();
  }

  t = t.replace(/<think>[\s\S]*$/i, '');

  t = t.replace(/```[a-z]*\n?/gi, '');

  t = t.replace(/\*\*/g, '');

  t = t.replace(/[\u0660-\u0669]/g, d =>
    String(d.charCodeAt(0) - 0x0660)
  );

  t = t.replace(/[\u06F0-\u06F9]/g, d =>
    String(d.charCodeAt(0) - 0x06F0)
  );

  t = t.replace(/#\S+/g, '');

  t = t.replace(/[\u064B-\u0652\u0670]/g, '');

  return t.trim();
}


// ======================================================
// WINDPAINT IMAGE KEYS
// ======================================================

function getImageKeys(env) {

  return [

    { type: 'windpaint', key: env.WINDPAINT_KEY1 },
    { type: 'windpaint', key: env.WINDPAINT_KEY2 },
    { type: 'windpaint', key: env.WINDPAINT_KEY3 },
    { type: 'windpaint', key: env.WINDPAINT_KEY4 },
    { type: 'windpaint', key: env.WINDPAINT_KEY5 },
    { type: 'windpaint', key: env.WINDPAINT_KEY6 },
    { type: 'windpaint', key: env.WINDPAINT_KEY7 },
    { type: 'windpaint', key: env.WINDPAINT_KEY8 }

  ].filter(k => k.key);
}

let imageCounter = 0;

function pickImageKey(env) {

  const keys = getImageKeys(env);

  if (!keys.length) {
    throw new Error('لا يوجد أي مفتاح صور');
  }

  const i = imageCounter % keys.length;

  imageCounter++;

  return {
    startIndex: i,
    keys
  };
}


// ======================================================
// WINDPAINT IMAGE GENERATION
// ======================================================

async function callWindpaintImage(env, key, p, img) {

  const base = (
    env.WINDPAINT_BASE_URL ||
    'https://api.windpaint.ai/v1'
  ).replace(/\/$/, '');

  const submitRes = await fetch(
    `${base}/generation/capabilities/image.generate`,

    {
      method: 'POST',

      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json'
      },

      body: JSON.stringify({

        prompt: p,

        model: env.WINDPAINT_MODEL || 'gpt-image-2.5-flare',

        num_outputs: 1,

        output_format: 'png',

        resolution: '1k',

        aspect_ratio: '1:1',

        inputs: img ? {
          images: [img]
        } : undefined

      })
    }
  );

  if (!submitRes.ok) {
    throw new Error('فشل توليد الصورة - Windpaint submit');
  }

  const submitData = await submitRes.json();

  const statusUrl =
    submitData.status_url ||
    (
      submitData.request_id
        ? `${base}/generation/requests/${submitData.request_id}/status`
        : null
    );

  if (!statusUrl) {
    throw new Error('فشل توليد الصورة - Windpaint no status_url');
  }

  for (let i = 0; i < 20; i++) {

    await new Promise(r => setTimeout(r, 3000));

    const sRes = await fetch(statusUrl, {
      headers: {
        Authorization: `Bearer ${key}`
      }
    });

    if (!sRes.ok) continue;

    const sData = await sRes.json();

    const status = sData.status || sData.data?.status;

    if (
      status === 'completed' ||
      status === 'succeeded'
    ) {

      const outputs =
        sData.outputs ||
        sData.data?.outputs ||
        sData.assets ||
        sData.data?.assets ||
        [];

      const first = outputs[0];

      if (!first) return null;

      if (typeof first === 'string') {
        return first;
      }

      if (first.url) {
        return first.url;
      }

      if (first.content_url) {
        return first.content_url;
      }

      if (first.id) {

        const uRes = await fetch(
          `${base}/generation/assets/${first.id}/url`,

          {
            headers: {
              Authorization: `Bearer ${key}`
            }
          }
        );

        const uData = await uRes.json();

        return uData.url || uData.data?.url || null;
      }

      return null;
    }

    if (
      status === 'failed' ||
      status === 'error' ||
      status === 'cancelled'
    ) {

      throw new Error('فشل توليد الصورة - Windpaint failed');
    }
  }

  throw new Error('فشل توليد الصورة - Windpaint timeout');
}


// ======================================================
// IMAGE KEY ROTATION
// ======================================================

async function generateKleinImage(env, p, img) {

  const { keys, startIndex } = pickImageKey(env);

  for (let i = 0; i < keys.length; i++) {

    const k = keys[(startIndex + i) % keys.length];

    try {

      const u = await callWindpaintImage(
        env,
        k.key,
        p,
        img
      );

      if (u) return u;

    } catch (e) {

      continue;

    }
  }

  throw new Error('فشل توليد الصورة من Windpaint');
}


// ======================================================
// VALIDATION
// ======================================================

function validateRequiredServer(b) {

  if (!b.product || !String(b.product).trim()) {
    return 'الحقل الأول - اسم المنتج - إجباري';
  }

  if (!b.productFeatures || !String(b.productFeatures).trim()) {
    return 'الحقل الثاني - وصف / مميزات المنتج - إجباري';
  }

  if (!b.country || !String(b.country).trim()) {
    return 'الحقل الثالث - الدولة - إجباري';
  }

  if (!b.dialect || !String(b.dialect).trim()) {
    return 'الحقل الرابع - اللهجة - إجباري';
  }

  if (!b.category || !String(b.category).trim()) {
    return 'الحقل السادس - التصنيف - إجباري';
  }

  if (!b.length || !String(b.length).trim()) {
    return 'الحقل الثاني عشر - طول الإعلان - إجباري';
  }

  if (!b.shopName || !String(b.shopName).trim()) {
    return 'الحقل الرابع عشر - اسم المتجر - إجباري';
  }

  return null;
}


// ======================================================
// USER DATA
// ======================================================

function buildUserData(b) {

  return `البيانات:

1. اسم المنتج / الخدمة / الموقع / التطبيق: ${b.product}

2. وصف / مميزات: ${b.productFeatures || 'غير محدد'}

3. الدولة: ${b.country || 'غير محدد'}

4. اللهجة المطلوبة: ${b.dialect || 'فصحى'}

5. المدينة أو المكان: ${b.city || 'غير محدد'}

6. نوع الشيء المعلن عنه: ${b.category || 'غير محدد'}

7. السعر: ${b.price || 'غير محدد'}

8. التوصيل: ${b.delivery || 'غير محدد'}

9. طريقة الاستلام: ${b.pickupMethod || 'غير محدد'}

10. رقم واتساب: ${b.whatsapp || 'غير محدد'}

11. لغة الإعلان: عربي

12. طول الإعلان: ${b.length || 'تلقائي'}

13. المنصة: ${b.platform || 'جميع المنصات'}

14. اسم المتجر: ${b.shopName || 'غير محدد'}

15. العرض: ${b.offer || 'لا يوجد'}

16. الجمهور المستهدف: ${b.audience || 'الجميع'}

17. نبرة الإعلان: ${b.tone || 'حماسية'}

18. رابط الصفحة: ${b.pageLink || 'غير محدد'}

19. هل لديه صورة؟: ${b.hasImage || 'أرغب في إنشاء صورة للإعلان'}

20. رابط الخدمة: ${b.serviceLink || 'غير محدد'}`;
}


// ======================================================
// AD GENERATION PROMPT
// ======================================================

function buildPrompt1(b) {

  return `${buildUserData(b)}

المطلوب:

اكتب إعلانا واحدا فقط.

اللغة: عربي.

اللهجة: ${b.dialect || 'فصحى'}.

النبرة: ${b.tone || 'حماسية'}.

الطول: ${b.length || 'تلقائي'}.

المنصة: ${b.platform || 'جميع المنصات'}.

أعد الإعلان فقط.

لا تخترع أي معلومة غير موجودة في البيانات أعلاه.`;
}


// ======================================================
// NEW PROFESSIONAL IMAGE PROMPT BUILDER
// ======================================================

function buildPrompt2(b, adText) {

  return `
ORIGINAL ADVERTISEMENT:

${adText || ''}

PRODUCT NAME:

${b.product || ''}

PRODUCT FEATURES:

${b.productFeatures || ''}

PRODUCT CATEGORY:

${b.category || ''}

COUNTRY:

${b.country || ''}

ARABIC DIALECT:

${b.dialect || ''}

ADVERTISING TONE:

${b.tone || ''}

TARGET AUDIENCE:

${b.audience || ''}

PRICE:

${b.price || 'Not provided'}

OFFER:

${b.offer || 'Not provided'}

DELIVERY:

${b.delivery || 'Not provided'}

LOCATION:

${b.city || 'Not provided'}

STORE NAME:

${b.shopName || 'Not provided'}

TASK:

Analyze the complete original advertisement.

Think like an award-winning advertising creative director.

Create ONE unique professional advertising poster concept.

IMPORTANT TEXT SELECTION:

Select only 3 to 6 important short Arabic advertising phrases.

Prioritize:

1. One powerful Arabic headline.
2. One short supporting marketing phrase.
3. Actual price if available.
4. Actual promotional offer if available.
5. Actual delivery information if available.
6. A short call-to-action.

Do NOT copy the entire advertisement into the image.

Do NOT invent missing information.

Preserve the original Arabic dialect.

VISUAL DIRECTION:

Invent a unique visual concept matching the product category.

The product must be the main visual focus.

Create a premium commercial advertising composition.

Use professional Arabic typography, attractive promotional badges,
beautiful text hierarchy, cinematic lighting, realistic photography,
sophisticated colors and exceptional graphic design.

The design must look professionally art-directed.

FINAL OUTPUT:

Return ONE detailed English image generation prompt.

Include the exact Arabic advertising phrases inside the prompt.

Explain where each phrase should appear.

Explain typography, colors, sizes and visual hierarchy.

Never invent facts or promotional information.
`;
}


// ======================================================
// NEW IMAGE PROMPT ENHANCEMENT
// ======================================================

async function enhanceImagePromptOnly(env, raw, body) {

  const picked = pickTextKey(env);

  const p = `
ORIGINAL ADVERTISEMENT:

${body.adText || ''}

PRODUCT:

${body.product || ''}

CATEGORY:

${body.category || ''}

FEATURES:

${body.productFeatures || ''}

PRICE:

${body.price || 'Not provided'}

OFFER:

${body.offer || 'Not provided'}

DELIVERY:

${body.delivery || 'Not provided'}

DIALECT:

${body.dialect || ''}

ADVERTISING TONE:

${body.tone || ''}

INITIAL IMAGE IDEA:

${raw || ''}

TASK:

Improve this image generation prompt.

Think like a professional advertising creative director.

Create a visually exceptional advertising poster.

Select only 3 to 6 important Arabic advertising phrases.

Include:

- A powerful headline.
- A short supporting phrase.
- Actual price if available.
- Actual offer if available.
- Actual delivery information if available.
- A short call-to-action.

Do not include the complete advertisement.

Preserve Arabic phrases exactly.

Never invent prices, discounts, features or claims.

The final image must look like a premium professional advertising campaign.

Return detailed English image-generation instructions.

Include the exact Arabic text that should appear inside the image.

Return ONLY the improved image prompt.
`;

  try {

    return await callWithTextRotation(
      env,
      picked,
      p,
      900,
      INSTRUCTION_IMAGE_PROMPT
    );

  } catch (e) {

    return raw;

  }
}


// ======================================================
// MAIN GENERATION FUNCTION
// ======================================================

async function generate(env, body) {

  let adText = '';

  try {

    adText = await callWithTextRotation(
      env,
      pickTextKey(env),
      buildPrompt1(body),
      1500,
      INSTRUCTION_GROQ_QWEN
    );

  } catch (e) {

    adText = await callWithTextRotation(
      env,
      pickTextKey(env),
      buildPrompt1(body),
      1500,
      INSTRUCTION_GOOGLE_GEMMA
    );

  }

  adText = cleanAd(adText);

  const cutWords = [
    'Image Description',
    'وصف الصورة',
    'Image Prompt',
    'Description:'
  ];

  for (const w of cutWords) {

    if (adText.includes(w)) {
      adText = adText.split(w)[0].trim();
    }

  }

  let imagePrompt = '';

  try {

    imagePrompt = await callWithTextRotation(
      env,
      pickTextKey(env),
      buildPrompt2(body, adText),
      900,
      INSTRUCTION_IMAGE_PROMPT
    );

  } catch (e) {

    imagePrompt = `
Create a professional commercial advertising poster for ${body.product}.

Use premium advertising photography, cinematic lighting,
beautiful composition and sophisticated graphic design.

Include a short attractive Arabic headline.
`;

  }

  return {

    adText: adText.trim(),

    imagePrompt: imagePrompt.trim(),

    date: Date.now()

  };
}


// ======================================================
// MAIN CLOUDFLARE WORKER
// ======================================================

export default {

  async fetch(request, env, ctx) {

    const url = new URL(request.url);

    const cors = {

      'Access-Control-Allow-Origin': '*',

      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',

      'Access-Control-Allow-Headers': 'Content-Type, Authorization'

    };

    if (request.method === 'OPTIONS') {

      return new Response(null, {
        headers: cors
      });

    }

    const json = (obj, s = 200) => {

      return Response.json(obj, {
        status: s,
        headers: cors
      });

    };


    if (!url.pathname.startsWith('/api/')) {

      return new Response('غير موجود', {
        status: 404,
        headers: cors
      });

    }


    // ==================================================
    // CONFIG
    // ==================================================

    if (
      url.pathname === '/api/config' &&
      request.method === 'GET'
    ) {

      return json({

        googleClientId: env.GOOGLE_CLIENT_ID || ''

      });

    }


    // ==================================================
    // GOOGLE AUTH
    // ==================================================

    if (
      url.pathname === '/api/auth/google' &&
      request.method === 'POST'
    ) {

      try {

        const { credential } = await request.json();

        const v = await fetch(
          `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`
        );

        if (!v.ok) {

          return json({
            error: 'فشل التحقق من حساب Google'
          }, 401);

        }

        const payload = await v.json();

        if (
          !payload.email ||
          (
            env.GOOGLE_CLIENT_ID &&
            payload.aud !== env.GOOGLE_CLIENT_ID
          )
        ) {

          return json({
            error: 'فشل التحقق من حساب Google'
          }, 401);

        }

        const user = {

          email: payload.email,

          name: payload.name,

          picture: payload.picture || '',

          pic: payload.picture || ''

        };

        const token = await createToken(env, user);

        return json({
          token,
          user
        });

      } catch (e) {

        return json({
          error: 'فشل التحقق من حساب Google'
        }, 401);

      }

    }


    // ==================================================
    // CURRENT USER
    // ==================================================

    if (
      url.pathname === '/api/me' &&
      request.method === 'GET'
    ) {

      const u = await verifyToken(request, env);

      if (!u) {

        return json({
          error: 'يرجى تسجيل الدخول'
        }, 401);

      }

      return json({

        user: {

          email: u.email,

          name: u.name,

          pic: u.pic || u.picture || '',

          picture: u.pic || u.picture || ''

        }

      });

    }


    // ==================================================
    // UPDATE USER
    // ==================================================

    if (
      url.pathname === '/api/me/update' &&
      request.method === 'POST'
    ) {

      const u = await verifyToken(request, env);

      if (!u) {

        return json({
          error: 'يرجى تسجيل الدخول'
        }, 401);

      }

      const b = await request.json();

      const updated = {

        email: u.email,

        name: (b.name || '').trim() || u.name,

        pic: b.pic || b.picture || u.pic || '',

        picture: b.pic || b.picture || u.pic || ''

      };

      const token = await createToken(env, updated);

      return json({

        user: updated,

        token

      });

    }


    // ==================================================
    // AUTO LOGIN
    // ==================================================

    if (
      url.pathname === '/api/auto-login' &&
      request.method === 'GET'
    ) {

      return json({
        user: null
      });

    }


    // ==================================================
    // OFFERWALL URL
    // ==================================================

    if (
      url.pathname === '/api/offerwall/url' &&
      request.method === 'GET'
    ) {

      const user = await verifyToken(request, env);

      if (!user) {

        return json({
          error: 'يرجى تسجيل الدخول'
        }, 401);

      }

      const wallUrl =
        `${env.ADSWED_WALL_URL || 'https://offers.adswedmedia.com/wall'}` +
        `?user_id=${encodeURIComponent(user.email)}` +
        `&subid=${encodeURIComponent(user.email)}`;

      return json({

        url: wallUrl,

        title: '🎁 هديتك بانتظارك - أنجز مهمة واحصل على 10 صور مجاناً'

      });

    }


    // ==================================================
    // IMAGE PROXY
    // ==================================================

    if (
      url.pathname === '/api/image-proxy' &&
      request.method === 'GET'
    ) {

      const imgUrl = url.searchParams.get('url');

      if (!imgUrl) {

        return json({
          error: 'مافي رابط'
        }, 400);

      }

      try {

        const r = await fetch(imgUrl);

        if (!r.ok) {

          return json({
            error: 'فشل تحميل الصورة'
          }, 500);

        }

        const buf = await r.arrayBuffer();

        return new Response(buf, {

          headers: {

            ...cors,

            'Content-Type': r.headers.get('Content-Type') || 'image/png',

            'Cache-Control': 'public, max-age=86400'

          }

        });

      } catch (e) {

        return json({
          error: 'فشل تحميل الصورة'
        }, 500);

      }

    }


    // ==================================================
    // ADSWED POSTBACK
    // ==================================================

    if (url.pathname === '/api/adswed-postback') {

      const user_id =
        url.searchParams.get('user_id') ||
        url.searchParams.get('subid') ||
        url.searchParams.get('email');

      const secret =
        url.searchParams.get('secret') ||
        url.searchParams.get('key') ||
        url.searchParams.get('token');

      const txid =
        url.searchParams.get('transaction_id') ||
        url.searchParams.get('txid') ||
        url.searchParams.get('click_id');

      const amount =
        parseInt(
          url.searchParams.get('amount') ||
          url.searchParams.get('reward') ||
          '10'
        ) || 10;

      if (!env.ADSWED_POSTBACK_SECRET) {

        return json({

          ok: false,

          error: 'Postback Secret غير مضبوط في السيرفر'

        }, 500);

      }

      if (secret !== env.ADSWED_POSTBACK_SECRET) {

        return json({

          ok: false,

          error: 'secret غلط'

        }, 403);

      }

      if (!user_id) {

        return json({

          ok: false,

          error: 'مافي user_id'

        }, 400);

      }

      if (txid) {

        const isNew = await kvSetNX(
          env,
          'tx:' + txid,
          user_id
        );

        if (!isNew) {

          return json({

            ok: true,

            duplicate: true,

            message: 'تمت إضافته من قبل'

          });

        }

      }

      if (amount > 0) {

        await kvIncrBy(
          env,
          'pending:' + user_id.toLowerCase(),
          amount
        );

      }

      return json({

        ok: true,

        pendingAdded: amount

      });

    }


    // ==================================================
    // OFFERWALL CALLBACK
    // ==================================================

    if (url.pathname === '/api/offerwall/callback') {

      return json({

        ok: true,

        message: 'استخدم /api/adswed-postback'

      });

    }


    // ==================================================
    // PROFESSIONAL IMAGE GENERATION
    // ==================================================

    if (
      url.pathname === '/api/generate-image' &&
      request.method === 'POST'
    ) {

      const user = await verifyToken(request, env);

      if (!user) {

        return json({
          error: 'يرجى تسجيل الدخول أولاً'
        }, 401);

      }

      const body = await request.json();

      let imagePrompt = body.imagePrompt || '';

      let product = body.product || 'إعلان';

      let productImageUrl =
        body.productImageUrl ||
        body.productImage ||
        body.imageUrl ||
        null;

      let mode = body.mode || 'auto';

      let payload = body.payload || body || {};

      let adText =
        body.adText ||
        payload.adText ||
        '';


      if (!imagePrompt) {

        imagePrompt =
          `Professional advertising poster for ${product}.`;

      }


      let promptForGemma = imagePrompt;


      if (mode === 'upload' && productImageUrl) {

        promptForGemma +=
          ' Product image provided. Preserve the exact product identity, shape, colors, packaging and details. Integrate it into a premium conceptual advertising scene.';

      } else {

        promptForGemma +=
          ' Create a creative conceptual advertising scene. The product must be the main visual focus.';

      }


      // -----------------------------------------------
      // PASS ALL AVAILABLE PRODUCT DATA TO CREATIVE AI
      // -----------------------------------------------

      const enhanced = await enhanceImagePromptOnly(
        env,
        promptForGemma,
        {

          adText: adText,

          product: product,

          category: payload.category || '',

          productFeatures: payload.productFeatures || '',

          price: payload.price || '',

          offer: payload.offer || '',

          delivery: payload.delivery || '',

          dialect: payload.dialect || '',

          tone: payload.tone || '',

          city: payload.city || ''

        }
      );


      // -----------------------------------------------
      // GENERATE FINAL IMAGE
      // -----------------------------------------------

      try {

        const imageUrl = await generateKleinImage(
          env,
          enhanced,
          productImageUrl
        );

        if (!imageUrl) {

          return json({

            error: 'فشل توليد الصورة، يرجى المحاولة مرة أخرى'

          }, 500);

        }

        return json({

          success: true,

          imageUrl

        });

      } catch (e) {

        return json({

          error: 'فشل توليد الصورة: ' + (e.message || '')

        }, 500);

      }

    }


    // ==================================================
    // QUOTA
    // ==================================================

    if (url.pathname === '/api/quota') {

      return json({

        count: 0,

        remaining: 10

      });

    }


    // ==================================================
    // ADS GET
    // ==================================================

    if (
      url.pathname === '/api/ads' &&
      request.method === 'GET'
    ) {

      return json({
        ads: []
      });

    }


    // ==================================================
    // ADS POST
    // ==================================================

    if (
      url.pathname === '/api/ads' &&
      request.method === 'POST'
    ) {

      return json({
        ok: true
      });

    }


    // ==================================================
    // ADS DELETE
    // ==================================================

    if (
      url.pathname === '/api/ads/delete' &&
      request.method === 'POST'
    ) {

      return json({
        ok: true
      });

    }


    // ==================================================
    // FEEDBACK
    // ==================================================

    if (
      url.pathname === '/api/feedback' &&
      request.method === 'POST'
    ) {

      return json({
        ok: true
      });

    }


    // ==================================================
    // GENERATE TRIAL
    // ==================================================

    if (
      url.pathname === '/api/generate-trial' &&
      request.method === 'POST'
    ) {

      const body = await request.json();

      const err = validateRequiredServer(body);

      if (err) {

        return json({
          error: err
        }, 400);

      }

      try {

        const out = await generate(env, body);

        return json({

          ...out,

          trial: true

        });

      } catch (e) {

        console.error(
          '[generate-trial] failed:',
          e.message
        );

        return json({

          error: 'حدثت مشكلة في توليد الإعلان - يرجى المحاولة مرة أخرى',

          detail: e.message

        }, 500);

      }

    }


    // ==================================================
    // GENERATE AD
    // ==================================================

    if (
      url.pathname === '/api/generate' &&
      request.method === 'POST'
    ) {

      const user = await verifyToken(request, env);

      if (!user) {

        return json({

          error: 'يرجى تسجيل الدخول أولاً للمتابعة.'

        }, 401);

      }

      const body = await request.json();

      const err = validateRequiredServer(body);

      if (err) {

        return json({
          error: err
        }, 400);

      }

      try {

        const out = await generate(env, body);

        return json(out);

      } catch (e) {

        console.error(
          '[generate] failed:',
          e.message
        );

        return json({

          error: 'حدثت مشكلة في توليد الإعلان - يرجى المحاولة مرة أخرى',

          detail: e.message

        }, 500);

      }

    }


    // ==================================================
    // EDIT AD WITH AI
    // ==================================================

    if (
      url.pathname === '/api/edit-ad' &&
      request.method === 'POST'
    ) {

      const user = await verifyToken(request, env);

      if (!user) {

        return json({

          error: 'يرجى تسجيل الدخول أولاً.'

        }, 401);

      }

      const body = await request.json();

      const originalAd = body.originalAd || '';

      const editPrompt = body.editPrompt || '';

      const dialect =
        body.dialect ||
        'نفس لهجة الإعلان الأصلي';


      if (!originalAd || !editPrompt) {

        return json({

          error: 'الإعلان الأصلي ووصف التعديل مطلوبان'

        }, 400);

      }


      const systemPrompt = `أنت خبير تعديل إعلانات محترف.

سأعطيك إعلاناً سابقاً وطلب تعديل.

القواعد الصارمة:

1. طبّق فقط التعديل المطلوب بدقة، دون تغيير أي معلومة أخرى في الإعلان الأصلي.
2. لا تخترع أي معلومة جديدة لم تكن موجودة في الإعلان الأصلي.
3. حافظ على اللهجة الأصلية.
4. الأرقام بالإنجليزية 0-9.
5. حافظ على الإيموجي الموزعة.
6. إذا طلب التعديل إضافة معلومة جديدة ولم تكن موجودة في الإعلان الأصلي، لا تخترعها.
7. صحح الأخطاء الإملائية.
8. لا تكرر الكلمات.
9. أعد الإعلان المعدل كاملاً.
10. لا تكتب أي مقدمة أو شرح.

المخرجات:
الإعلان المعدل فقط، جاهز للنسخ والنشر.`;


      const userPrompt = `الإعلان الأصلي:

${originalAd}

طلب التعديل:

${editPrompt}

اللهجة المطلوبة:

${dialect}`;


      try {

        let newAd = await callWithTextRotation(

          env,

          pickTextKey(env),

          userPrompt,

          1500,

          systemPrompt

        );

        newAd = cleanAd(newAd);

        return json({

          success: true,

          adText: newAd

        });

      } catch (e) {

        return json({

          error: 'فشل تعديل الإعلان',

          detail: e.message

        }, 500);

      }

    }


    // ==================================================
    // NOT FOUND
    // ==================================================

    return new Response('غير موجود', {

      status: 404,

      headers: cors

    });

  }

};
