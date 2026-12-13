// Qadvix AI - app.js
// النسخة الشاملة: Device ID + Auto Login + Server Quota + Cloud Ads + Error Details + Image Cache
const API_BASE = '';
const SITE_URL = '';

window.API_BASE = API_BASE;

// ================= Device ID وطلبات API =================

function getDeviceId() {
    let id = localStorage.getItem('qadvix_device_id');

    if (!id) {
        try {
            id = crypto.randomUUID();
        } catch (e) {
            id = 'qadvix-' + Date.now() + '-' + Math.random().toString(36).slice(2);
        }

        localStorage.setItem('qadvix_device_id', id);
    }

    return id;
}

async function apiFetch(url, options = {}) {
    const headers = new Headers(options.headers || {});

    headers.set('X-Device-Id', getDeviceId());

    return fetch(url, {
        ...options,
        headers
    });
}

// ================= الإشعارات المنبثقة (Toast) =================

function showToast(msg) {
    let toast = document.getElementById('toastMsg');

    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toastMsg';
        toast.className = 'toast-msg';
        document.body.appendChild(toast);
    }

    toast.textContent = msg;
    toast.classList.add('show');

    clearTimeout(window._toastTimer);

    window._toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

// ================= معرض الصور (Fullscreen Gallery) =================

let _gallery = [];
let _galleryIndex = 0;

function getAllAdsForGallery() {
    let ads = [];

    try {
        const g = getAds();
        if (g && g.length) ads = g;

        if (window._myAdsCache && window._myAdsCache.length) {
            ads = window._myAdsCache;
        }
    } catch (e) {}

    return ads || [];
}

function buildGalleryFromAds() {
    const ads = getAllAdsForGallery();

    _gallery = ads.map((a, i) => {
        const img = (a.payload && a.payload.generatedImage) || a.generatedImage;

        if (!img) return null;

        return {
            src: img,
            title: a.product || 'إعلان',
            adIndex: i,
            ad: a
        };
    }).filter(Boolean);

    return _gallery;
}

function openGalleryWithSrc(src, title) {
    buildGalleryFromAds();

    let idx = _gallery.findIndex(g => g.src === src);

    if (idx === -1) {
        _gallery.push({
            src,
            title: title || '',
            adIndex: -1,
            ad: null
        });

        idx = _gallery.length - 1;
    }

    _galleryIndex = idx;
    showGallery();
}

function openGalleryFromMyImages(adIdx) {
    buildGalleryFromAds();

    const idx = _gallery.findIndex(g => g.adIndex === adIdx);

    _galleryIndex = idx === -1 ? 0 : idx;

    showGallery();
}

function openDetailImageFullscreen() {
    const imgEl = document.getElementById('detailGeneratedImage');

    if (!imgEl || !imgEl.src) return;

    const title = document.getElementById('detailTitle')?.textContent || '';

    openGalleryWithSrc(imgEl.src, title);
}

function showGallery() {
    if (!_gallery.length) return;

    const item = _gallery[_galleryIndex];

    // استخدام البروكسي في المعرض المكبر
    document.getElementById('fullscreenImg').src = API_BASE + '/api/image-proxy?url=' + encodeURIComponent(item.src);
    
    document.getElementById('fsCounter').textContent =
        (_galleryIndex + 1) + ' / ' + _gallery.length;

    document.getElementById('fsTitle').textContent = item.title || '';

    const showNav = _gallery.length > 1;

    document.getElementById('fsPrev').style.display = showNav ? 'flex' : 'none';
    document.getElementById('fsNext').style.display = showNav ? 'flex' : 'none';

    document.getElementById('fullscreenView').style.display = 'flex';

    const likeBtn = document.getElementById('fs-like-btn');
    const dislikeBtn = document.getElementById('fs-dislike-btn');

    if (likeBtn) likeBtn.style.display = 'flex';
    if (dislikeBtn) dislikeBtn.style.display = 'flex';

    document.body.style.overflow = 'hidden';

    // تجديد رابط الصورة عند وجود assetId
    if (item.ad) {
        const assetId = item.ad.assetId ||
            (item.ad.payload && item.ad.payload.assetId);

        if (assetId) {
            refreshImageUrl(assetId).then(url => {
                if (!url) return;

                item.src = url;

                if (item.ad.payload) {
                    item.ad.payload.generatedImage = url;
                } else {
                    item.ad.generatedImage = url;
                }

                const img = document.getElementById('fullscreenImg');

                if (img && _gallery[_galleryIndex] === item) {
                    // استخدام البروكسي عند تجديد الرابط أيضاً
                    img.src = API_BASE + '/api/image-proxy?url=' + encodeURIComponent(url);
                }

                saveAds(getAds());
            }).catch(() => {});
        }
    }
}

function navigateGallery(dir) {
    if (_gallery.length <= 1) return;

    _galleryIndex = (_galleryIndex + dir + _gallery.length) % _gallery.length;

    showGallery();
}

function closeFullscreen() {
    document.getElementById('fullscreenView').style.display = 'none';
    document.body.style.overflow = '';
}

async function downloadFullscreenImage() {
    const item = _gallery[_galleryIndex];

    if (!item) return;

    try {
        const proxyUrl = API_BASE + '/api/image-proxy?url=' +
            encodeURIComponent(item.src);

        const res = await apiFetch(proxyUrl);

        if (!res.ok) throw new Error('proxy');

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');

        a.href = url;
        a.download = 'qadvix-' + (item.title || 'ad') + '.png';

        document.body.appendChild(a);
        a.click();
        a.remove();

        setTimeout(() => URL.revokeObjectURL(url), 5000);

        showToast('تم تحميل الصورة بنجاح ✓');

    } catch (e) {
        window.open(item.src, '_blank');
    }
}

async function shareFullscreenImage() {
    const item = _gallery[_galleryIndex];

    if (!item) return;

    try {
        const proxyUrl = API_BASE + '/api/image-proxy?url=' +
            encodeURIComponent(item.src);

        const r = await apiFetch(proxyUrl);

        if (!r.ok) throw new Error('proxy');

        const blob = await r.blob();

        const file = new File([blob], 'qadvix-ad.png', {
            type: blob.type || 'image/png'
        });

        if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
                title: item.title,
                text: item.title,
                files: [file]
            });

            return;
        }

    } catch (e) {}

    window.open(item.src, '_blank');
}

function editFullscreenImage() {
    const item = _gallery[_galleryIndex];

    if (!item) return;

    closeFullscreen();

    const adDate = item.ad
        ? item.ad.date
        : (window.currentAdDateForImage || window.lastCreatedAdDate);

    if (adDate && typeof goToStudio === 'function') {
        goToStudio(adDate);
    }
}

function rateFullscreen(v, btn) {
    const likeBtn = document.getElementById('fs-like-btn');
    const dislikeBtn = document.getElementById('fs-dislike-btn');

    if (likeBtn) likeBtn.style.display = 'none';
    if (dislikeBtn) dislikeBtn.style.display = 'none';

    showToast('تم إرسال الملاحظات ✓');

    if (v === -1) {
        openFeedback('الصورة');
    } else {
        apiFetch(API_BASE + '/api/feedback', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + getToken()
            },
            body: JSON.stringify({
                type: 'ad_like',
                ad: 'أعجبني الصورة'
            })
        }).catch(() => {});
    }
}

// ================= أدوات عامة =================

function getUserId() {
    const token = localStorage.getItem('token') ||
        localStorage.getItem('sellora_token') || '';

    if (!token) return 'guest';

    try {
        const payload = JSON.parse(atob(token.split('.')[1]));

        return payload.email || payload.sub || 'guest';

    } catch (e) {
        return 'guest';
    }
}

function saveToDevice(key, value) {
    const userId = getUserId();

    try {
        localStorage.setItem(
            `sellora_${userId}_${key}`,
            typeof value === 'string' ? value : JSON.stringify(value)
        );
    } catch (e) {}
}

function getFromDevice(key, def) {
    try {
        const v = localStorage.getItem(`sellora_${getUserId()}_${key}`);

        if (v == null) return def;

        try {
            return JSON.parse(v);
        } catch (e) {
            return v;
        }

    } catch (e) {
        return def;
    }
}

function isCustomPic(pic) {
    if (!pic || typeof pic !== 'string') return false;

    if (pic.startsWith('data:image')) return true;
    if (pic.includes('googleusercontent.com')) return false;
    if (pic.includes('ui-avatars.com')) return false;
    if (pic === '' || pic === location.href) return false;

    return true;
}

