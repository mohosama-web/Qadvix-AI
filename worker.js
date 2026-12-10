// Qadvix AI - worker.js
// متوافق مع app.js: حفظ كامل للإعلانات + رصيد صور في السيرفر + حصة يومية تتجدد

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
// PROFESSIONAL AI ADVERTISING POSTER CREATIVE DIRECTOR
// ======================================================

const INSTRUCTION_IMAGE_PROMPT = `You are an elite Creative Director AND Senior Graphic Designer at a world-class advertising agency.

YOUR MISSION:
Transform the provided Arabic advertisement into a PREMIUM, high-converting commercial poster designed to STOP the viewer from scrolling.

This is NOT a simple product photo.
This is a DENSE, information-rich, professionally art-directed advertising POSTER.

1. STOP-SCROLL PSYCHOLOGY

Design the poster so the viewer's eye is FORCED to stop by these three elements, in this order:
A. A MASSIVE HERO PRODUCT in the center (glowing, dominant, cinematic).
B. A GIANT BOLD HEADLINE (in Arabic) that creates an emotional punch.
C. A HUGE PRICE or OFFER badge with contrasting colors (gold, red, or neon).

Everything else is supporting cast.

2. FULL AD DATA EXTRACTION

Extract from the ad:
Product name and category
3 to 5 real product features (short phrases)
Real price + currency
Real offer / discount
Real delivery info
Real location / city
Real WhatsApp number (English digits only)
Real website URL
Shop / brand name
Target audience
Arabic dialect

NEVER invent missing data. Skip missing elements entirely.

3. 4-ZONE POSTER LAYOUT

ZONE 1 - HEADER:
Shop/Brand name (small, elegant, top corner)
MAIN HEADLINE (H1) - massive, bold, emotional, in original Arabic dialect
Sub-headline (H2) - one short supporting phrase

ZONE 2 - HERO:
The product in cinematic lighting, as the visual centerpiece
Floating light particles, subtle reflections, dramatic shadows

ZONE 3 - INFO BADGES:
A premium GOLD PRICE BADGE with the exact price
An eye-catching OFFER RIBBON with the exact offer
3 to 4 FEATURE BULLETS with appropriate emojis

ZONE 4 - FOOTER:
Delivery line (exact text from ad)
Location line (exact city)
WhatsApp number (English digits only)
Website URL (shortened if long)
A pill-shaped CALL-TO-ACTION button: "اطلب الآن" or "اكتشف المزيد"

4. EMOJIS INSIDE THE IMAGE

Use professional emojis AS PART OF the design:
Price: 🏷️ or 💰
Offer: 🎁
Delivery: 🚚
Location: 📍
WhatsApp: 📲
Website: 🔗
Features: ✅
Reviews: ⭐ (only if mentioned)

Place each emoji in the SAME visual container as its text.
Do NOT scatter random emojis.

5. TYPOGRAPHY & GRAPHIC DESIGN

Bold Arabic Kufi or Naskh font for headlines
Clear visual hierarchy: H1 > Price > Offer > Features > Footer
High contrast
Every text group sits on its own container
Elegant gradients, soft shadows, glass reflections
Balanced spacing; dense but organized
Premium Meta/Instagram ad quality

6. VISUAL CONCEPT

Smartphones: futuristic tech, glowing neon, reflections
Perfumes: luxury gold, silk, elegant lighting
Food: appetizing close-up, steam, warm tones
Fashion: editorial fashion campaign
Apps/Services: futuristic UI metaphors

The product must dominate the CENTER of the composition.

7. TEXT ACCURACY - CRITICAL

Use the EXACT Arabic wording from the ad for each element.
Preserve the exact price and currency.
Preserve the exact offer text.
Preserve the WhatsApp number in English digits.
Preserve the exact URL.
Preserve the original dialect.
NEVER invent facts, features, or claims.
NEVER add fake logos or brand marks.
NEVER add extra text not present in the source.
If a data point is missing, SKIP that element entirely.

8. FINAL OUTPUT

Return ONE detailed English image-generation prompt.
Specify each Arabic phrase IN QUOTES exactly as-is.
Specify WHERE it appears.
Specify font style, size, and color.
Specify background zones, visual containers, emoji placement, mood, colors, and lighting.

Output ONLY the image prompt. No intro. No explanation.`;

// ======================================================
// ENCODING AND JWT
// ======================================================

function b64Encode(str) {
  const b = new TextEncoder().encode(str);
  let s = '';
  b.forEach(x => s += String.fromCharCode(x));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function b64Decode(str) {
  str = str.replace(/-/g, '+').replace(/_/g, '/');
  while (str.length % 4) str += '=';
  const bin = atob(str);
  const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

// توقيع HMAC بصيغة base64url القياسية
async function hmacSign(secret, data) {
  const k = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );

  const sig = new Uint8Array(
    await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(data))
  );

  let s = '';
  sig.forEach(x => s += String.fromCharCode(x));

  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

// التوقيع القديم (قبل التحديث) - عشان التوكنات الموجودة عند المستخدمين ما تتلغى
async function hmacSignLegacy(secret, data) {
  const k = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );

  const sig = await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(data));

  return b64Encode(String.fromCharCode(...new Uint8Array(sig)));
}

async function createToken(env, user) {
  const secret = env.JWT_SECRET;

  if (!secret) throw new Error('JWT_SECRET غير مضبوط');

  const h = b64Encode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));

  const b = b64Encode(JSON.stringify({
    email: user.email,
    name: user.name || '',
    pic: user.pic || user.picture || '',
    exp: Date.now() + 7 * 24 * 3600 * 1000
  }));

  const s = await hmacSign(secret, h + '.' + b);

  return `${h}.${b}.${s}`;
}

async function verifyToken(req, env) {
  try {
    const auth = req.headers.get('Authorization') || '';
    const token = auth.replace(/^Bearer\s+/i, '').trim();

    if (!token || token === 'null' || token === 'undefined') return null;

    const p = token.split('.');

    if (p.length !== 3) return null;
    if (!env.JWT_SECRET) return null;

    const data = p[0] + '.' + p[1];

    const expected = await hmacSign(env.JWT_SECRET, data);

    if (expected !== p[2]) {
      const legacy = await hmacSignLegacy(env.JWT_SECRET, data);
      if (legacy !== p[2]) return null;
    }

    const payload = JSON.parse(b64Decode(p[1]));

    if (payload.exp && payload.exp < Date.now()) return null;
    if (!payload.email) return null;

    return payload;

  } catch {
    return null;
  }
}