function compressImage(dataUrl, maxSize = 320, quality = 0.72) {
    return new Promise((resolve) => {
        if (!dataUrl || !dataUrl.startsWith('data:image')) {
            resolve(dataUrl);
            return;
        }

        if (dataUrl.length < 60000) {
            resolve(dataUrl);
            return;
        }

        const img = new Image();

        img.onload = () => {
            let w = img.width;
            let h = img.height;

            if (w > maxSize || h > maxSize) {
                const r = Math.min(maxSize / w, maxSize / h);

                w = Math.round(w * r);
                h = Math.round(h * r);
            }

            const c = document.createElement('canvas');

            c.width = w;
            c.height = h;

            const ctx = c.getContext('2d');

            ctx.drawImage(img, 0, 0, w, h);

            try {
                resolve(c.toDataURL('image/jpeg', quality));
            } catch (e) {
                resolve(dataUrl);
            }
        };

        img.onerror = () => resolve(dataUrl);
        img.src = dataUrl;
    });
}

// ================= تجديد روابط الصور =================

async function refreshImageUrl(assetId) {
    if (!assetId) return null;

    try {
        const res = await apiFetch(
            API_BASE + '/api/image-url?id=' + encodeURIComponent(assetId),
            {
                method: 'GET',
                headers: {
                    Authorization: 'Bearer ' + getToken()
                }
            }
        );

        const data = await res.json();

        if (!res.ok || data.error) return null;

        return data.imageUrl || data.url || null;

    } catch (e) {
        return null;
    }
}

// ================= عزل البروفايل حسب الإيميل =================

function getBestProfile() {
    try {
        const token = getToken();

        let email = '';

        if (token) {
            try {
                email = JSON.parse(atob(token.split('.')[1])).email;
            } catch (e) {}
        }

        const cands = [];

        if (email) {
            const c2 = getFromDevice('profile', null);

            if (c2 && c2.email === email) cands.push(c2);

            const c4 = JSON.parse(
                localStorage.getItem('qadvix_profile_' + email) || 'null'
            );

            if (c4) cands.push(c4);
        }

        const c1 = JSON.parse(
            localStorage.getItem('qadvix_profile_current') || 'null'
        );

        if (c1 && (!email || c1.email === email)) cands.push(c1);

        const c3 = getFromDevice('login', null);

        if (c3 && c3.pic && (!email || c3.email === email)) {
            cands.push({
                name: c3.name,
                email: c3.email,
                pic: c3.pic,
                updatedAt: 0
            });
        }

        const c5 = JSON.parse(
            localStorage.getItem('qadvix_last_profile') || 'null'
        );

        if (c5 && (!email || c5.email === email)) cands.push(c5);

        if (cands.length === 0) return null;

        cands.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));

        const withData = cands.find(
            c => c.pic && c.pic.startsWith('data:image')
        );

        if (withData) return withData;

        return cands.find(c => isCustomPic(c.pic)) || cands[0] || null;

    } catch (e) {
        return null;
    }
}

function saveProfileEverywhere(user) {
    if (!user) return;

    const profile = {
        name: user.name || '',
        email: user.email || '',
        pic: user.pic || user.picture || '',
        phone: user.phone || '',
        shopName: user.shopName || '',
        updatedAt: Date.now()
    };

    saveToDevice('profile', profile);

    const oldLogin = getFromDevice('login', null);

    if (!oldLogin || oldLogin.email === user.email) {
        saveToDevice('login', {
            token: getToken(),
            email: user.email,
            name: user.name,
            pic: profile.pic,
            lastLogin: Date.now(),
            firstLogin: (oldLogin && oldLogin.firstLogin) || Date.now()
        });
    }

    try {
        if (user.email) {
            localStorage.setItem(
                'qadvix_profile_' + user.email,
                JSON.stringify(profile)
            );
        }

        localStorage.setItem('qadvix_last_profile', JSON.stringify(profile));
        localStorage.setItem('qadvix_profile_current', JSON.stringify(profile));

    } catch (e) {}
}

function saveLoginData(user, token) {
    if (!user) return;

    const best = getBestProfile();
    const isSameUser = best && best.email === user.email;

    const oldPic = (isSameUser && best) ? best.pic : '';
    const googlePic = user.pic || user.picture || '';

    let finalPic = googlePic;
    let finalName = user.name;

    if (isCustomPic(oldPic)) {
        finalPic = oldPic;
    }

    if (isSameUser && best.name && best.updatedAt && best.name !== user.name) {
        finalName = best.name;
    }

    saveProfileEverywhere({
        name: finalName,
        email: user.email,
        pic: finalPic,
        phone: user.phone || '',
        shopName: user.shopName || ''
    });

    try {
        const l = getFromDevice('login', null);

        if (l && l.email === user.email) {
            l.token = token;
            saveToDevice('login', l);

        } else {
            saveToDevice('login', {
                token: token,
                email: user.email,
                name: finalName,
                pic: finalPic,
                lastLogin: Date.now(),
                firstLogin: Date.now()
            });
        }

    } catch (e) {}
}

function getToken() {
    return localStorage.getItem('token') ||
        localStorage.getItem('sellora_token') || '';
}

function setToken(t) {
    localStorage.setItem('token', t);
    localStorage.setItem('sellora_token', t);
}

// ================= تسجيل الدخول التلقائي =================

let _autoLoginPromise = null;

async function autoLogin() {
    if (getToken()) return false;

    // التحقق من علامة تسجيل الخروج
    if (localStorage.getItem('qadvix_logged_out') === '1') return false;

    if (_autoLoginPromise) return _autoLoginPromise;

    _autoLoginPromise = (async () => {
        try {
            const res = await apiFetch(API_BASE + '/api/auto-login', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!res.ok) return false;

            const data = await res.json();

            if (!data.token || !data.user) return false;

            setToken(data.token);

            saveLoginData(data.user, data.token);

            document.documentElement.classList.add('is-logged-in');

            const sticky = document.getElementById('stickyBar');
            if (sticky) sticky.style.display = 'none';

            const trialDone = document.getElementById('trialDoneBox');
            if (trialDone) trialDone.style.display = 'none';

            const trialMsg = document.getElementById('trialMsg');
            if (trialMsg) trialMsg.style.display = 'none';

            const loginTop = document.getElementById('loginBtnTop');
            if (loginTop) loginTop.style.display = 'none';

            updateDrawerUI();
            updateHomeUI();

            await Promise.allSettled([
                loadServerAds(),
                updateQuotaUI(),
                syncServerCredits()
            ]);

            return true;

        } catch (e) {
            return false;

        } finally {
            _autoLoginPromise = null;
        }
    })();

    return _autoLoginPromise;
}

// ================= التنقل =================

function showView(id) {
    document.querySelectorAll('.view').forEach(v => {
        v.classList.remove('active');
    });

    const el = document.getElementById('view-' + id);

    if (el) el.classList.add('active');

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

    toggleMenuOff();
}

function goHome() {
    const t = getToken();

    if (t) {
        showView('home');
        updateHomeUI();

    } else {
        showView('landing');
    }
}

function goLanding() {
    showView('landing');
}

function goCreateAd() {
    const t = getToken();

    if (!t && localStorage.getItem('sellora_trial_used') === '1') {
        showToast('انتهت تجربتك المجانية، يرجى تسجيل الدخول');

        setTimeout(() => {
            openLoginModal();
        }, 1500);

        return;
    }

    document.getElementById('adForm').reset();

    document.getElementById('createBtn').style.display = 'flex';
    document.getElementById('recreateBtn').style.display = 'none';

    if (typeof clearFieldErrors === 'function') clearFieldErrors();

    if (typeof currentStep !== 'undefined') currentStep = 1;

    document.querySelectorAll('.form-step').forEach(el => {
        el.classList.remove('active');
    });

    const s1 = document.getElementById('step-1');

    if (s1) s1.classList.add('active');

    document.querySelectorAll('.step-dot').forEach(el => {
        el.classList.remove('active');
    });

    const d1 = document.getElementById('dot-1');

    if (d1) d1.classList.add('active');

    showView('create-ad');

    const trialMsg = document.getElementById('trialMsg');

    if (trialMsg) trialMsg.style.display = t ? 'none' : 'block';

    updateQuotaUI();
}

function showForm() {
    goCreateAd();
}

function backFromCreate() {
    goHome();
}

function getActiveViewId() {
    const views = document.querySelectorAll('.view.active');

    if (views.length) return views[0].id;

    return '';
}

function goBackSmart() {
    const fs = document.getElementById('fullscreenView');

    if (fs && fs.style.display === 'flex') {
        if (typeof closeFullscreen === 'function') closeFullscreen();
        return;
    }

    const drawer = document.getElementById('drawer');

    if (drawer && drawer.classList.contains('show')) {
        toggleMenuOff();
        return;
    }

    const modals = document.querySelectorAll('.modal.show');

    if (modals.length) {
        modals.forEach(m => m.classList.remove('show'));
        return;
    }

    const view = getActiveViewId();

    if (view === 'view-edit-ad-manual') {
        showView('ad-detail');
        return;
    }

    if (view === 'view-ad-detail') {
        goMyAds();
        return;
    }

    if (view === 'view-my-ads') {
        goHome();
        return;
    }

    if (view === 'view-edit-profile') {
        goHome();
        return;
    }

    if (view === 'view-create-account') {
        goLanding();
        return;
    }

    if (view === 'view-create-ad') {
        backFromCreate();
        return;
    }

    if (view === 'view-loading') {
        goHome();
        return;
    }

    if (view === 'view-result') {
        goHome();
        return;
    }

    if (view === 'view-home' || view === 'view-landing') return;
}

function goMyAds() {
    showView('my-ads');

    loadServerAds().finally(() => {
        if (typeof switchMyAdsTab === 'function') {
            switchMyAdsTab('text');
        }
    });
}

function goToAccount() {
    const t = getToken();

    if (!t) {
        openLoginModal();
        return;
    }

    location.href = SITE_URL + '/dash.html';
}

async function goToStudio(adDate) {
    if (!adDate) {
        adDate = window.currentAdDateForImage || window.lastCreatedAdDate;
    }

    if (!adDate) {
        const ads = getAds();

        if (ads && ads.length > 0) adDate = ads[0].date;
    }

    if (!adDate) {
        showToast('يرجى إنشاء الإعلان أولاً');
        return;
    }

    await syncServerCredits();

    if (getImageCredits() <= 0) {
        openOfferModal();
        return;
    }

    window.location.href = SITE_URL + `/image-studio.html?adDate=${adDate}`;
}

function goToStudioFromResult() {
    goToStudio(window.lastCreatedAdDate || window.currentAdDateForImage);
}

function goToStudioFromDetail() {
    goToStudio(window.currentAdDateForImage);
}

// ================= القائمة الجانبية =================

function toggleMenu() {
    const d = document.getElementById('drawer');

    if (!d) return;

    const isOpen = d.classList.contains('show');

    if (isOpen) {
        d.classList.remove('show');

    } else {
        updateDrawerUI();
        d.classList.add('show');
    }
}

function toggleMenuOff() {
    const d = document.getElementById('drawer');

    if (d) d.classList.remove('show');
}

function updateDrawerUI() {
    const t = getToken();

    const loginBtn = document.getElementById('sideLoginBtn');
    const logoutBtn = document.getElementById('sideLogoutBtn');
    const nameEl = document.getElementById('drawerName');
    const emailEl = document.getElementById('drawerEmail');
    const avatarEl = document.getElementById('drawerAvatar');
    const headerAvatar = document.getElementById('headerAvatar');
    const loginTop = document.getElementById('loginBtnTop');

    if (t) {
        const best = getBestProfile();
        const login = getFromDevice('login', null);
        const profile = getFromDevice('profile', null);

        const name = (best && best.name) ||
            (profile && profile.name) ||
            (login && login.name) ||
            'مستخدم Qadvix AI';

        const email = (best && best.email) ||
            (login && login.email) || '';

        const pic = (best && best.pic) ||
            (profile && profile.pic) ||
            (login && login.pic) || '';

        const realPic = isCustomPic(pic) ? pic : '';

        if (nameEl) nameEl.textContent = name;
        if (emailEl) emailEl.textContent = email;

        if (avatarEl) {
            avatarEl.src = realPic ||
                'https://ui-avatars.com/api/?name=' + encodeURIComponent(name);
        }

        if (headerAvatar) {
            headerAvatar.src = realPic ||
                'https://ui-avatars.com/api/?name=' + encodeURIComponent(name);

            headerAvatar.style.display = 'block';
        }

        if (loginBtn) loginBtn.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'block';
        if (loginTop) loginTop.style.display = 'none';

    } else {
        if (nameEl) nameEl.textContent = 'ضيف - Qadvix AI';
        if (emailEl) emailEl.textContent = 'سجّل للمتابعة مجاناً';

        if (avatarEl) {
            avatarEl.src = 'https://ui-avatars.com/api/?name=Guest';
        }

        if (headerAvatar) headerAvatar.style.display = 'none';
        if (loginBtn) loginBtn.style.display = 'block';
        if (logoutBtn) logoutBtn.style.display = 'none';
        if (loginTop) loginTop.style.display = 'block';
    }
}

// ================= واجهة الصفحة الرئيسية =================

function updateHomeUI() {
    const welcome = document.getElementById('welcomeText');

    if (!welcome) return;

    const t = getToken();

    if (!t) {
        welcome.textContent = 'مرحباً بك';
        return;
    }

    const best = getBestProfile();
    const login = getFromDevice('login', null);
    const profile = getFromDevice('profile', null);

    const name = (best && best.name) ||
        (profile && profile.name) ||
        (login && login.name) ||
        '';

    if (name) {
        welcome.textContent = 'مرحباً، ' + name;
    } else {
        welcome.textContent = 'مرحباً بك';
    }
}

// ================= تسجيل الدخول =================

function openLoginModal() {
    const m = document.getElementById('loginModal');

    if (m) m.classList.add('show');
}

function closeLoginModal() {
    const m = document.getElementById('loginModal');

    if (m) m.classList.remove('show');
}

async function onGoogleLogin(response) {
    try {
        const res = await apiFetch(API_BASE + '/api/auth/google', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                credential: response.credential
            })
        });

        const data = await res.json();

        if (!res.ok || !data.token) {
            // إظهار التفاصيل الحقيقية
            throw new Error((data.error || 'فشل التحقق من حساب Google') + (data.detail ? ' | التفاصيل: ' + data.detail : ''));
        }

        const user = {
            email: data.user.email,
            name: data.user.name,
            pic: data.user.pic || data.user.picture || '',
            picture: data.user.pic || data.user.picture || ''
        };

        setToken(data.token);
        
        // مسح علامة تسجيل الخروج عند الدخول يدوياً بنجاح
        localStorage.removeItem('qadvix_logged_out');

        const existingBeforeSave = getBestProfile();

        const isNewUser = !existingBeforeSave ||
            !existingBeforeSave.name ||
            existingBeforeSave.email !== user.email;

        saveLoginData(user, data.token);

        closeLoginModal();

        document.documentElement.classList.add('is-logged-in');

        const sticky = document.getElementById('stickyBar');
        if (sticky) sticky.style.display = 'none';

        const trialDone = document.getElementById('trialDoneBox');
        if (trialDone) trialDone.style.display = 'none';

        const trialMsg = document.getElementById('trialMsg');
        if (trialMsg) trialMsg.style.display = 'none';

        const loginTop = document.getElementById('loginBtnTop');
        if (loginTop) loginTop.style.display = 'none';

        await Promise.allSettled([
            loadServerAds(),
            updateQuotaUI(),
            syncServerCredits()
        ]);

        if (isNewUser) {
            const accName = document.getElementById('accName');
            const accEmail = document.getElementById('accEmail');

            if (accName) accName.value = user.name || '';
            if (accEmail) accEmail.value = user.email || '';

            const av = document.getElementById('accAvatarCreate') ||
                document.getElementById('accAvatar');

            const saved = getBestProfile();

            if (av) av.src = (saved && saved.pic) || user.pic || '';

            showView('create-account');

        } else {
            goHome();
            updateDrawerUI();
        }

    } catch (e) {
        // إظهار رسالة الخطأ الحقيقية للجوال
        const realError = e.message || 'خطأ غير معروف';
        alert('سبب فشل الدخول الحقيقي:\n' + realError);
        showToast('فشل تسجيل الدخول: ' + realError);
    }
}

function previewPic(e) {
    const f = e.target.files[0];

    if (!f) return;

    const rd = new FileReader();

    rd.onload = () => {
        const el = document.getElementById('accAvatarCreate') ||
            document.getElementById('accAvatar');

        if (el) el.src = rd.result;
    };

    rd.readAsDataURL(f);
}

function previewEditPic(e) {
    const f = e.target.files[0];

    if (!f) return;

    const rd = new FileReader();

    rd.onload = () => {
        document.getElementById('editAvatar').src = rd.result;
    };

    rd.readAsDataURL(f);
}