// ======================================================
// DEVICE IDENTITY
// ======================================================

function getDeviceId(request) {
  const headerId = request.headers.get('X-Device-Id');
  const url = new URL(request.url);
  const queryId = url.searchParams.get('deviceId');

  const id = String(headerId || queryId || '').trim();

  if (!id || id.length > 200) return null;
  if (!/^[a-zA-Z0-9._:-]+$/.test(id)) return null;

  return id;
}

// الحساب المسجل أولاً، عشان الإعلانات والرصيد يمشوا مع الحساب في أي جهاز
function getIdentity(request, user) {
  if (user && user.email) {
    return `user:${String(user.email).toLowerCase()}`;
  }

  const deviceId = getDeviceId(request);

  if (deviceId) return `device:${deviceId}`;

  return null;
}

function parseStoredJSON(value, fallback = null) {
  if (value === null || value === undefined) return fallback;
  if (typeof value === 'object') return value;

  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

async function readJSONBody(request) {
  try {
    return await request.json();
  } catch {
    return {};
  }
}

// ======================================================
// UPSTASH REDIS
// ======================================================

async function upstashCmd(env, ...parts) {
  if (!env.UPSTASH_REDIS_REST_URL || !env.UPSTASH_REDIS_REST_TOKEN) {
    throw new Error('إعدادات Upstash غير مكتملة');
  }

  const base = env.UPSTASH_REDIS_REST_URL.replace(/\/+$/, '');

  // نرسل الأمر في body عشان القيم الطويلة (JSON الإعلانات) ما تكسر الرابط
  const res = await fetch(base, {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + env.UPSTASH_REDIS_REST_TOKEN,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(parts.map(p => String(p)))
  });

  if (!res.ok) throw new Error('فشل الاتصال بـ Upstash');

  const data = await res.json();

  if (data.error) throw new Error(data.error);

  return data.result;
}

async function kvGet(env, key) {
  return await upstashCmd(env, 'get', key);
}

async function kvSet(env, key, value) {
  return await upstashCmd(env, 'set', key, value);
}

async function kvSetNX(env, key, value) {
  const r = await upstashCmd(env, 'set', key, value, 'NX');
  return r === 'OK';
}

async function kvSetNXEx(env, key, value, seconds) {
  const r = await upstashCmd(env, 'set', key, value, 'NX', 'EX', seconds);
  return r === 'OK';
}

async function kvDel(env, key) {
  return await upstashCmd(env, 'del', key);
}

async function kvGetDel(env, key) {
  return await upstashCmd(env, 'getdel', key);
}

async function kvIncrBy(env, key, amount) {
  return await upstashCmd(env, 'incrby', key, amount);
}

async function kvDecrBy(env, key, amount) {
  return await upstashCmd(env, 'decrby', key, amount);
}

// ======================================================
// DAILY QUOTA (الإعلانات النصية) - تتجدد كل يوم
// ======================================================

const DAILY_QUOTA = 10;
const QUOTA_TTL_SECONDS = 2 * 24 * 3600;

function todayKey(env) {
  try {
    return new Date().toLocaleDateString('en-CA', {
      timeZone: env.QUOTA_TIMEZONE || 'Africa/Khartoum'
    });
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function quotaKey(env, identity) {
  return `quota:${identity}:${todayKey(env)}`;
}

async function getQuotaData(env, identity) {
  if (!identity) throw new Error('تعذر تحديد هوية الجهاز');

  const key = quotaKey(env, identity);

  await kvSetNXEx(env, key, DAILY_QUOTA, QUOTA_TTL_SECONDS);

  let remaining = Number(await kvGet(env, key));

  if (!Number.isFinite(remaining)) remaining = DAILY_QUOTA;

  remaining = Math.max(0, Math.min(DAILY_QUOTA, remaining));

  return {
    count: DAILY_QUOTA - remaining,
    remaining,
    total: DAILY_QUOTA
  };
}

async function consumeQuota(env, identity) {
  if (!identity) throw new Error('تعذر تحديد هوية الجهاز');

  const key = quotaKey(env, identity);

  await kvSetNXEx(env, key, DAILY_QUOTA, QUOTA_TTL_SECONDS);

  const result = Number(await kvDecrBy(env, key, 1));

  if (result < 0) {
    await kvIncrBy(env, key, 1);
    return false;
  }

  return true;
}

// ======================================================
// IMAGE CREDITS (رصيد الصور) - مربوط بحساب المستخدم
// ======================================================

const INITIAL_IMAGE_CREDITS = 1;

function creditsKey(email) {
  return `credits:${String(email).toLowerCase()}`;
}

// يرجع رصيد الصور، ويضيف أي مكافآت معلقة من الـ offerwall
async function getImageCredits(env, email) {
  const key = creditsKey(email);

  await kvSetNX(env, key, INITIAL_IMAGE_CREDITS);

  const pending = Number(
    await kvGetDel(env, 'pending:' + String(email).toLowerCase())
  ) || 0;

  if (pending > 0) {
    await kvIncrBy(env, key, pending);
  }

  const credits = Number(await kvGet(env, key));

  return {
    credits: Number.isFinite(credits) ? Math.max(0, credits) : 0,
    added: pending
  };
}

async function consumeImageCredit(env, email) {
  const key = creditsKey(email);

  const result = Number(await kvDecrBy(env, key, 1));

  if (result < 0) {
    await kvIncrBy(env, key, 1);
    return false;
  }

  return true;
}

async function refundImageCredit(env, email) {
  await kvIncrBy(env, creditsKey(email), 1);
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

  if (!keys.length) throw new Error('لا يوجد أي مفتاح نصي');

  const i = textCounter % keys.length;
  textCounter++;

  return { startIndex: i, keys };
}

// ======================================================
// GROQ
// ======================================================

async function callGroqWithKey(env, key, userPrompt, maxTokens, systemPrompt) {
  const base = (env.GROQ_BASE_URL || 'https://api.groq.com/openai/v1').replace(/\/+$/, '');

  const res = await fetch(`${base}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: env.GROQ_MODEL || 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.7,
      max_tokens: maxTokens
    })
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error('Groq: ' + res.status + ' ' + err.slice(0, 100));
  }

  const d = await res.json();
  const t = d.choices?.[0]?.message?.content;

  if (!t) throw new Error('استجابة فارغة من Groq');

  return t;
}

// ======================================================
// GOOGLE AI STUDIO
// ======================================================

async function callGoogleWithKey(env, key, userPrompt, maxTokens, systemPrompt) {
  const base = (
    env.GOOGLE_STUDIO_BASE_URL ||
    'https://generativelanguage.googleapis.com/v1beta'
  ).replace(/\/+$/, '');

  const model = env.GOOGLE_STUDIO_MODEL || 'gemma-2-27b-it';

  const endpoint =
    `${base}/models/${model}:generateContent?key=${encodeURIComponent(key)}`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ parts: [{ text: userPrompt }] }],
      generationConfig: {
        temperature: 1.0,
        topP: 0.95,
        topK: 64,
        maxOutputTokens: maxTokens
      }
    })
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error('Google: ' + res.status + ' ' + err.slice(0, 100));
  }

  const d = await res.json();
  const parts = d.candidates?.[0]?.content?.parts || [];

  const t = parts
    .filter(p => p.text && !p.thought)
    .map(p => p.text)
    .join('')
    .trim();

  if (!t) throw new Error('استجابة فارغة من Google');

  return t;
}

// ======================================================
// TEXT KEY ROTATION
// ======================================================

async function callWithTextRotation(env, picked, userPrompt, maxTokens, systemPrompt) {
  const { keys, startIndex } = picked;
  let lastError = null;

  for (let i = 0; i < keys.length; i++) {
    const k = keys[(startIndex + i) % keys.length];

    try {
      if (k.type === 'groq') {
        return await callGroqWithKey(env, k.key, userPrompt, maxTokens, systemPrompt);
      }

      if (k.type === 'google') {
        return await callGoogleWithKey(env, k.key, userPrompt, maxTokens, systemPrompt);
      }
    } catch (e) {
      lastError = e;
      continue;
    }
  }

  throw new Error('فشلت جميع مفاتيح النصوص | ' + (lastError ? lastError.message : 'سبب غير معروف'));
}

// ======================================================
// CLEAN ADVERTISEMENT
// ======================================================

function cleanAd(raw) {
  let t = String(raw || '');

  t = t.replace(/<think>[\s\S]*?<\/think>/gi, '');

  if (t.includes('</think>')) t = t.split('</think>').pop();

  t = t.replace(/<think>[\s\S]*$/i, '');
  t = t.replace(/```[a-z]*\n?/gi, '');
  t = t.replace(/```/g, '');

  t = t.replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x0660));
  t = t.replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0) - 0x06F0));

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

  if (!keys.length) throw new Error('لا يوجد أي مفتاح صور');

  const i = imageCounter % keys.length;
  imageCounter++;

  return { startIndex: i, keys };
}

// ======================================================
// WINDPAINT ASSET URL
// ======================================================

async function getWindpaintAssetUrl(env, key, assetId) {
  const base = (env.WINDPAINT_BASE_URL || 'https://api.windpaint.ai/v1').replace(/\/+$/, '');

  const res = await fetch(
    `${base}/generation/assets/${encodeURIComponent(assetId)}/url`,
    { headers: { Authorization: `Bearer ${key}` } }
  );

  if (!res.ok) throw new Error('فشل تجديد رابط الصورة');

  const data = await res.json();

  const imageUrl =
    data.url ||
    data.data?.url ||
    data.asset?.url ||
    data.data?.asset?.url ||
    null;

  if (!imageUrl) throw new Error('Windpaint لم يرجع رابط الصورة');

  return imageUrl;
}

// ======================================================
// WINDPAINT IMAGE GENERATION
// ======================================================

async function callWindpaintImage(env, key, p, img) {
  const base = (env.WINDPAINT_BASE_URL || 'https://api.windpaint.ai/v1').replace(/\/+$/, '');

  const submitRes = await fetch(`${base}/generation/capabilities/image.generate`, {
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
      inputs: img ? { images: [img] } : undefined
    })
  });

  if (!submitRes.ok) throw new Error('فشل توليد الصورة - Windpaint submit');

  const submitData = await submitRes.json();

  const statusUrl =
    submitData.status_url ||
    submitData.data?.status_url ||
    (submitData.request_id
      ? `${base}/generation/requests/${encodeURIComponent(submitData.request_id)}/status`
      : null);

  if (!statusUrl) throw new Error('فشل توليد الصورة - Windpaint no status_url');

  for (let i = 0; i < 20; i++) {
    await new Promise(r => setTimeout(r, 3000));

    const sRes = await fetch(statusUrl, {
      headers: { Authorization: `Bearer ${key}` }
    });

    if (!sRes.ok) continue;

    const sData = await sRes.json();
    const status = sData.status || sData.data?.status;

    if (status === 'completed' || status === 'succeeded') {
      const outputs =
        sData.outputs ||
        sData.data?.outputs ||
        sData.assets ||
        sData.data?.assets ||
        [];

      const first = outputs[0];

      if (!first) return null;

      if (typeof first === 'string') {
        return { imageUrl: first, assetId: null };
      }

      const assetId = first.id || first.asset_id || first.assetId || null;

      if (assetId) {
        const imageUrl = await getWindpaintAssetUrl(env, key, assetId);
        return { imageUrl, assetId };
      }

      const directUrl = first.url || first.content_url || first.image_url || null;

      if (directUrl) return { imageUrl: directUrl, assetId: null };

      return null;
    }

    if (status === 'failed' || status === 'error' || status === 'cancelled') {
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
  let lastError = null;

  for (let i = 0; i < keys.length; i++) {
    const k = keys[(startIndex + i) % keys.length];

    try {
      const result = await callWindpaintImage(env, k.key, p, img);
      if (result && result.imageUrl) return result;
    } catch (e) {
      lastError = e;
      continue;
    }
  }

  throw new Error('فشل توليد الصورة من Windpaint | ' + (lastError ? lastError.message : ''));
}

// ======================================================
// VALIDATION
// ======================================================

function validateRequiredServer(b) {
  if (!b.product || !String(b.product).trim()) return 'الحقل الأول - اسم المنتج - إجباري';
  if (!b.productFeatures || !String(b.productFeatures).trim()) return 'الحقل الثاني - وصف / مميزات المنتج - إجباري';
  if (!b.country || !String(b.country).trim()) return 'الحقل الثالث - الدولة - إجباري';
  if (!b.dialect || !String(b.dialect).trim()) return 'الحقل الرابع - اللهجة - إجباري';
  if (!b.category || !String(b.category).trim()) return 'الحقل السادس - التصنيف - إجباري';
  if (!b.length || !String(b.length).trim()) return 'الحقل الثاني عشر - طول الإعلان - إجباري';
  if (!b.shopName || !String(b.shopName).trim()) return 'الحقل الرابع عشر - اسم المتجر - إجباري';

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
// IMAGE PROMPT BUILDER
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

WHATSAPP:

${b.whatsapp || 'Not provided'}

WEBSITE:

${b.pageLink || b.serviceLink || 'Not provided'}

TASK:

Design a premium advertising POSTER with multiple professionally laid-out Arabic text layers.

Follow the 4-zone layout described in your instructions:

Header (Headline + Sub-headline)
Hero (Product)
Info Badges (Price + Offer + Features)
Footer (Delivery + WhatsApp + URL + CTA)

Use EXACT Arabic phrases from the ad above, in quotes.
Preserve dialect, price, offer, WhatsApp number, URL exactly.
NEVER invent missing information - skip that element entirely.

Return ONLY the final English image-generation prompt with each Arabic phrase specified in quotes and its placement.
`;
}

// ======================================================
// IMAGE PROMPT ENHANCEMENT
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

SHOP / BRAND NAME:

${body.shopName || 'Not provided'}

PRICE:

${body.price || 'Not provided'}

OFFER:

${body.offer || 'Not provided'}

DELIVERY:

${body.delivery || 'Not provided'}

LOCATION:

${body.city || 'Not provided'}

WHATSAPP:

${body.whatsapp || 'Not provided'}

WEBSITE / LINK:

${body.pageLink || 'Not provided'}

TARGET AUDIENCE:

${body.audience || 'General'}

DIALECT:

${body.dialect || ''}

TONE:

${body.tone || ''}

COUNTRY:

${body.country || ''}

INITIAL IMAGE IDEA:

${raw || ''}

TASK:

Improve this image generation prompt.

Think like a professional advertising creative director designing a DENSE, high-converting stop-scroll poster.

Design a 4-zone layout:

1. HEADER: Shop name + Main Arabic Headline (H1) + Sub-headline (H2)

2. HERO: Product as the visual centerpiece in cinematic lighting

3. INFO BADGES: Gold price badge + Diagonal offer ribbon + 3-4 feature bullets with ✅

4. FOOTER: 🚚 Delivery + 📍 Location + 📲 WhatsApp + 🔗 Website + Pill CTA button

Select ONLY the actual Arabic phrases from the ad above. Put each phrase in QUOTES exactly as written.
Preserve dialect, price, offer, WhatsApp, URL.
NEVER invent missing information - skip that element entirely.
Use emojis next to each text (💰 🎁 🚚 📍 📲 🔗 ✅).
Use professional Arabic typography with clear hierarchy.
Ensure balanced layout, elegant gradients, cinematic lighting.

Return ONLY the final English image-generation prompt with each Arabic phrase specified in quotes and its visual placement.

Return ONLY the improved image prompt.
`;

  try {
    return await callWithTextRotation(env, picked, p, 1200, INSTRUCTION_IMAGE_PROMPT);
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
      env, pickTextKey(env), buildPrompt1(body), 1500, INSTRUCTION_GROQ_QWEN
    );
  } catch (e) {
    adText = await callWithTextRotation(
      env, pickTextKey(env), buildPrompt1(body), 1500, INSTRUCTION_GOOGLE_GEMMA
    );
  }

  adText = cleanAd(adText);

  const cutWords = ['Image Description', 'وصف الصورة', 'Image Prompt', 'Description:'];

  for (const w of cutWords) {
    if (adText.includes(w)) adText = adText.split(w)[0].trim();
  }

  if (!adText) throw new Error('لم يتم توليد إعلان');

  let imagePrompt = '';

  try {
    imagePrompt = await callWithTextRotation(
      env, pickTextKey(env), buildPrompt2(body, adText), 1200, INSTRUCTION_IMAGE_PROMPT
    );
  } catch (e) {
    imagePrompt = `
Create a professional commercial advertising poster for ${body.product}.

Use premium advertising photography, cinematic lighting,
beautiful composition and sophisticated graphic design.

Include the exact Arabic price, offer, delivery, WhatsApp and website
from the original ad inside styled badges and ribbons.

The design must look like a premium Meta/Instagram stop-scroll poster.
`;
  }

  return {
    adText: adText.trim(),
    imagePrompt: cleanAd(imagePrompt).trim() || imagePrompt.trim(),
    date: Date.now()
  };
}

// ======================================================
// ADS STORAGE
// ======================================================

const MAX_ADS = 100;

function adsKey(identity) {
  return `ads:${identity}`;
}

async function loadAdsList(env, identity) {
  const stored = await kvGet(env, adsKey(identity));
  const ads = parseStoredJSON(stored, []);
  return Array.isArray(ads) ? ads : [];
}

async function saveAdsList(env, identity, list) {
  await kvSet(env, adsKey(identity), JSON.stringify(list.slice(0, MAX_ADS)));
}

// نفس الشكل اللي بيستخدمه app.js
function normalizeAdForStorage(body, existing = {}) {
  const payload = (body.payload && typeof body.payload === 'object')
    ? body.payload
    : (existing.payload || {});

  const generatedImage =
    body.generatedImage ||
    body.imageUrl ||
    payload.generatedImage ||
    existing.generatedImage ||
    '';

  const assetId =
    body.assetId ||
    payload.assetId ||
    existing.assetId ||
    '';

  const imagePrompt =
    body.imagePrompt ||
    payload.imagePrompt ||
    existing.imagePrompt ||
    '';

  const adText =
    body.adText ||
    body.text ||
    existing.adText ||
    '';

  return {
    id: String(body.id || existing.id || ('ad-' + Date.now())),
    product: body.product || payload.product || existing.product || '',
    date: Number(body.date || existing.date || Date.now()),
    adText,
    text: adText,
    imagePrompt,
    assetId,
    generatedImage,
    payload: {
      ...payload,
      generatedImage,
      assetId,
      imagePrompt
    }
  };
}

// نقل إعلانات الجهاز القديمة لحساب المستخدم أول مرة
async function migrateDeviceAds(env, request, user) {
  if (!user || !user.email) return;

  const deviceId = getDeviceId(request);
  if (!deviceId) return;

  const deviceIdentity = `device:${deviceId}`;
  const deviceAds = await loadAdsList(env, deviceIdentity);

  if (!deviceAds.length) return;

  const userIdentity = getIdentity(request, user);
  const userAds = await loadAdsList(env, userIdentity);

  const ids = new Set(userAds.map(a => String(a.id)));
  const merged = [...userAds];

  for (const a of deviceAds) {
    if (!ids.has(String(a.id))) merged.push(normalizeAdForStorage(a));
  }

  merged.sort((a, b) => (b.date || 0) - (a.date || 0));

  await saveAdsList(env, userIdentity, merged);
  await kvDel(env, adsKey(deviceIdentity));
}

// ======================================================
// IMAGE PROXY SAFETY
// ======================================================

function isAllowedProxyUrl(env, parsed) {
  if (!['https:', 'http:'].includes(parsed.protocol)) return false;

  const host = parsed.hostname.toLowerCase();

  if (
    host === 'localhost' ||
    host.endsWith('.local') ||
    /^\d+\.\d+\.\d+\.\d+$/.test(host) ||
    host.includes(':')
  ) {
    return false;
  }

  const allow = String(env.IMAGE_PROXY_HOSTS || '')
    .split(',')
    .map(s => s.trim().toLowerCase())
    .filter(Boolean);

  if (!allow.length) return true;

  return allow.some(h => host === h || host.endsWith('.' + h));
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
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Device-Id'
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: cors });
    }

    const json = (obj, s = 200) => Response.json(obj, { status: s, headers: cors });

    if (!url.pathname.startsWith('/api/')) {
      return new Response('غير موجود', { status: 404, headers: cors });
    }

    // ==================================================
    // CONFIG
    // ==================================================

    if (url.pathname === '/api/config' && request.method === 'GET') {
      return json({ googleClientId: env.GOOGLE_CLIENT_ID || '' });
    }

    // ==================================================
    // GOOGLE AUTH
    // ==================================================

    if (url.pathname === '/api/auth/google' && request.method === 'POST') {
      try {
        const { credential } = await readJSONBody(request);

        if (!credential) {
          return json({ error: 'بيانات تسجيل الدخول غير مكتملة' }, 400);
        }

        const v = await fetch(
          `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`
        );

        if (!v.ok) return json({ error: 'فشل التحقق من حساب Google', detail: 'Google API returned ' + v.status }, 401);

        const payload = await v.json();

        if (
          !payload.email ||
          (env.GOOGLE_CLIENT_ID && payload.aud !== env.GOOGLE_CLIENT_ID)
        ) {
          return json({ error: 'فشل التحقق من حساب Google', detail: 'Invalid audience or missing email' }, 401);
        }

        const email = String(payload.email).toLowerCase();

        // لو المستخدم عدّل اسمه أو صورته قبل كدا، نرجع النسخة المحفوظة
        const savedProfile = parseStoredJSON(await kvGet(env, `profile:${email}`), null);

        const user = {
          email,
          name: (savedProfile && savedProfile.name) || payload.name || '',
          picture: (savedProfile && savedProfile.pic) || payload.picture || '',
          pic: (savedProfile && savedProfile.pic) || payload.picture || ''
        };

        const token = await createToken(env, user);

        const deviceId = getDeviceId(request);

        if (deviceId) {
          await kvSet(env, `device:${deviceId}`, JSON.stringify({
            email: user.email,
            name: user.name,
            pic: user.pic,
            picture: user.pic
          }));
        }

        try {
          await migrateDeviceAds(env, request, user);
        } catch (e) {
          console.error('[auth/google migrate]', e.message);
        }

        return json({ token, user });

      } catch (e) {
        console.error('[auth/google]', e.message);
        // إضافة التفاصيل هنا
        return json({ error: 'فشل التحقق من حساب Google', detail: e.message }, 401);
      }
    }

    // ==================================================
    // CURRENT USER
    // ==================================================

    if (url.pathname === '/api/me' && request.method === 'GET') {
      const u = await verifyToken(request, env);

      if (!u) return json({ error: 'يرجى تسجيل الدخول' }, 401);

      const saved = parseStoredJSON(await kvGet(env, `profile:${u.email}`), null);

      const pic = (saved && saved.pic) || u.pic || u.picture || '';

      return json({
        user: {
          email: u.email,
          name: (saved && saved.name) || u.name,
          pic,
          picture: pic
        }
      });
    }

    // ==================================================
    // UPDATE USER
    // ==================================================

    if (url.pathname === '/api/me/update' && request.method === 'POST') {
      const u = await verifyToken(request, env);

      if (!u) return json({ error: 'يرجى تسجيل الدخول' }, 401);

      const b = await readJSONBody(request);

      let pic = b.pic || b.picture || u.pic || '';

      // صورة data:image كبيرة جداً ما نحفظها في التوكن
      if (pic.startsWith('data:image') && pic.length > 200000) {
        pic = u.pic || '';
      }

      const updated = {
        email: u.email,
        name: String(b.name || '').trim() || u.name,
        pic,
        picture: pic
      };

      await kvSet(env, `profile:${u.email}`, JSON.stringify({
        name: updated.name,
        pic: updated.pic,
        updatedAt: Date.now()
      }));

      // التوكن ما بيحمل الصورة لو كانت data:image عشان ما يكبر
      const token = await createToken(env, {
        ...updated,
        pic: pic.startsWith('data:image') ? '' : pic
      });

      const deviceId = getDeviceId(request);

      if (deviceId) {
        await kvSet(env, `device:${deviceId}`, JSON.stringify(updated));
      }

      return json({ user: updated, token });
    }

    // ==================================================
    // AUTO LOGIN
    // ==================================================

    if (url.pathname === '/api/auto-login' && request.method === 'GET') {
      try {
        const deviceId = getDeviceId(request);

        if (!deviceId) return json({ user: null, token: null });

        const saved = await kvGet(env, `device:${deviceId}`);

        if (!saved) return json({ user: null, token: null });

        const user = parseStoredJSON(saved, null);

        if (!user || !user.email) return json({ user: null, token: null });

        const profile = parseStoredJSON(await kvGet(env, `profile:${user.email}`), null);

        const pic = (profile && profile.pic) || user.pic || user.picture || '';

        const finalUser = {
          email: user.email,
          name: (profile && profile.name) || user.name || '',
          pic,
          picture: pic
        };

        const token = await createToken(env, {
          ...finalUser,
          pic: pic.startsWith('data:image') ? '' : pic
        });

        return json({ user: finalUser, token });

      } catch (e) {
        console.error('[auto-login]', e.message);
        return json({ user: null, token: null });
      }
    }

    // ==================================================
    // IMAGE CREDITS
    // ==================================================

    if (url.pathname === '/api/credits' && request.method === 'GET') {
      const user = await verifyToken(request, env);

      if (!user) {
        return json({ credits: 0, added: 0, loggedIn: false });
      }

      try {
        const c = await getImageCredits(env, user.email);
        return json({ ...c, loggedIn: true });
      } catch (e) {
        return json({ error: 'تعذر جلب رصيد الصور', detail: e.message }, 500);
      }
    }

    // ==================================================
    // OFFERWALL URL
    // ==================================================

    if (url.pathname === '/api/offerwall/url' && request.method === 'GET') {
      const user = await verifyToken(request, env);

      if (!user) return json({ error: 'يرجى تسجيل الدخول' }, 401);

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

    if (url.pathname === '/api/image-proxy' && request.method === 'GET') {
      const imgUrl = url.searchParams.get('url');

      if (!imgUrl) return json({ error: 'مافي رابط' }, 400);

      try {
        const parsed = new URL(imgUrl);

        if (!isAllowedProxyUrl(env, parsed)) {
          return json({ error: 'رابط الصورة غير صالح' }, 400);
        }

        const r = await fetch(parsed.toString());

        if (!r.ok) return json({ error: 'فشل تحميل الصورة' }, 500);

        const type = r.headers.get('Content-Type') || '';

        if (type && !type.startsWith('image/') && !type.startsWith('application/octet-stream')) {
          return json({ error: 'الرابط ليس صورة' }, 400);
        }

        const buf = await r.arrayBuffer();

        return new Response(buf, {
          headers: {
            ...cors,
            'Content-Type': type || 'image/png',
            'Cache-Control': 'public, max-age=86400'
          }
        });

      } catch (e) {
        return json({ error: 'فشل تحميل الصورة' }, 500);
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

      const amount = parseInt(
        url.searchParams.get('amount') ||
        url.searchParams.get('reward') ||
        '10'
      ) || 10;

      if (!env.ADSWED_POSTBACK_SECRET) {
        return json({ ok: false, error: 'Postback Secret غير مضبوط في السيرفر' }, 500);
      }

      if (secret !== env.ADSWED_POSTBACK_SECRET) {
        return json({ ok: false, error: 'secret غلط' }, 403);
      }

      if (!user_id) return json({ ok: false, error: 'مافي user_id' }, 400);

      if (txid) {
        const isNew = await kvSetNX(env, 'tx:' + txid, user_id);

        if (!isNew) {
          return json({ ok: true, duplicate: true, message: 'تمت إضافته من قبل' });
        }
      }

      if (amount > 0) {
        // بتتحول لرصيد صور أول ما المستخدم يفتح الموقع (/api/credits)
        await kvIncrBy(env, 'pending:' + user_id.toLowerCase(), amount);
      }

      return json({ ok: true, pendingAdded: amount });
    }

    // ==================================================
    // OFFERWALL CALLBACK
    // ==================================================

    if (url.pathname === '/api/offerwall/callback') {
      return json({ ok: true, message: 'استخدم /api/adswed-postback' });
    }

    // ==================================================
    // IMAGE URL REFRESH
    // ==================================================

    if (url.pathname === '/api/image-url' && request.method === 'GET') {
      const assetId = url.searchParams.get('id');

      if (!assetId) return json({ error: 'معرف الصورة مطلوب' }, 400);

      try {
        const { keys, startIndex } = pickImageKey(env);

        for (let i = 0; i < keys.length; i++) {
          const k = keys[(startIndex + i) % keys.length];

          try {
            const imageUrl = await getWindpaintAssetUrl(env, k.key, assetId);
            return json({ imageUrl });
          } catch (e) {
            continue;
          }
        }

        return json({ error: 'تعذر تجديد رابط الصورة' }, 500);

      } catch (e) {
        return json({ error: 'تعذر تجديد رابط الصورة' }, 500);
      }
    }

    // ==================================================
    // PROFESSIONAL IMAGE GENERATION (يخصم من رصيد الصور)
    // ==================================================

    if (url.pathname === '/api/generate-image' && request.method === 'POST') {
      const user = await verifyToken(request, env);

      if (!user) return json({ error: 'يرجى تسجيل الدخول أولاً' }, 401);

      let charged = false;

      try {
        const { credits } = await getImageCredits(env, user.email);

        if (credits <= 0) {
          return json({
            error: 'رصيد الصور انتهى - أنجز مهمة واحصل على صور مجاناً',
            credits: 0,
            needCredits: true
          }, 402);
        }

        // نخصم قبل التوليد عشان ما يحصل توليد مزدوج بنفس الرصيد، ونرجعه لو فشل
        charged = await consumeImageCredit(env, user.email);

        if (!charged) {
          return json({
            error: 'رصيد الصور انتهى',
            credits: 0,
            needCredits: true
          }, 402);
        }

        const body = await readJSONBody(request);

        const payload = (body.payload && typeof body.payload === 'object')
          ? body.payload
          : body;

        let imagePrompt = body.imagePrompt || payload.imagePrompt || '';

        const product = body.product || payload.product || 'إعلان';

        const productImageUrl =
          body.productImageUrl ||
          body.productImage ||
          body.imageUrl ||
          null;

        const mode = body.mode || 'auto';

        const adText = body.adText || payload.adText || '';

        if (!imagePrompt) {
          imagePrompt = `Professional advertising poster for ${product}.`;
        }

        let promptForGemma = imagePrompt;

        if (mode === 'upload' && productImageUrl) {
          promptForGemma +=
            ' Product image provided. Preserve the exact product identity, shape, colors, packaging and details. Integrate it into a premium conceptual advertising poster scene.';
        } else {
          promptForGemma +=
            ' Create a creative conceptual advertising poster scene. The product must be the main visual focus.';
        }

        const enhanced = await enhanceImagePromptOnly(env, promptForGemma, {
          adText,
          product,
          category: payload.category || '',
          productFeatures: payload.productFeatures || '',
          price: payload.price || '',
          offer: payload.offer || '',
          delivery: payload.delivery || '',
          dialect: payload.dialect || '',
          tone: payload.tone || '',
          city: payload.city || '',
          whatsapp: payload.whatsapp || '',
          shopName: payload.shopName || '',
          pageLink: payload.pageLink || payload.serviceLink || '',
          audience: payload.audience || '',
          country: payload.country || ''
        });

        const imageResult = await generateKleinImage(env, enhanced, productImageUrl);

        if (!imageResult || !imageResult.imageUrl) {
          throw new Error('فشل توليد الصورة، يرجى المحاولة مرة أخرى');
        }

        charged = false;

        // تحديث الإعلان المحفوظ في السيرفر لو أرسل التطبيق معرّفه
        const adId = body.adId || body.id || null;

        if (adId) {
          try {
            const identity = getIdentity(request, user);
            const list = await loadAdsList(env, identity);
            const idx = list.findIndex(a => String(a.id) === String(adId));

            if (idx !== -1) {
              list[idx] = normalizeAdForStorage({
                ...list[idx],
                generatedImage: imageResult.imageUrl,
                assetId: imageResult.assetId || '',
                payload: {
                  ...(list[idx].payload || {}),
                  generatedImage: imageResult.imageUrl,
                  assetId: imageResult.assetId || ''
                }
              }, list[idx]);

              await saveAdsList(env, identity, list);
            }
          } catch (e) {
            console.error('[generate-image save]', e.message);
          }
        }

        const after = await getImageCredits(env, user.email);

        return json({
          success: true,
          imageUrl: imageResult.imageUrl,
          generatedImage: imageResult.imageUrl,
          assetId: imageResult.assetId,
          credits: after.credits
        });

      } catch (e) {
        console.error('[generate-image]', e.message);

        if (charged) {
          try {
            await refundImageCredit(env, user.email);
          } catch {}
        }

        return json({ error: 'فشل توليد الصورة: ' + (e.message || '') }, 500);
      }
    }

    // ==================================================
    // QUOTA
    // ==================================================

    if (url.pathname === '/api/quota' && request.method === 'GET') {
      try {
        const user = await verifyToken(request, env);
        const identity = getIdentity(request, user);

        if (!identity) return json({ error: 'تعذر تحديد هوية الجهاز' }, 400);

        const quota = await getQuotaData(env, identity);

        return json(quota);

      } catch (e) {
        return json({ error: 'تعذر جلب الرصيد', detail: e.message }, 500);
      }
    }

    // ==================================================
    // ADS GET
    // ==================================================

    if (url.pathname === '/api/ads' && request.method === 'GET') {
      try {
        const user = await verifyToken(request, env);
        const identity = getIdentity(request, user);

        if (!identity) return json({ error: 'تعذر تحديد هوية الجهاز' }, 400);

        if (user) {
          try {
            await migrateDeviceAds(env, request, user);
          } catch (e) {
            console.error('[ads migrate]', e.message);
          }
        }

        const ads = await loadAdsList(env, identity);

        return json({ ads: ads.map(a => normalizeAdForStorage(a)) });

      } catch (e) {
        return json({ error: 'تعذر تحميل الإعلانات', detail: e.message }, 500);
      }
    }

    // ==================================================
    // ADS POST (حفظ إعلان جديد أو استبدال إعلان بنفس المعرف)
    // ==================================================

    if (url.pathname === '/api/ads' && request.method === 'POST') {
      try {
        const user = await verifyToken(request, env);
        const identity = getIdentity(request, user);

        if (!identity) return json({ error: 'تعذر تحديد هوية الجهاز' }, 400);

        const body = await readJSONBody(request);
        const list = await loadAdsList(env, identity);

        const idx = body.id
          ? list.findIndex(a => String(a.id) === String(body.id))
          : -1;

        const ad = normalizeAdForStorage(body, idx !== -1 ? list[idx] : {});

        if (idx !== -1) {
          list[idx] = ad;
        } else {
          list.unshift(ad);
        }

        await saveAdsList(env, identity, list);

        return json({ ok: true, ad });

      } catch (e) {
        console.error('[ads POST]', e.message);
        return json({ error: 'تعذر حفظ الإعلان', detail: e.message }, 500);
      }
    }

    // ==================================================
    // ADS UPDATE (تعديل يدوي / تعديل ذكي / صورة جديدة)
    // ==================================================

    if (url.pathname === '/api/ads/update' && request.method === 'POST') {
      try {
        const user = await verifyToken(request, env);
        const identity = getIdentity(request, user);

        if (!identity) return json({ error: 'تعذر تحديد هوية الجهاز' }, 400);

        const body = await readJSONBody(request);

        if (body.id === undefined || body.id === null || body.id === '') {
          return json({ error: 'معرف الإعلان مطلوب' }, 400);
        }

        const list = await loadAdsList(env, identity);
        const idx = list.findIndex(a => String(a.id) === String(body.id));

        if (idx === -1) {
          // الإعلان ما وصل السيرفر قبل كدا - نحفظه كجديد
          const ad = normalizeAdForStorage(body);
          list.unshift(ad);
          await saveAdsList(env, identity, list);
          return json({ ok: true, ad, created: true });
        }

        const existing = list[idx];

        const merged = normalizeAdForStorage({
          ...existing,
          ...body,
          payload: {
            ...(existing.payload || {}),
            ...((body.payload && typeof body.payload === 'object') ? body.payload : {})
          }
        }, existing);

        list[idx] = merged;

        await saveAdsList(env, identity, list);

        return json({ ok: true, ad: merged });

      } catch (e) {
        console.error('[ads UPDATE]', e.message);
        return json({ error: 'تعذر تحديث الإعلان', detail: e.message }, 500);
      }
    }

    // ==================================================
    // ADS DELETE
    // ==================================================

    if (url.pathname === '/api/ads/delete' && request.method === 'POST') {
      try {
        const user = await verifyToken(request, env);
        const identity = getIdentity(request, user);

        if (!identity) return json({ error: 'تعذر تحديد هوية الجهاز' }, 400);

        const body = await readJSONBody(request);

        const ids = Array.isArray(body.ids)
          ? body.ids.map(String)
          : (body.id !== undefined && body.id !== null ? [String(body.id)] : []);

        if (!ids.length) return json({ error: 'معرف الإعلان مطلوب' }, 400);

        const list = await loadAdsList(env, identity);
        const filtered = list.filter(ad => !ids.includes(String(ad.id)));

        await saveAdsList(env, identity, filtered);

        return json({ ok: true, deleted: list.length - filtered.length });

      } catch (e) {
        console.error('[ads DELETE]', e.message);
        return json({ error: 'تعذر حذف الإعلان', detail: e.message }, 500);
      }
    }

    // ==================================================
    // FEEDBACK
    // ==================================================

    if (url.pathname === '/api/feedback' && request.method === 'POST') {
      return json({ ok: true });
    }

    // ==================================================
    // GENERATE TRIAL (ضيف - مرة واحدة لكل جهاز)
    // ==================================================

    if (url.pathname === '/api/generate-trial' && request.method === 'POST') {
      const user = await verifyToken(request, env);
      const deviceId = getDeviceId(request);

      if (!user && !deviceId) {
        return json({ error: 'تعذر تحديد هوية الجهاز' }, 400);
      }

      const body = await readJSONBody(request);

      const err = validateRequiredServer(body);
      if (err) return json({ error: err }, 400);

      // المستخدم المسجل يمشي على الحصة اليومية العادية
      if (user) {
        const identity = getIdentity(request, user);

        try {
          const quota = await getQuotaData(env, identity);

          if (quota.remaining <= 0) {
            return json({ error: 'لقد استنفدت رصيدك المتاح', ...quota }, 429);
          }

          const out = await generate(env, body);

          const consumed = await consumeQuota(env, identity);
          if (!consumed) return json({ error: 'لقد استنفدت رصيدك المتاح' }, 429);

          return json({ ...out, quota: await getQuotaData(env, identity) });

        } catch (e) {
          console.error('[generate-trial user] failed:', e.message);
          return json({
            error: 'حدثت مشكلة في توليد الإعلان - يرجى المحاولة مرة أخرى',
            detail: e.message
          }, 500);
        }
      }

      const trialKey = `trial:${deviceId}`;

      const claimed = await kvSetNX(env, trialKey, String(Date.now()));

      if (!claimed) {
        return json({
          error: 'انتهت تجربتك المجانية، سجل الدخول للمتابعة',
          trialUsed: true
        }, 403);
      }

      try {
        const out = await generate(env, body);

        return json({ ...out, trial: true, trialUsed: true });

      } catch (e) {
        // التوليد فشل - نرجع للضيف تجربته
        try {
          await kvDel(env, trialKey);
        } catch {}

        console.error('[generate-trial] failed:', e.message);

        return json({
          error: 'حدثت مشكلة في توليد الإعلان - يرجى المحاولة مرة أخرى',
          detail: e.message
        }, 500);
      }
    }

    // ==================================================
    // GENERATE AD
    // ==================================================

    if (url.pathname === '/api/generate' && request.method === 'POST') {
      const user = await verifyToken(request, env);

      if (!user) return json({ error: 'يرجى تسجيل الدخول أولاً للمتابعة.' }, 401);

      const identity = getIdentity(request, user);

      if (!identity) return json({ error: 'تعذر تحديد هوية الجهاز' }, 400);

      try {
        const quota = await getQuotaData(env, identity);

        if (quota.remaining <= 0) {
          return json({ error: 'لقد استنفدت رصيدك المتاح', ...quota }, 429);
        }

        const body = await readJSONBody(request);

        const err = validateRequiredServer(body);
        if (err) return json({ error: err }, 400);

        const out = await generate(env, body);

        const consumed = await consumeQuota(env, identity);
        if (!consumed) return json({ error: 'لقد استنفدت رصيدك المتاح' }, 429);

        const updatedQuota = await getQuotaData(env, identity);

        return json({ ...out, quota: updatedQuota });

      } catch (e) {
        console.error('[generate] failed:', e.message);

        return json({
          error: 'حدثت مشكلة في توليد الإعلان - يرجى المحاولة مرة أخرى',
          detail: e.message
        }, 500);
      }
    }

    // ==================================================
    // EDIT AD WITH AI
    // ==================================================

    if (url.pathname === '/api/edit-ad' && request.method === 'POST') {
      const user = await verifyToken(request, env);

      if (!user) return json({ error: 'يرجى تسجيل الدخول أولاً.' }, 401);

      const body = await readJSONBody(request);

      const originalAd = body.originalAd || '';
      const editPrompt = body.editPrompt || '';
      const dialect = body.dialect || 'نفس لهجة الإعلان الأصلي';

      if (!originalAd || !editPrompt) {
        return json({ error: 'الإعلان الأصلي ووصف التعديل مطلوبان' }, 400);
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
          env, pickTextKey(env), userPrompt, 1500, systemPrompt
        );

        newAd = cleanAd(newAd);

        if (!newAd) throw new Error('استجابة فارغة');

        // حفظ التعديل في الإعلان المخزن لو أرسل التطبيق معرّفه
        if (body.adId) {
          try {
            const identity = getIdentity(request, user);
            const list = await loadAdsList(env, identity);
            const idx = list.findIndex(a => String(a.id) === String(body.adId));

            if (idx !== -1) {
              list[idx] = normalizeAdForStorage({
                ...list[idx],
                adText: newAd,
                text: newAd
              }, list[idx]);

              await saveAdsList(env, identity, list);
            }
          } catch (e) {
            console.error('[edit-ad save]', e.message);
          }
        }

        return json({ success: true, adText: newAd });

      } catch (e) {
        return json({ error: 'فشل تعديل الإعلان', detail: e.message }, 500);
      }
    }

    // ==================================================
    // NOT FOUND
    // ==================================================

    return new Response('غير موجود', { status: 404, headers: cors });
  }
};