async function finishCreateAccount() {
    const name = document.getElementById('accName').value.trim();
    const email = document.getElementById('accEmail').value.trim();

    const picEl = document.getElementById('accAvatarCreate') ||
        document.getElementById('accAvatar');

    let pic = picEl ? picEl.src : '';

    const best = getBestProfile();
    const oldPic = best ? best.pic : '';

    if (!pic || pic === location.href || pic === '' || pic.endsWith('/')) {
        pic = oldPic;
    } else {
        pic = await compressImage(pic);
    }

    if (!name) {
        showToast('يرجى إدخال اسمك');
        return;
    }

    saveProfileEverywhere({
        name,
        email,
        pic,
        phone: best ? best.phone : '',
        shopName: best ? best.shopName : ''
    });

    showToast('تم إنشاء الحساب بنجاح ✓');

    goHome();
    updateDrawerUI();
}

async function saveProfileEdit() {
    const name = document.getElementById('editName').value.trim();

    if (!name) {
        showToast('يرجى إدخال اسمك');
        return;
    }

    let pic = document.getElementById('editAvatar').src;

    const email = document.getElementById('editEmail').value;
    const best = getBestProfile();
    const oldPic = best ? best.pic : '';

    if (!pic || pic === location.href || pic === '') {
        pic = oldPic || '';
    } else {
        pic = await compressImage(pic);
    }

    saveProfileEverywhere({
        name,
        email,
        pic,
        phone: best ? best.phone : '',
        shopName: best ? best.shopName : ''
    });

    showToast('تم حفظ التعديل بنجاح ✓');

    goHome();
}

function logout() {
    localStorage.removeItem('sellora_token');
    localStorage.removeItem('token');
    localStorage.removeItem('tajer_token');
    localStorage.removeItem('jwt');
    
    // إضافة علامة لمنع الدخول التلقائي بعد تسجيل الخروج
    localStorage.setItem('qadvix_logged_out', '1');

    document.documentElement.classList.remove('is-logged-in');

    location.reload();
}

// ================= الحصة ورصيد الصور =================

let serverQuota = {
    count: 0,
    remaining: 10,
    total: 10
};

// دالة مساعدة لتطبيق الحصة القادمة من السيرفر مباشرة بدون طلب إضافي
function applyQuotaData(quota) {
    if (!quota) return;

    serverQuota = {
        count: Number(quota.count ?? 0),
        remaining: Number(quota.remaining ?? 10),
        total: Number(quota.total ?? 10)
    };

    const q = document.getElementById('quota');
    const q2 = document.getElementById('quotaText');
    const userInfo = document.getElementById('userInfo');

    const left = Math.max(0, serverQuota.remaining);

    if (q) q.textContent = 'المتبقي لك ' + left + ' إعلان اليوم';
    if (q2) q2.textContent = 'المتبقي لك ' + left + ' إعلان';

    if (userInfo) {
        userInfo.textContent =
            'مسجّل - ' + serverQuota.total + ' إعلانات يومياً مجاناً';
    }
}

async function updateQuotaUI() {
    const q = document.getElementById('quota');
    const q2 = document.getElementById('quotaText');
    const userInfo = document.getElementById('userInfo');

    if (!getToken()) {
        if (q) q.textContent = 'تجربة مجانية - لمرة واحدة';
        if (q2) q2.textContent = 'التجربة المجانية';
        if (userInfo) userInfo.textContent = 'تجربة مجانية - لمرة واحدة فقط';

        return;
    }

    try {
        const res = await apiFetch(API_BASE + '/api/quota', {
            method: 'GET',
            headers: {
                Authorization: 'Bearer ' + getToken()
            }
        });

        const data = await res.json();

        if (!res.ok || data.error) {
            throw new Error(data.error || 'تعذر جلب الحصة');
        }

        serverQuota = {
            count: Number(data.count ?? 0),
            remaining: Number(data.remaining ?? 10),
            total: Number(data.total ?? 10)
        };

    } catch (e) {
        // لا نستبدل بيانات السيرفر بعداد محلي.
    }

    const left = Math.max(0, serverQuota.remaining);

    if (q) q.textContent = 'المتبقي لك ' + left + ' إعلان اليوم';
    if (q2) q2.textContent = 'المتبقي لك ' + left + ' إعلان';

    if (userInfo) {
        userInfo.textContent =
            'مسجّل - ' + serverQuota.total + ' إعلانات يومياً مجاناً';
    }
}

function incrementQuota() {
    updateQuotaUI();
}

function getCreditsKey() {
    return `sellora_${getUserId()}_image_credits`;
}

function getImageCredits() {
    try {
        const v = localStorage.getItem(getCreditsKey());

        if (v !== null) return parseInt(v) || 0;

    } catch (e) {}

    return getToken() ? 1 : 0;
}

function setImageCredits(n) {
    try {
        localStorage.setItem(getCreditsKey(), String(n));
    } catch (e) {}

    saveToDevice('imageCredits', n);

    updateCreditsUI();
}

function updateCreditsUI() {
    const c = getImageCredits();

    const a = document.getElementById('imageCreditsCount');
    if (a) a.textContent = c;

    const b = document.getElementById('homeImageCreditsCount');
    if (b) b.textContent = c;
}

async function syncServerCredits() {
    if (!getToken()) return null;

    try {
        const res = await apiFetch(API_BASE + '/api/credits', {
            method: 'GET',
            headers: {
                Authorization: 'Bearer ' + getToken()
            }
        });

        const data = await res.json();

        if (!res.ok || data.error) return null;

        if (typeof data.credits === 'number') {
            try {
                localStorage.setItem(getCreditsKey(), String(data.credits));
            } catch (e) {}

            updateCreditsUI();

            if (data.added > 0) {
                showToast('🎁 تمت إضافة ' + data.added + ' صور لرصيدك');
            }

            return data.credits;
        }

        return null;

    } catch (e) {
        return null;
    }
}

function applyRewardFromURL() {
    try {
        const params = new URLSearchParams(location.search);
        const r = params.get('reward');

        if (!r) return;

        const amount = parseInt(r) || 0;

        if (amount > 0) {
            setImageCredits(getImageCredits() + amount);

            showToast('تمت إضافة هديتك ✓ - ' + amount + ' صور مجاناً');
        }

        params.delete('reward');

        const qs = params.toString();

        history.replaceState(
            null,
            '',
            location.pathname + (qs ? '?' + qs : '') + location.hash
        );

    } catch (e) {}
}

function openOfferModal() {
    const t = getToken();

    if (!t) {
        openLoginModal();
        return;
    }

    const m = document.getElementById('offerModal');

    if (m) {
        m.classList.add('show');
    } else {
        window.location.href = SITE_URL + '/?offer=1';
    }
}

function closeOfferModal() {
    const m = document.getElementById('offerModal');

    if (m) m.classList.remove('show');
}

async function openAdswedOffers() {
    const token = getToken();

    if (!token) {
        openLoginModal();
        return;
    }

    let offerUrl = window.ADSWED_OFFER_URL;

    try {
        const res = await apiFetch(API_BASE + '/api/offerwall/url', {
            headers: {
                Authorization: 'Bearer ' + token
            }
        });

        const data = await res.json();

        if (data && data.url) offerUrl = data.url;

    } catch (e) {}

    if (!offerUrl || offerUrl.includes('your-adswedmedia-offerwall-link')) {
        showToast('رابط العرض غير جاهز حالياً');
        return;
    }

    window.open(offerUrl, '_blank');

    closeOfferModal();
}

// ================= التحقق وجمع البيانات =================

function clearFieldErrors() {
    document.querySelectorAll('#adForm .field-error-msg').forEach(el => el.remove());

    document.querySelectorAll('#adForm .field-error').forEach(el => {
        el.classList.remove('field-error');
    });
}

function showFieldError(inputEl, labelText) {
    if (!inputEl) return;

    inputEl.classList.add('field-error');

    const next = inputEl.nextElementSibling;

    if (next && next.classList.contains('field-error-msg')) {
        next.remove();
    }

    const msg = document.createElement('div');

    msg.className = 'field-error-msg';
    msg.textContent = labelText + ' مطلوب';

    inputEl.insertAdjacentElement('afterend', msg);
}

function collectFormData() {
    return {
        product: document.getElementById('product')?.value.trim() || '',
        productFeatures: document.getElementById('productFeatures')?.value.trim() || '',
        country: document.getElementById('country')?.value || '',
        dialect: document.getElementById('dialect')?.value || '',
        city: document.getElementById('city')?.value.trim() || '',
        category: document.getElementById('category')?.value || '',
        price: document.getElementById('price')?.value.trim() || '',
        delivery: document.getElementById('delivery')?.value.trim() || '',
        pickupMethod: document.getElementById('pickupMethod')?.value || '',
        whatsapp: document.getElementById('whatsapp')?.value.trim() || '',
        length: document.getElementById('length')?.value || '',
        platform: document.getElementById('platform')?.value || 'جميع المنصات',
        shopName: document.getElementById('shopName')?.value.trim() || '',
        offer: document.getElementById('offer')?.value.trim() || '',
        audience: document.getElementById('audience')?.value || 'الجميع',
        tone: document.getElementById('tone')?.value || 'حماسية',
        pageLink: document.getElementById('pageLink')?.value.trim() || '',
        hasImage: document.getElementById('hasImage')?.value || 'أرغب في إنشاء صورة للإعلان',
        serviceLink: document.getElementById('serviceLink')?.value.trim() || ''
    };
}

function fillFormFromAd(ad) {
    if (!ad) return;

    const p = ad.payload || ad;

    const set = (id, val) => {
        const el = document.getElementById(id);

        if (el && val) el.value = val;
    };

    set('product', p.product);
    set('productFeatures', p.productFeatures);
    set('country', p.country);
    set('dialect', p.dialect);
    set('city', p.city);
    set('category', p.category);
    set('price', p.price);
    set('delivery', p.delivery);
    set('pickupMethod', p.pickupMethod);
    set('whatsapp', p.whatsapp);
    set('length', p.length);
    set('platform', p.platform);
    set('shopName', p.shopName);
    set('offer', p.offer);
    set('audience', p.audience);
    set('tone', p.tone);
    set('pageLink', p.pageLink);
    set('hasImage', p.hasImage);
    set('serviceLink', p.serviceLink);
}

// ================= الإنشاء والعرض =================

function displayResult(adText, imagePrompt, resultData = {}) {
    const adResultText = document.getElementById('adResultText');

    if (adResultText) adResultText.textContent = adText;

    const adTextEl = document.getElementById('adText');

    if (adTextEl) adTextEl.value = adText;

    const imgPromptEl = document.getElementById('imagePrompt');

    if (imgPromptEl) imgPromptEl.value = imagePrompt || '';

    const date = Date.now();

    window.lastCreatedAdDate = date;
    window.currentAdDateForImage = date;

    const likeBtn = document.getElementById('btn-like-result');
    if (likeBtn) likeBtn.style.display = 'flex';

    const dislikeBtn = document.getElementById('btn-dislike-result');
    if (dislikeBtn) dislikeBtn.style.display = 'flex';

    const data = collectFormData();

    const generatedImage =
        resultData.imageUrl ||
        resultData.generatedImage ||
        resultData.image ||
        '';

    const ad = {
        id: resultData.id || resultData.adId || ('ad-' + date),
        product: data.product,
        date,
        adText,
        text: adText,
        imagePrompt,
        assetId: resultData.assetId || '',
        generatedImage,
        payload: {
            ...data,
            generatedImage,
            assetId: resultData.assetId || '',
            imagePrompt
        }
    };

    saveAd(ad);

    showView('result');
}

let isGenerating = false;

async function submitCreate(e) {
    if (e) e.preventDefault();

    if (isGenerating) return;

    const data = collectFormData();
    const token = getToken();
    const isGuest = !token;

    if (isGuest && localStorage.getItem('sellora_trial_used') === '1') {
        showToast('انتهت تجربتك المجانية، سجل أولا');

        setTimeout(() => {
            openLoginModal();
        }, 1500);

        return;
    }

    isGenerating = true;

    showView('loading');

    try {
        if (typeof showSocialBarForce === 'function') {
            showSocialBarForce('توليد إعلان');
        }
    } catch (e) {}

    try {
        const endpoint = isGuest
            ? '/api/generate-trial'
            : '/api/generate';

        const res = await apiFetch(API_BASE + endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(token ? {
                    Authorization: 'Bearer ' + token
                } : {})
            },
            body: JSON.stringify({
                ...data,
                userId: getUserId()
            })
        });

        const d = await res.json();

        if (!res.ok || d.error) {
            // إظهار التفاصيل الحقيقية
            throw new Error((d.error || 'فشل توليد الإعلان') + (d.detail ? ' | التفاصيل: ' + d.detail : ''));
        }

        const adText = d.adText || d.ad || d.text || d.result || '';
        const imagePrompt = d.imagePrompt || d.prompt || '';

        if (!adText) {
            throw new Error('لم يتم توليد إعلان - حاول مرة أخرى');
        }

        if (isGuest) {
            localStorage.setItem('sellora_trial_used', '1');
        }

        const guestAdId = isGuest
            ? ('ad-' + Date.now() + '-' + Math.random().toString(36).slice(2))
            : null;

        const resultWithId = isGuest
            ? { ...d, id: guestAdId }
            : d;

        displayResult(adText, imagePrompt, resultWithId);

        if (isGuest && guestAdId) {
            try {
                const guestDate = window.lastCreatedAdDate;
                apiFetch(API_BASE + '/api/ads', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        id: guestAdId,
                        product: data.product || '',
                        date: guestDate,
                        adText,
                        text: adText,
                        imagePrompt,
                        payload: { ...data, imagePrompt }
                    })
                }).catch(() => {});
            } catch (e) {}
        }

        // تحديث الحصة مباشرة من استجابة السيرفر بدون طلب إضافي
        if (!isGuest) {
            if (d.quota) applyQuotaData(d.quota);
        }

    } catch (err) {
        showView('create-ad');
        
        // إظهار رسالة الخطأ الحقيقية للجوال
        const realError = err.message || 'خطأ غير معروف';
        alert('سبب فشل التوليد الحقيقي:\n' + realError);
        showToast('فشل توليد الإعلان: ' + realError);

    } finally {
        isGenerating = false;
    }
}

// ================= إعادة الصياغة وتعديل AI =================

function openRegenerateForm() {
    const ads = getAds();
    const ad = ads[window._currentAdIndex];

    if (!ad) return;

    fillFormFromAd(ad);

    document.getElementById('createBtn').style.display = 'none';
    document.getElementById('recreateBtn').style.display = 'block';

    if (typeof clearFieldErrors === 'function') clearFieldErrors();

    if (typeof nextStep === 'function') nextStep(1);

    showView('create-ad');
}

async function submitRecreate() {
    const data = collectFormData();
    const token = getToken();
    const isGuest = !token;

    if (isGenerating) return;

    isGenerating = true;

    showView('loading');

    try {
        const res = await apiFetch(API_BASE + '/api/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(token ? {
                    Authorization: 'Bearer ' + token
                } : {})
            },
            body: JSON.stringify({
                ...data,
                recreate: true,
                userId: getUserId()
            })
        });

        const d = await res.json();

        if (!res.ok || d.error) {
            // إظهار التفاصيل الحقيقية
            throw new Error((d.error || 'فشل إعادة الإنشاء') + (d.detail ? ' | التفاصيل: ' + d.detail : ''));
        }

        const adText = d.adText || d.ad || d.text || d.result || '';

        if (!adText) {
            throw new Error('لم يتم توليد إعلان');
        }

        if (isGuest) {
            localStorage.setItem('sellora_trial_used', '1');
        }

        const guestAdId = isGuest
            ? ('ad-' + Date.now() + '-' + Math.random().toString(36).slice(2))
            : null;

        const resultWithId = isGuest
            ? { ...d, id: guestAdId }
            : d;

        displayResult(adText, d.imagePrompt || '', resultWithId);

        if (isGuest && guestAdId) {
            try {
                const guestDate = window.lastCreatedAdDate;
                apiFetch(API_BASE + '/api/ads', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        id: guestAdId,
                        product: data.product || '',
                        date: guestDate,
                        adText,
                        text: adText,
                        imagePrompt: d.imagePrompt || '',
                        payload: { ...data, imagePrompt: d.imagePrompt || '' }
                    })
                }).catch(() => {});
            } catch (e) {}
        }

        // تحديث الحصة مباشرة من استجابة السيرفر بدون طلب إضافي
        if (!isGuest) {
            if (d.quota) applyQuotaData(d.quota);
        }

    } catch (e) {
        showView('create-ad');

        // إظهار رسالة الخطأ الحقيقية للجوال
        const realError = e.message || 'خطأ غير معروف';
        alert('سبب فشل إعادة الصياغة الحقيقي:\n' + realError);
        showToast('فشل إعادة الصياغة: ' + realError);

    } finally {
        isGenerating = false;
    }
}

function openAIEditModal() {
    const ads = getAds();
    const ad = ads[window._currentAdIndex];

    if (!ad) return;

    window._currentAdTextForEdit = ad.adText || ad.text;

    window._currentAdDialectForEdit = ad.payload
        ? ad.payload.dialect
        : 'نفس اللهجة';

    document.getElementById('aiEditPrompt').value = '';

    document.getElementById('aiEditModal').classList.add('show');
}

function closeAIEditModal() {
    document.getElementById('aiEditModal').classList.remove('show');
}

async function submitAIEdit() {
    const prompt = document.getElementById('aiEditPrompt').value.trim();

    if (!prompt) {
        showToast('يرجى كتابة التعديل المطلوب أولاً');
        return;
    }

    const token = getToken();

    if (!token) {
        showToast('يجب تسجيل الدخول أولاً');
        return;
    }

    closeAIEditModal();

    showView('loading');

    try {
        const res = await apiFetch(API_BASE + '/api/edit-ad', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + token
            },
            body: JSON.stringify({
                originalAd: window._currentAdTextForEdit,
                editPrompt: prompt,
                dialect: window._currentAdDialectForEdit
            })
        });

        const data = await res.json();

        if (!res.ok || data.error) {
            // إظهار التفاصيل الحقيقية
            throw new Error((data.error || 'فشل التعديل') + (data.detail ? ' | التفاصيل: ' + data.detail : ''));
        }

        const adResultText = document.getElementById('adResultText');

        if (adResultText) adResultText.textContent = data.adText;

        showView('result');

    } catch (e) {
        showView('ad-detail');
        
        // إظهار رسالة الخطأ الحقيقية
        const realError = e.message || 'خطأ غير معروف';
        alert('سبب فشل التعديل بالذكاء الاصطناعي:\n' + realError);
        showToast('فشل التعديل: ' + realError);
    }
}

// ================= التعديل اليدوي =================

function editManual() {
    const i = window._currentAdIndex;

    if (i === undefined || i === null) {
        showToast('حدث خطأ، يرجى إعادة فتح الإعلان');
        return;
    }

    const ads = getAds();
    const ad = ads[i];

    if (!ad) {
        showToast('لم يتم العثور على الإعلان');
        return;
    }

    const current = ad.adText || ad.text || '';

    const textarea = document.getElementById('manualAdText');

    if (textarea) {
        textarea.value = current;
        showView('edit-ad-manual');

    } else {
        showToast('حدث خطأ في تحميل صفحة التعديل');
    }
}

function saveManualEdit() {
    const textarea = document.getElementById('manualAdText');

    if (!textarea) return;

    const newText = textarea.value.trim();

    if (!newText) {
        showToast('لا يمكن أن يكون الإعلان فارغاً');
        return;
    }

    let ads = getAds();

    const i = window._currentAdIndex;

    if (ads[i]) {
        ads[i].adText = newText;
        ads[i].text = newText;

        saveAds(ads);

        const detailText = document.getElementById('detailText');

        if (detailText) detailText.textContent = newText;
    }

    showToast('تم حفظ التعديل بنجاح ✓');

    showView('ad-detail');
}

// ================= سجل الإعلانات والتخزين السحابي =================

function getAds() {
    const ads = getFromDevice('ads', []);

    return Array.isArray(ads) ? ads : [];
}

function saveAds(ads) {
    saveToDevice('ads', ads);

    window._myAdsCache = ads;
}

function normalizeServerAd(item) {
    if (!item) return null;

    let ad = item;

    if (typeof item === 'string') {
        try {
            ad = JSON.parse(item);
        } catch (e) {
            return null;
        }
    }

    if (ad.ad && typeof ad.ad === 'object') {
        ad = {
            ...ad.ad,
            id: ad.id || ad.ad.id
        };
    }

    const payload = ad.payload || {};

    return {
        ...ad,
        id: ad.id || ad.adId || ('ad-' + (ad.date || Date.now())),
        product: ad.product || payload.product || 'إعلان',
        date: ad.date || Date.now(),
        adText: ad.adText || ad.text || payload.adText || '',
        text: ad.text || ad.adText || payload.adText || '',
        imagePrompt: ad.imagePrompt || payload.imagePrompt || '',
        assetId: ad.assetId || payload.assetId || '',
        generatedImage: ad.generatedImage || payload.generatedImage || '',
        payload: {
            ...payload,
            generatedImage: payload.generatedImage || ad.generatedImage || '',
            assetId: payload.assetId || ad.assetId || ''
        }
    };
}

async function loadServerAds() {
    if (!getToken()) return getAds();

    try {
        const res = await apiFetch(API_BASE + '/api/ads', {
            method: 'GET',
            headers: {
                Authorization: 'Bearer ' + getToken()
            }
        });

        const data = await res.json();

        if (!res.ok || data.error) {
            throw new Error(data.error || 'تعذر تحميل الإعلانات');
        }

        let serverAds = data.ads || data.data || [];

        if (!Array.isArray(serverAds)) {
            serverAds = [];
        }

        serverAds = serverAds
            .map(normalizeServerAd)
            .filter(Boolean);

        saveAds(serverAds);

        if (document.getElementById('myAdsList')) {
            renderMyAds();
        }

        if (document.getElementById('myImagesList') && _myAdsTabIndex === 'images') {
            renderMyImagesIndex();
        }

        return serverAds;

    } catch (e) {
        return getAds();
    }
}

async function saveAd(ad) {
    const ads = getAds();

    const savedAd = {
        ...ad,
        id: ad.id || ('ad-' + Date.now() + '-' + Math.random().toString(36).slice(2)),
        date: ad.date || Date.now()
    };

    ads.unshift(savedAd);

    const limitedAds = ads.slice(0, 100);

    saveAds(limitedAds);

    if (!getToken()) return savedAd;

    try {
        const payload = {
            id: savedAd.id,
            product: savedAd.product || '',
            date: savedAd.date,
            adText: savedAd.adText || savedAd.text || '',
            imagePrompt: savedAd.imagePrompt || '',
            assetId: savedAd.assetId || '',
            generatedImage: savedAd.generatedImage ||
                (savedAd.payload && savedAd.payload.generatedImage) || '',
            payload: savedAd.payload || {}
        };

        const res = await apiFetch(API_BASE + '/api/ads', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + getToken()
            },
            body: JSON.stringify(payload)
        });

        const result = await res.json();

        if (!res.ok || result.error) {
            throw new Error(result.error || 'تعذر حفظ الإعلان');
        }

        if (result.ad && result.ad.id) {
            savedAd.id = result.ad.id;
        } else if (result.id) {
            savedAd.id = result.id;
        }

        const current = getAds();
        const index = current.findIndex(a => a.id === payload.id);

        if (index !== -1) {
            current[index] = {
                ...current[index],
                id: savedAd.id
            };

            saveAds(current);
        }

    } catch (e) {
        console.warn('Cloud save failed:', e);
    }

    return savedAd;
}

async function deleteServerAd(id) {
    if (!id || !getToken()) return false;

    try {
        const res = await apiFetch(API_BASE + '/api/ads/delete', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + getToken()
            },
            body: JSON.stringify({ id })
        });

        const data = await res.json();

        return res.ok && !data.error;

    } catch (e) {
        return false;
    }
}

let _myAdsTabIndex = 'text';

function switchMyAdsTab(tab) {
    _myAdsTabIndex = tab;

    const t1 = document.getElementById('tabTextAds');
    const t2 = document.getElementById('tabImageAds');
    const list = document.getElementById('myAdsList');
    const imgs = document.getElementById('myImagesList');

    if (!t1 || !t2) return;

    if (tab === 'text') {
        t1.classList.add('active');
        t2.classList.remove('active');
        
        // إجبار النصوص على التلون باللون الأزرق وإلغاء لون الصور
        t1.style.color = '#60a5fa';
        t1.style.fontWeight = '800';
        t2.style.color = '#94a3b8';
        t2.style.fontWeight = 'normal';

        if (list) list.style.display = 'block';
        if (imgs) imgs.style.display = 'none';

        renderMyAds();

    } else {
        t2.classList.add('active');
        t1.classList.remove('active');
        
        // إجبار الصور على التلون باللون الأزرق وإلغاء لون النصوص
        t2.style.color = '#60a5fa';
        t2.style.fontWeight = '800';
        t1.style.color = '#94a3b8';
        t1.style.fontWeight = 'normal';

        if (list) list.style.display = 'none';
        if (imgs) imgs.style.display = 'block';

        renderMyImagesIndex();
    }
}

async function confirmDeleteAd(i) {
    const ok = await showConfirmBox('هل أنت متأكد من حذف هذا الإعلان؟');

    if (!ok) return;

    let ads = getAds();

    if (!ads[i]) return;

    const deleted = ads[i];

    ads.splice(i, 1);

    saveAds(ads);

    if (deleted.id) {
        deleteServerAd(deleted.id);
    }

    renderMyAds();

    showToast('تم حذف الإعلان بنجاح ✓');
}

function renderMyAds() {
    const list = document.getElementById('myAdsList');

    if (!list) return;

    const ads = getAds();

    window._myAdsCache = ads;

    if (!ads.length) {
        list.innerHTML =
            '<p style="text-align:center;color:#94a3b8;padding:20px">لم تقم بإنشاء أي إعلان بعد<br>اضغط على إنشاء إعلان جديد للبدء</p>';

        return;
    }

    list.innerHTML = ads.map((a, i) => {
        const title = String(a.product || 'إعلان')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');

        const dateStr = a.date
            ? new Date(a.date).toLocaleDateString('ar')
            : '';

        const text = String(a.adText || a.text || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');

        return `<div class="adItem" onclick="handleAdClick(event, ${i})" style="cursor:pointer">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <b style="font-size:14px">${title}</b>
            <span style="font-size:11px;color:#94a3b8">${dateStr}</span>
          </div>
          <p style="font-size:12.5px;color:#cbd5e1;margin-top:6px;white-space:pre-wrap;max-height:60px;overflow:hidden">${text.substring(0,120)}...</p>
          <div style="margin-top:8px;display:flex;gap:8px;justify-content:flex-end;">
            <button onclick="event.stopPropagation(); confirmDeleteAd(${i})" title="حذف الإعلان" style="background:rgba(239,68,68,0.15)!important; padding:6px 12px!important; border-radius:8px; border:1px solid rgba(239,68,68,0.3)!important; color:#ef4444!important; display:flex; align-items:center; justify-content:center; cursor:pointer; transition:0.2s;">
                <svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:none;stroke:#ef4444;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;">
                    <path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/>
                </svg>
            </button>
            <button onclick="event.stopPropagation();openAd(${i})" style="background:#22c55e!important;padding:6px 16px!important;font-size:12px!important;border-radius:8px;border:none;color:#fff;font-weight:700; cursor:pointer;">عرض</button>
          </div>
        </div>`;
    }).join('');

    const bar = document.getElementById('bulkBar');

    if (bar) bar.style.display = 'none';
}

function renderMyImagesIndex() {
    const elm = document.getElementById('myImagesList');

    if (!elm) return;

    const ads = getAds();

    const withImages = ads.filter(a =>
        (a.payload && a.payload.generatedImage) ||
        a.generatedImage
    );

    if (!withImages.length) {
        elm.innerHTML =
            '<p style="text-align:center;color:#94a3b8;padding:20px">لم تقم بإنشاء أي صورة بعد<br>أنشئ إعلاناً، ثم اضغط على إنشاء صورة للإعلان</p>';

        return;
    }

    elm.innerHTML =
        '<div class="myImagesGrid" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">' +
        withImages.map((a) => {
            const img = (a.payload && a.payload.generatedImage) || a.generatedImage;
            
            // استخدام البروكسي لتسريع التحميل عبر كاش Cloudflare
            const proxyUrl = API_BASE + '/api/image-proxy?url=' + encodeURIComponent(img);

            const name = String(a.product || 'إعلان')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');

            const idx = ads.indexOf(a);

            return '<div>' +
                // إضافة loading="lazy" لتأخير تحميل الصور حتى تظهر في الشاشة
                '<img src="' + proxyUrl + '" loading="lazy" style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:12px;cursor:zoom-in" onclick="event.stopPropagation(); openGalleryFromMyImages(' + idx + ')">' +
                '<p style="text-align:center;font-size:12.5px;font-weight:700;margin-top:6px;color:#fff" onclick="openAd(' + idx + ')">' +
                name +
                '</p></div>';

        }).join('') +
        '</div>';
}

function handleAdClick(e, i) {
    if (window._selectMode) {
        toggleSelectAd(i);
        return;
    }

    openAd(i);
}

window._selectedAds = new Set();
window._selectMode = false;

function toggleSelectAd(i) {
    if (window._selectedAds.has(i)) {
        window._selectedAds.delete(i);
    } else {
        window._selectedAds.add(i);
    }

    window._selectMode = window._selectedAds.size > 0;

    renderMyAds();
    updateBulkBar();
}

function updateBulkBar() {
    const bar = document.getElementById('bulkBar');
    const count = document.getElementById('selectedCount');

    if (!bar) return;

    if (window._selectedAds.size > 0) {
        bar.style.display = 'flex';

        if (count) {
            count.textContent = window._selectedAds.size + ' محدد';
        }

    } else {
        bar.style.display = 'none';
    }
}

async function deleteSelectedAds() {
    if (!window._selectedAds.size) return;

    const ok = await showConfirmBox('حذف الإعلانات المحددة؟');

    if (!ok) return;

    let ads = getAds();

    const deletedAds = ads.filter((_, i) =>
        window._selectedAds.has(i)
    );

    ads = ads.filter((_, i) =>
        !window._selectedAds.has(i)
    );

    saveAds(ads);

    deletedAds.forEach(ad => {
        if (ad.id) deleteServerAd(ad.id);
    });

    window._selectedAds.clear();
    window._selectMode = false;

    renderMyAds();

    updateBulkBar();

    showToast('تم الحذف ✓');
}

function openAd(i) {
    const ads = getAds();
    const ad = ads[i];

    if (!ad) return;

    window._currentAdIndex = i;
    window.currentAdDateForImage = ad.date;

    const title = document.getElementById('detailTitle');

    if (title) title.textContent = ad.product || 'إعلان';

    const detailText = document.getElementById('detailText');

    if (detailText) {
        detailText.textContent = ad.adText || ad.text || '';
    }

    const detailPrompt = document.getElementById('detailImagePrompt');

    if (detailPrompt) {
        detailPrompt.textContent =
            ad.imagePrompt ||
            (ad.payload && ad.payload.imagePrompt) || '';
    }

    const imgWrap = document.getElementById('detailGeneratedImageWrap');
    const imgEl = document.getElementById('detailGeneratedImage');

    const genImg = (ad.payload && ad.payload.generatedImage) ||
        ad.generatedImage;

    if (genImg && imgWrap && imgEl) {
        // استخدام البروكسي هنا أيضاً لتسريع التحميل
        imgEl.src = API_BASE + '/api/image-proxy?url=' + encodeURIComponent(genImg);
        imgWrap.style.display = 'block';

    } else if (imgWrap) {
        imgWrap.style.display = 'none';
    }

    showView('ad-detail');

    const assetId = ad.assetId ||
        (ad.payload && ad.payload.assetId);

    if (assetId) {
        refreshImageUrl(assetId).then(url => {
            if (!url) return;

            const currentAds = getAds();

            if (!currentAds[i]) return;

            currentAds[i].generatedImage = url;

            if (currentAds[i].payload) {
                currentAds[i].payload.generatedImage = url;
            }

            saveAds(currentAds);

            if (imgEl && window._currentAdIndex === i) {
                // استخدام البروكسي عند تجديد الرابط
                imgEl.src = API_BASE + '/api/image-proxy?url=' + encodeURIComponent(url);
            }
        });
    }
}

async function deleteCurrentAd() {
    const i = window._currentAdIndex;

    if (i == null) {
        showToast('حدث خطأ، أعد فتح الإعلان');
        return;
    }

    const ok = await showConfirmBox('هل أنت متأكد من حذف هذا الإعلان؟');

    if (!ok) return;

    let ads = getAds();

    if (!ads[i]) return;

    const deleted = ads[i];

    ads.splice(i, 1);

    saveAds(ads);

    if (deleted.id) {
        deleteServerAd(deleted.id);
    }

    showToast('تم حذف الإعلان بنجاح ✓');

    goMyAds();
}

// ================= النسخ والتقييم =================

function copyText(id, btn) {
    const el = document.getElementById(id);

    const txt = el
        ? (el.innerText || el.textContent || el.value || '')
        : '';

    if (!txt) {
        showToast('لا يوجد نص للنسخ');
        return;
    }

    try {
        navigator.clipboard.writeText(txt);

    } catch (e) {
        const ta = document.createElement('textarea');

        ta.value = txt;

        document.body.appendChild(ta);

        ta.select();

        document.execCommand('copy');

        ta.remove();
    }

    showToast('تم نسخ الإعلان ✓');

    if (btn) {
        const old = btn.innerHTML;

        btn.innerHTML =
            '<svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:none;stroke:#22c55e;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round"><path d="M5 13l4 4L19 7"/></svg>';

        setTimeout(() => {
            btn.innerHTML = old;
        }, 1500);
    }
}

function shareText(id, btn) {
    const el = document.getElementById(id);

    const txt = el
        ? (el.innerText || el.textContent || el.value || '')
        : '';

    const full = txt +
        '\n\n— تم إنشاؤه عبر Qadvix AI\n' +
        (SITE_URL || location.origin) + '/';

    if (navigator.share) {
        navigator.share({
            title: 'إعلان من Qadvix AI',
            text: full
        }).catch(() => {});

        return;
    }

    window.open(
        'https://wa.me/?text=' + encodeURIComponent(full),
        '_blank'
    );
}

function shareDetailAd(btn) {
    const txtEl = document.getElementById('detailText');

    const txt = txtEl
        ? (txtEl.innerText || txtEl.textContent || '')
        : '';

    const full = txt +
        '\n\n— تم إنشاؤه عبر Qadvix AI\n' +
        (SITE_URL || location.origin) + '/';

    if (navigator.share) {
        navigator.share({
            title: 'إعلان من Qadvix AI',
            text: full
        }).catch(() => {});

        return;
    }

    window.open(
        'https://wa.me/?text=' + encodeURIComponent(full),
        '_blank'
    );
}

function copySiteLink(btn) {
    const txtEl = document.getElementById('detailText');

    const txt = txtEl
        ? (txtEl.innerText || txtEl.textContent || '')
        : '';

    const link = (SITE_URL || location.origin) + '/';

    const full = txt ? (txt + '\n\n' + link) : link;

    try {
        navigator.clipboard.writeText(full);

    } catch (e) {
        const ta = document.createElement('textarea');

        ta.value = full;

        document.body.appendChild(ta);

        ta.select();

        document.execCommand('copy');

        ta.remove();
    }

    showToast('تم نسخ الرابط ✓');
}

function handleResultRate(v, btn) {
    const likeBtn = document.getElementById('btn-like-result');
    const dislikeBtn = document.getElementById('btn-dislike-result');

    if (likeBtn) likeBtn.style.display = 'none';
    if (dislikeBtn) dislikeBtn.style.display = 'none';

    showToast('تم إرسال الملاحظات ✓');

    if (v === -1) {
        openFeedback('الإعلان');

    } else {
        apiFetch(API_BASE + '/api/feedback', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + getToken()
            },
            body: JSON.stringify({
                type: 'ad_like',
                ad: document.getElementById('adResultText')?.textContent || ''
            })
        }).catch(() => {});
    }
}

// ================= الملاحظات =================

function openFeedback(type) {
    const m = document.getElementById('feedbackBox');

    if (m) {
        m.classList.add('show');

        const title = m.querySelector('#feedbackTitle') ||
            m.querySelector('h3');

        if (title) {
            title.textContent = type === 'الصورة'
                ? 'لماذا لم تعجبك الصورة؟'
                : 'لماذا لم يعجبك الإعلان؟';
        }

        const txt = document.getElementById('feedbackText');

        if (txt) txt.placeholder = 'أكتب ملاحظتك';
    }
}

function closeFeedback() {
    const m = document.getElementById('feedbackBox');

    if (m) m.classList.remove('show');
}

function submitFeedback() {
    const note = document.getElementById('feedbackText')?.value.trim() || '';

    if (!note) {
        showToast('يرجى كتابة ملاحظتك أولاً');
        return;
    }

    const ad = document.getElementById('adResultText')?.textContent ||
        document.getElementById('detailText')?.textContent ||
        'صورة';

    const product = document.getElementById('product')?.value || '';

    const body = `ملاحظة جديدة

ملاحظة:
${note}

المنتج: ${product}

النص/الصورة:
${ad}`;

    apiFetch(API_BASE + '/api/feedback', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + getToken()
        },
        body: JSON.stringify({
            note,
            ad,
            product,
            type: 'ad_dislike'
        })
    }).catch(() => {});

    window.open(
        `mailto:mohelnaji0@gmail.com?subject=${encodeURIComponent('ملاحظة - إعلان لم يعجب العميل')}&body=${encodeURIComponent(body)}`,
        '_blank'
    );

    closeFeedback();

    const fb = document.getElementById('feedbackText');

    if (fb) fb.value = '';
}

// ================= Bauval والتنبيهات =================

function showSocialBarForce(label) {
    try {
        if (document.getElementById('bauval-script')) return;

        const s = document.createElement('script');

        s.id = 'bauval-script';
        s.src = 'https://bauval.org/script.js';
        s.async = true;

        document.head.appendChild(s);

    } catch (e) {}
}

window.showConfirmBox = function(msg) {
    return new Promise(function(resolve) {
        var box = document.getElementById('customConfirmBox');

        if (!box) {
            if (confirm(msg)) resolve(true);
            else resolve(false);

            return;
        }

        document.getElementById('customConfirmText').textContent = msg;

        document.getElementById('customPromptInput').style.display = 'none';

        box.style.display = 'flex';

        document.getElementById('customConfirmYes').onclick = function() {
            box.style.display = 'none';
            resolve(true);
        };

        document.getElementById('customConfirmNo').onclick = function() {
            box.style.display = 'none';
            resolve(false);
        };
    });
};

// ================= تهيئة النظام =================

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('adForm');

    if (form) {
        form.addEventListener('submit', submitCreate);
    }

    const heroInput = document.getElementById('heroProduct');

    if (heroInput) {
        heroInput.addEventListener('input', () => {
            const p = document.getElementById('product');

            if (p) p.value = heroInput.value;
        });
    }

    document.querySelectorAll('.modal').forEach(m => {
        m.addEventListener('click', (e) => {
            if (e.target === m) {
                if (m.id === 'loginModal') closeLoginModal();
                if (m.id === 'feedbackBox') closeFeedback();
                if (m.id === 'offerModal') closeOfferModal();
                if (m.id === 'aiEditModal') closeAIEditModal();
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const fs = document.getElementById('fullscreenView');

            if (fs && fs.style.display === 'flex') return;

            toggleMenuOff();
            closeLoginModal();
            closeFeedback();
            closeOfferModal();
            closeAIEditModal();
        }
    });

    document.querySelectorAll('#adForm input, #adForm select, #adForm textarea').forEach(el => {
        el.addEventListener('input', () => {
            el.classList.remove('field-error');

            const next = el.nextElementSibling;

            if (next && next.classList.contains('field-error-msg')) {
                next.remove();
            }
        });
    });

    getDeviceId();

    applyRewardFromURL();

    updateDrawerUI();
    updateCreditsUI();
    updateHomeUI();

    const params = new URLSearchParams(location.search);

    const _hasAction =
        params.has('create') ||
        params.has('myads') ||
        params.has('offer') ||
        params.has('login') ||
        params.has('account');

    const t = getToken();

    if (params.has('create') && t) {
        setTimeout(() => goCreateAd(), 400);
    }

    if (params.has('myads') && t) {
        setTimeout(() => goMyAds(), 400);
    }

    if (params.has('offer') && t) {
        setTimeout(() => openOfferModal(), 400);
    }

    if (t && !_hasAction) {
        const _savedLogin = getFromDevice('login', null);
        const _savedProfile = getFromDevice('profile', null);

        if (_savedLogin || _savedProfile) {
            showView('home');
            updateHomeUI();
        }
    }

    const mainBody = document.getElementById('mainBody');

    if (mainBody) {
        mainBody.style.visibility = 'visible';
    }

    autoLogin().then(loggedIn => {
        if (loggedIn && !_hasAction) {
            showView('home');
            updateHomeUI();
        }
    }).catch(() => {});

    if (getToken()) {
        loadServerAds().catch(() => {});
        updateQuotaUI().catch(() => {});
        syncServerCredits().catch(() => {});
    }
});

window.addEventListener('load', () => {
    updateCreditsUI();

    setTimeout(() => {
        if (typeof showSocialBarForce === 'function') {
            showSocialBarForce('دخول الموقع - بعد 3 ثواني');
        }
    }, 3000);
});
