/* KREON — Smart Tech Solutions | Complete Dynamic Website Engine (v1) */
(function () {
  'use strict';

  var CMS_STORAGE_KEY = 'kreon_cms_data_v1';
  var DEFAULT_CMS = {"updatedAt": 0, "brand": {"name": "KREON", "hindiName": "(क्रियॉन)", "tagline": "SMART TECH SOLUTIONS", "logo": "", "parentUnit": "AKS TECHNOLOGY", "parentVenture": "An AKS EMPIRE Venture", "heroBadge": "AKS TECHNOLOGY • A Venture of AKS EMPIRE", "heroTitleEn1": "Custom Websites & Mobile Apps", "heroTitleEnHighlight": "Built for Growth", "heroDescEn": "Launch a blazing-fast Website or Android/iOS Mobile App tailored for your business. Experience our quality first with a 100% Risk-Free Demo before paying a single rupee.", "heroTitleHi1": "अपने बिज़नेस के लिए", "heroTitleHiHighlight": "कस्टम वेबसाइट और मोबाइल ऐप", "heroDescHi": "अपनी दुकान, स्टार्टअप या कंपनी के लिए तेज़ और मॉडर्न वेबसाइट या Android/iOS मोबाइल ऐप लॉन्च करें। पेमेंट से पहले 100% फ्री डेमो देखें।", "heroStats": [{"value": "100%", "label": "Mobile Responsive", "color": "cyan"}, {"value": "Fast", "label": "On-Time Delivery", "color": "indigo"}, {"value": "Free", "label": "Demo Included", "color": "sky"}], "techStack": [{"label": "⚡ Flutter", "color": "cyan"}, {"label": "🌐 React & Next.js", "color": "indigo"}, {"label": "📱 Android & iOS", "color": "sky"}, {"label": "💳 Razorpay & UPI", "color": "emerald"}, {"label": "🔒 SSL Cloud Hosting", "color": "slate"}]}, "menu": [{"label": "Services", "labelHi": "सेवाएं", "href": "#services", "visible": true}, {"label": "Live Demos", "labelHi": "लाइव डेमो", "href": "#demos", "visible": true}, {"label": "Estimator", "labelHi": "बजट कैलकुलेटर", "href": "#estimator", "visible": true}, {"label": "Portfolio", "labelHi": "पोर्टफोलियो", "href": "#portfolio", "visible": true}, {"label": "FAQ", "labelHi": "सवाल-जवाब", "href": "#faq", "visible": true}, {"label": "Free Demo", "labelHi": "फ्री डेमो", "href": "#free-demo", "visible": true}], "services": [{"id": "web", "title": "Website Creation", "description": "Fast, responsive websites engineered to establish trust and turn visitors into daily customers.", "features": ["Business & Corporate Websites", "E-Commerce Stores with UPI / Razorpay", "Coaching, Clinic & Portfolio Portals", "Technical SEO & Speed Optimization"], "ctaText": "Request Website Free Demo →", "serviceValue": "Website Creation", "brief": "I want a Free Demo for Website Creation (Business / E-Commerce / Portal).", "accent": "cyan", "icon": "web", "featured": false, "badge": "", "image": ""}, {"id": "app", "title": "App Development", "description": "Native-feel Android & iOS mobile applications with intuitive UI and complete admin control.", "features": ["Android & iOS Mobile Apps (Flutter)", "Customer Ordering & Booking Apps", "Admin Panel & Push Notifications", "Google Play Store Publishing Support"], "ctaText": "Request App Free Demo →", "serviceValue": "App Development", "brief": "I want a Free Demo for Android/iOS App Development.", "accent": "indigo", "icon": "app", "featured": true, "badge": "Most Requested", "image": ""}, {"id": "auto", "title": "Smart Tech & Automation", "description": "Complete digital infrastructure, automation, and reliable support under AKS Technology.", "features": ["WhatsApp Business Integration & Alerts", "Custom Domain, SSL & Cloud Hosting", "UI/UX Modernization & Speed Upgrade", "Dedicated Tech Expert Support"], "ctaText": "Request Automation Demo →", "serviceValue": "Both (Website + App)", "brief": "I want a Free Demo for Smart Tech & Automation + Website/App setup.", "accent": "blue", "icon": "bolt", "featured": false, "badge": "", "image": ""}], "demos": [{"id": "business", "tabLabel": "Business Website", "badge": "Business & Corporate Website", "title": "High-Converting Brand & Lead Website", "desc": "Designed for agencies, clinics, coaching institutes, and local enterprises to build instant credibility and capture daily inquiries.", "serviceValue": "Website Creation", "brief": "I want a Free Demo similar to the Business Website showcase.", "features": ["Custom Hero, Services & Portfolio Sections", "Instant WhatsApp Lead Capture & Google Maps", "Ultra-Fast Loading & On-Page SEO Setup", "100% Mobile, Tablet & Desktop Responsive"], "mockupType": "business", "image": "", "liveUrl": ""}, {"id": "ecommerce", "tabLabel": "E-Commerce Store", "badge": "E-Commerce Online Store", "title": "Complete Online Store With UPI & Cart", "desc": "Sell your products 24/7 across India with a sleek storefront, category filters, WhatsApp order notifications, and instant UPI checkout.", "serviceValue": "E-Commerce Store", "brief": "I want a Free Demo similar to the E-Commerce Store showcase.", "features": ["Product Catalog, Categories & Smart Search", "Shopping Cart & Razorpay / UPI Checkout", "Easy Admin Panel to Add/Edit Products", "Order Tracking & WhatsApp Invoice Alerts"], "mockupType": "ecommerce", "image": "", "liveUrl": ""}, {"id": "app", "tabLabel": "Service & Booking App", "badge": "Android & iOS Mobile App", "title": "Service, Delivery & Booking Mobile App", "desc": "Put your business directly in your customers’ pockets with real-time bookings, push notifications, and a powerful admin dashboard.", "serviceValue": "App Development", "brief": "I want a Free Demo similar to the Service & Booking App showcase.", "features": ["Native-Feel Flutter Cross-Platform Performance", "Live Booking Slots & Real-Time Status Updates", "Push Notifications for Offers & Orders", "Google Play Store & App Store Publishing"], "mockupType": "app", "image": "", "liveUrl": ""}], "packages": [{"id": "starter", "name": "Starter Business Website", "price": 4999, "suffix": "onwards", "description": "Ideal for shops, clinics, coaching centers, agencies & startups.", "features": ["Up to 5 Mobile-Responsive Pages", "Direct WhatsApp & Call Buttons", "Basic Google SEO & Maps Integration", "Free Demo Before Payment"], "serviceValue": "Website Creation", "featured": false, "badge": "", "accent": "cyan"}, {"id": "ecom", "name": "E-Commerce Pro", "price": 11999, "suffix": "onwards", "description": "Complete online store with product catalog, cart & UPI payments.", "features": ["Unlimited Products & Categories", "Razorpay / UPI / GPay / PhonePe", "Easy Admin Panel & Order Alerts", "Free Demo Before Payment"], "serviceValue": "E-Commerce Store", "featured": true, "badge": "Best Seller", "accent": "indigo"}, {"id": "mobileapp", "name": "Custom Android / iOS App", "price": 19999, "suffix": "onwards", "description": "For delivery apps, coaching apps, service booking & brands.", "features": ["Flutter Cross-Platform Performance", "Admin Dashboard & Push Alerts", "Google Play Store Publishing Support", "Free App Prototype Demo Included"], "serviceValue": "App Development", "featured": false, "badge": "", "accent": "sky"}], "calculator": {"types": [{"name": "Business Website", "price": 4999, "days": 5, "serviceOption": "Website Creation"}, {"name": "E-Commerce Website", "price": 11999, "days": 10, "serviceOption": "E-Commerce Store"}, {"name": "Mobile App (Android/iOS)", "price": 19999, "days": 18, "serviceOption": "App Development"}, {"name": "Website + App Combo", "price": 24999, "days": 22, "serviceOption": "Both (Website + App)"}], "addons": [{"name": "UPI / Razorpay Payment", "price": 2000, "days": 2}, {"name": "Admin Dashboard", "price": 3500, "days": 4}, {"name": "WhatsApp Automation", "price": 1500, "days": 1}, {"name": "Play Store Launch", "price": 2500, "days": 3}]}, "portfolio": [{"category": "Mobile App", "metric": "4.9★ Rated", "title": "EduSpark Coaching App", "description": "Complete Android learning platform with live classes, PDF notes, online test series, and instant UPI fee collection for 2,500+ students.", "tags": ["Flutter", "Admin Panel", "Razorpay UPI"], "accent": "cyan", "image": "", "link": ""}, {"category": "E-Commerce Store", "metric": "+210% Orders", "title": "Vindhya Fresh Mart", "description": "Hyperlocal grocery & daily essentials web store with WhatsApp instant order alerts, delivery time slots, and 1-tap UPI checkout.", "tags": ["Next.js Store", "WhatsApp Alerts", "SEO Ready"], "accent": "indigo", "image": "", "link": ""}, {"category": "Healthcare Portal", "metric": "3x Bookings", "title": "CarePlus Clinic", "description": "High-speed multi-specialty healthcare website with doctor schedules, online appointment booking, and automated WhatsApp reminders.", "tags": ["Booking Portal", "99 Speed Score", "Google Maps"], "accent": "sky", "image": "", "link": ""}], "reviews": [{"name": "Ankit Tiwari", "role": "Director, Bright Future Academy", "stars": 5, "quote": "Pehle KREON team ne humare institute ke liye Free Demo dikhaya, design itna pasand aaya ki turant app launch karwa liya. Support bahut fast hai!"}, {"name": "Priya Verma", "role": "Founder, Ethnic Trends India", "stars": 5, "quote": "AKS Technology delivered our e-commerce store ahead of schedule with seamless UPI & WhatsApp alerts. Truly a premium team under AKS EMPIRE."}, {"name": "Dr. R. K. Mishra", "role": "CarePlus Dental & Health", "stars": 5, "quote": "Transparent INR pricing and zero hidden charges. Our clinic appointments doubled within the very first month of going live."}], "faqs": [{"q": "1. How does the 100% Free Demo process work?", "a": "Simply share your business name and requirements. Our team builds a customized working preview (homepage or app prototype) tailored to your brand at zero cost. You only pay when you approve the demo and decide to go live."}, {"q": "2. Do you handle Domain, Cloud Hosting, SSL & Play Store setup?", "a": "Yes! We provide complete end-to-end deployment including custom domain registration, high-speed cloud hosting, free SSL security certificate, and Google Play Store publishing assistance."}, {"q": "3. What are the payment milestones?", "a": "₹0 upfront for the initial Free Demo. Once you approve the demo, 50% is paid to start full development, and the remaining 50% is paid only after final testing and launch approval."}, {"q": "4. What is the typical delivery timeline?", "a": "A Starter Business Website is delivered in 4–7 days, E-Commerce Stores take 7–12 days, and Custom Android/iOS Mobile Apps are delivered in 15–22 days."}], "units": [{"name": "SOLVIA • AKS ENTERPRISES", "link": "https://aksempires.github.io/Solvia/"}, {"name": "ARTHAM • AKS FINANCIAL SERVICES", "link": "https://aksempires.github.io/Artham/"}, {"name": "ROOMZY • AKS HOME CONNECT", "link": "https://aksempires.github.io/Roomzy/"}, {"name": "SAFAR • AKS LIFESTYLE & SERVICES", "link": "https://aksempires.github.io/Safar/"}, {"name": "HOMECRAFT • AKS LIFESTYLE & SERVICES", "link": "https://aksempires.github.io/Homecraft/"}], "contact": {"callPhone": "+91 78048 72610", "whatsapp": "919630115035", "office": "Govindgarh, Rewa (M.P.), India", "locationPill": "Govindgarh, Rewa (M.P.)", "domainText": "aksempire.com", "domainUrl": "https://aksempire.com", "footerAbout": "Engineering high-converting Websites, Android/iOS Mobile Apps, and Smart Business Automation across India with a 100% Free Demo guarantee.", "footerCopyright": "KREON — AKS TECHNOLOGY • A Venture of AKS EMPIRE. All rights reserved."}};

  var KREON_SVG = '<svg class="h-full w-full" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
    + '<path d="M8 6H13.5V30H8V6Z" fill="#F8FAFC"/>'
    + '<path d="M14.5 17.5L24.5 6H30.5L19.5 18.5L14.5 17.5Z" fill="#06B6D4"/>'
    + '<path d="M15.5 18.5L20 17.5L30.5 30H24L15.5 18.5Z" fill="#4F46E5"/>'
    + '<rect x="25.5" y="15.5" width="4" height="4" transform="rotate(45 25.5 15.5)" fill="#38BDF8"/>'
    + '</svg>';

  var cms = JSON.parse(JSON.stringify(DEFAULT_CMS));
  var currentLang = 'en';
  var activeDemoId = '';
  var selectedCalcIdx = 0;
  var reviewSliderState = null;

  var STATIC_I18N = {
    en: {
      nav_cta: 'Free Demo',
      hero_cta_primary: 'Book Your Free Demo →',
      hero_cta_secondary: 'Estimate Cost (₹)',
      tech_strip_label: 'Powered By Modern Tech Stack',
      services_eyebrow: 'Our Core Services',
      services_title: 'Smart Digital Solutions Built for Modern Businesses',
      services_desc: 'From high-converting websites to custom mobile apps and WhatsApp automation, KREON powers your digital transformation with zero upfront risk.',
      calc_eyebrow: 'Transparent INR Pricing &amp; Estimator',
      calc_title: 'Clear Packages &amp; Instant Cost Calculator',
      calc_desc: 'Every project starts with a <strong class="text-cyan-300">100% Free Demo</strong> before any payment. Check our starting tiers or customize your own estimate below.',
      port_eyebrow: 'Portfolio &amp; Client Reviews',
      port_title: 'Trusted by Growing Brands &amp; Businesses',
      faq_eyebrow: 'Got Questions?',
      faq_title: 'Frequently Asked Questions'
    },
    hi: {
      nav_cta: 'फ्री डेमो',
      hero_cta_primary: 'फ्री डेमो बुक करें →',
      hero_cta_secondary: 'बजट चेक करें (₹)',
      tech_strip_label: 'आधुनिक टेक्नोलॉजी से निर्मित',
      services_eyebrow: 'हमारी मुख्य सेवाएं',
      services_title: 'मॉडर्न बिज़नेस के लिए स्मार्ट डिजिटल समाधान',
      services_desc: 'KREON आपके बिज़नेस के लिए हाई-क्वालिटी वेबसाइट, ई-कॉमर्स स्टोर, मोबाइल ऐप और WhatsApp ऑटोमेशन बनाता है।',
      calc_eyebrow: 'पारदर्शी ₹ प्राइसिंग और कैलकुलेटर',
      calc_title: 'स्पष्ट पैकेज और इंस्टेंट बजट कैलकुलेटर',
      calc_desc: 'हर प्रोजेक्ट की शुरुआत बिना किसी एडवांस के <strong class="text-cyan-300">100% फ्री डेमो</strong> से होती है। नीचे अपना अनुमानित बजट देखें।',
      port_eyebrow: 'पोर्टफोलियो और क्लाइंट रिव्यू',
      port_title: 'बढ़ते हुए ब्रांड्स और बिज़नेस का भरोसा',
      faq_eyebrow: 'क्या आपके कोई सवाल हैं?',
      faq_title: 'अक्सर पूछे जाने वाले सवाल (FAQ)'
    }
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function safeUrl(u) {
    var s = String(u || '').trim();
    if (!s) return '#';
    if (/^(https?:\/\/|mailto:|tel:|#|\/|\.|assets\/|data:image\/)/i.test(s)) return s;
    return '#';
  }
  function getWaNum() {
    return String((cms.contact && cms.contact.whatsapp) || '919630115035').replace(/\D/g, '') || '919630115035';
  }
  function getCleanTel() {
    return String((cms.contact && cms.contact.callPhone) || '+91 78048 72610').replace(/[^\d+]/g, '');
  }
  function hasFirebase() {
    var cfg = window.KREON_FIREBASE_CONFIG;
    return !!(cfg && cfg.apiKey && cfg.projectId && typeof firebase !== 'undefined');
  }
  function mergeCms(inc) {
    var base = JSON.parse(JSON.stringify(DEFAULT_CMS));
    if (!inc || typeof inc !== 'object') return base;
    Object.keys(base).forEach(function (k) {
      if (inc[k] !== undefined) {
        if (Array.isArray(base[k])) base[k] = Array.isArray(inc[k]) ? inc[k] : base[k];
        else if (base[k] && typeof base[k] === 'object') base[k] = Object.assign({}, base[k], inc[k]);
        else base[k] = inc[k];
      }
    });
    return base;
  }

  window.__kreonLogoErr = function (img) {
    if (img && img.parentElement) img.parentElement.innerHTML = KREON_SVG;
  };
  function renderLogoHtml() {
    var logo = (cms.brand && cms.brand.logo || '').trim();
    if (logo) {
      return '<img src="' + esc(safeUrl(logo)) + '" alt="KREON Logo" class="h-full w-full object-contain" onerror="window.__kreonLogoErr(this)" />';
    }
    return KREON_SVG;
  }

  function serviceIconSvg(type) {
    if (type === 'app') {
      return '<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>';
    }
    if (type === 'bolt') {
      return '<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>';
    }
    return '<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>';
  }

  function builtInMockup(type, title) {
    if (type === 'ecommerce') {
      return '<div class="rounded-2xl border border-white/10 bg-[#090E1C] p-5 shadow-inner">'
        + '<div class="flex items-center justify-between border-b border-white/10 pb-3"><div class="text-xs font-bold text-indigo-300">KREON STORE</div><div class="rounded-full bg-cyan-500/20 px-2.5 py-0.5 text-[10px] font-semibold text-cyan-300">Cart (2) • ₹1,899</div></div>'
        + '<div class="mt-4 grid grid-cols-2 gap-3">'
        + '<div class="rounded-xl border border-white/10 bg-white/5 p-3"><div class="h-16 rounded-lg bg-gradient-to-br from-indigo-500/30 to-blue-500/20 flex items-center justify-center text-xs font-bold text-white">Smart Watch</div><div class="mt-2 flex items-center justify-between"><span class="text-xs font-bold text-white">₹1,299</span><span class="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] text-emerald-300">+ Add</span></div></div>'
        + '<div class="rounded-xl border border-white/10 bg-white/5 p-3"><div class="h-16 rounded-lg bg-gradient-to-br from-cyan-500/30 to-teal-500/20 flex items-center justify-center text-xs font-bold text-white">Wireless Buds</div><div class="mt-2 flex items-center justify-between"><span class="text-xs font-bold text-white">₹599</span><span class="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] text-emerald-300">+ Add</span></div></div>'
        + '</div><div class="mt-3 rounded-xl bg-cyan-500/15 border border-cyan-400/20 p-2.5 text-center text-[11px] font-semibold text-cyan-300">Instant UPI / PhonePe / GPay Checkout Ready</div></div>';
    }
    if (type === 'app') {
      return '<div class="mx-auto max-w-[260px] rounded-[26px] border-2 border-slate-700 bg-[#090E1C] p-4 shadow-xl">'
        + '<div class="mx-auto mb-3 h-1.5 w-14 rounded-full bg-slate-800"></div><div class="text-xs font-bold text-white">QuickBook Mobile App</div>'
        + '<div class="mt-2 rounded-xl bg-gradient-to-r from-[#4F46E5]/30 to-[#06B6D4]/30 border border-cyan-400/30 p-3"><div class="text-[10px] text-cyan-300 font-semibold">Next Available Slot</div><div class="text-sm font-bold text-white mt-0.5">Today, 4:30 PM</div><div class="mt-2 rounded-lg bg-[#06B6D4] py-1 text-center text-[10px] font-bold text-slate-950">Confirm Booking</div></div>'
        + '<div class="mt-3 space-y-2"><div class="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-[10px]"><span class="text-slate-300">Home Service</span><span class="font-bold text-cyan-400">₹299</span></div>'
        + '<div class="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-[10px]"><span class="text-slate-300">Express Delivery</span><span class="font-bold text-emerald-400">Active</span></div></div></div>';
    }
    return '<div class="rounded-2xl border border-white/10 bg-[#090E1C] p-5 shadow-inner">'
      + '<div class="flex items-center justify-between border-b border-white/10 pb-3"><div class="text-xs font-bold text-[#06B6D4]">' + esc(title || 'KREON CORPORATE') + '</div><div class="flex gap-2 text-[10px] text-slate-400"><span>About</span><span>Services</span><span class="rounded bg-cyan-500/20 px-2 py-0.5 text-cyan-300">Contact</span></div></div>'
      + '<div class="mt-4 rounded-xl bg-gradient-to-r from-indigo-900/60 to-cyan-900/40 p-4 border border-white/10"><div class="text-[10px] uppercase tracking-wider text-cyan-300">Verified Industry Leaders</div><div class="mt-1 text-base font-bold text-white">Scale Your Business With Smart Tech</div><div class="mt-3 flex gap-2"><span class="rounded-lg bg-[#06B6D4] px-3 py-1 text-[10px] font-bold text-slate-950">Book Free Demo</span><span class="rounded-lg border border-white/15 px-3 py-1 text-[10px] text-white">Our Work</span></div></div>'
      + '<div class="mt-3 grid grid-cols-3 gap-2 text-center"><div class="rounded-lg bg-white/5 p-2"><div class="text-xs font-bold text-white">500+</div><div class="text-[9px] text-slate-400">Clients</div></div><div class="rounded-lg bg-white/5 p-2"><div class="text-xs font-bold text-cyan-400">4.9★</div><div class="text-[9px] text-slate-400">Rating</div></div><div class="rounded-lg bg-white/5 p-2"><div class="text-xs font-bold text-emerald-400">24/7</div><div class="text-[9px] text-slate-400">Support</div></div></div></div>';
  }

  /* =========================================================================
     AUTO-SLIDING CLIENT REVIEWS CAROUSEL
     ========================================================================= */
  function stopReviewsSlider() {
    if (reviewSliderState && reviewSliderState.raf) cancelAnimationFrame(reviewSliderState.raf);
    reviewSliderState = null;
  }

  function startReviewsSlider() {
    stopReviewsSlider();
    var box = document.getElementById('reviewsSlider');
    var track = document.getElementById('reviewsTrack');
    if (!box || !track || track.children.length < 2) return;

    var orig = track.innerHTML;
    track.innerHTML = orig + orig;

    var st = { paused: false, timer: null, raf: null, pos: 0 };
    function pause() { st.paused = true; clearTimeout(st.timer); }
    function resumeLater() {
      clearTimeout(st.timer);
      st.timer = setTimeout(function () { st.pos = box.scrollLeft; st.paused = false; }, 2200);
    }

    box.addEventListener('touchstart', pause, { passive: true });
    box.addEventListener('touchend', resumeLater, { passive: true });
    box.addEventListener('pointerdown', pause);
    box.addEventListener('pointerup', resumeLater);
    box.addEventListener('mouseenter', pause);
    box.addEventListener('mouseleave', resumeLater);

    function step() {
      if (!st.paused) {
        var half = track.scrollWidth / 2;
        if (half > 0) {
          st.pos += 0.46;
          if (st.pos >= half) st.pos = 0;
          box.scrollLeft = st.pos;
        }
      }
      st.raf = requestAnimationFrame(step);
    }
    st.raf = requestAnimationFrame(step);
    reviewSliderState = st;
  }

  /* =========================================================================
     DYNAMIC RENDERERS
     ========================================================================= */
  function renderBrandAndNav() {
    var b = cms.brand || {};
    var c = cms.contact || {};
    var tel = getCleanTel();
    var waNum = getWaNum();
    var waHelp = 'https://wa.me/' + waNum + '?text=' + encodeURIComponent('Hello ' + (b.name || 'KREON') + ' (' + (b.parentUnit || 'AKS Technology') + ')! I would like to request a Free Demo for my business.');

    document.getElementById('topParentUnit').textContent = b.parentUnit || 'AKS TECHNOLOGY';
    document.getElementById('topParentVenture').textContent = b.parentVenture || 'An AKS EMPIRE Venture';
    document.getElementById('topCallLink').href = 'tel:' + tel;
    document.getElementById('topPhoneText').textContent = c.callPhone || '+91 78048 72610';

    var logoHtml = renderLogoHtml();
    document.getElementById('headerLogoSlot').innerHTML = logoHtml;
    document.getElementById('showcaseLogoSlot').innerHTML = logoHtml;
    document.getElementById('footerLogoSlot').innerHTML = logoHtml;

    document.getElementById('headerBrandName').textContent = b.name || 'KREON';
    document.getElementById('headerTagline').textContent = b.tagline || 'SMART TECH SOLUTIONS';
    document.getElementById('showcaseBrandName').textContent = b.name || 'KREON';
    document.getElementById('showcaseTagline').textContent = b.tagline || 'SMART TECH SOLUTIONS';
    document.getElementById('showcaseLocationPill').textContent = c.locationPill || 'Govindgarh, Rewa (M.P.)';
    document.getElementById('heroBadge').textContent = b.heroBadge || 'AKS TECHNOLOGY • A Venture of AKS EMPIRE';

    /* Dynamic Menu */
    var visMenu = (cms.menu || []).filter(function (m) { return m.visible !== false && m.label; });
    document.getElementById('desktopNav').innerHTML = visMenu.map(function (m) {
      var lbl = currentLang === 'hi' && m.labelHi ? m.labelHi : m.label;
      var ext = /^https?:\/\//i.test(m.href || '') ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + esc(safeUrl(m.href)) + '"' + ext + ' class="text-sm font-semibold text-slate-600 transition hover:text-[#4F46E5]">' + esc(lbl) + '</a>';
    }).join('');
    document.getElementById('mobileNavLinks').innerHTML = visMenu.map(function (m) {
      var lbl = currentLang === 'hi' && m.labelHi ? m.labelHi : m.label;
      var ext = /^https?:\/\//i.test(m.href || '') ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + esc(safeUrl(m.href)) + '"' + ext + ' class="mobile-nav-link rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100">' + esc(lbl) + '</a>';
    }).join('');
    document.getElementById('footerQuickLinks').innerHTML = visMenu.map(function (m) {
      return '<li><a href="' + esc(safeUrl(m.href)) + '" class="hover:text-cyan-400">' + esc(m.label) + '</a></li>';
    }).join('');

    /* Hero Stats & Tech Stack */
    var statColorMap = { cyan: 'text-[#06B6D4]', indigo: 'text-indigo-400', sky: 'text-sky-400', emerald: 'text-emerald-400' };
    document.getElementById('heroStatsGrid').innerHTML = (b.heroStats || []).map(function (st) {
      return '<div class="min-w-0"><div class="font-display text-lg font-extrabold ' + (statColorMap[st.color] || 'text-[#06B6D4]') + ' sm:text-2xl">' + esc(st.value) + '</div>'
        + '<div class="mt-0.5 text-[11px] sm:text-xs text-slate-400">' + esc(st.label) + '</div></div>';
    }).join('');

    var stackClsMap = {
      cyan: 'border-cyan-400/20 bg-cyan-500/10 text-cyan-300',
      indigo: 'border-indigo-400/20 bg-indigo-500/10 text-indigo-300',
      sky: 'border-sky-400/20 bg-sky-500/10 text-sky-300',
      emerald: 'border-emerald-400/20 bg-emerald-500/10 text-emerald-300',
      slate: 'border-white/10 bg-white/5 text-slate-200'
    };
    document.getElementById('techStackWrap').innerHTML = (b.techStack || []).map(function (t) {
      return '<span class="rounded-xl border px-3 py-1.5 text-xs font-semibold ' + (stackClsMap[t.color] || stackClsMap.cyan) + '">' + esc(t.label) + '</span>';
    }).join('');

    /* Help Desk & Footer */
    document.getElementById('deskCallBtn').href = 'tel:' + tel;
    document.getElementById('deskWaBtn').href = waHelp;
    document.getElementById('deskPhoneLink').href = 'tel:' + tel;
    document.getElementById('deskPhoneLink').textContent = c.callPhone || '+91 78048 72610';
    document.getElementById('deskDomainLink').href = safeUrl(c.domainUrl || 'https://aksempire.com');
    document.getElementById('deskDomainLink').textContent = c.domainText || 'aksempire.com';
    document.getElementById('deskOfficeText').textContent = c.office || 'Govindgarh, Rewa (M.P.), India';

    document.getElementById('footerBrandName').textContent = b.name || 'KREON';
    document.getElementById('footerHindiName').textContent = b.hindiName || '(क्रियॉन)';
    document.getElementById('footerTagline').textContent = b.tagline || 'SMART TECH SOLUTIONS';
    document.getElementById('footerParentLine').textContent = (b.parentUnit || 'AKS TECHNOLOGY') + ' • ' + (b.parentVenture || 'A Venture of AKS EMPIRE');
    document.getElementById('footerAbout').textContent = c.footerAbout || '';
    document.getElementById('footerPhoneLink').href = 'tel:' + tel;
    document.getElementById('footerPhoneLink').textContent = c.callPhone || '+91 78048 72610';
    document.getElementById('footerDomainLink').href = safeUrl(c.domainUrl || 'https://aksempire.com');
    document.getElementById('footerDomainLink').textContent = c.domainText || 'aksempire.com';
    document.getElementById('footerOfficeText').textContent = c.office || 'Govindgarh, Rewa (M.P.), India';
    document.getElementById('footerCopyright').textContent = c.footerCopyright || 'KREON — AKS TECHNOLOGY • A Venture of AKS EMPIRE. All rights reserved.';
    document.getElementById('footerBottomRight').textContent = (c.locationPill || 'Govindgarh, Rewa (M.P.)') + ' • ' + (c.domainText || 'aksempire.com');
    document.getElementById('floatingWaBtn').href = waHelp;
    document.getElementById('yearSpan').textContent = new Date().getFullYear();

    document.getElementById('footerUnitsList').innerHTML = (cms.units || []).map(function (u) {
      return '<li><a href="' + esc(safeUrl(u.link)) + '" target="_blank" rel="noopener noreferrer" class="text-cyan-400 transition hover:text-cyan-300 hover:underline">' + esc(u.name) + '</a></li>';
    }).join('');
  }

  function renderServices() {
    var grid = document.getElementById('servicesGrid');
    var iconCls = {
      cyan: 'bg-cyan-50 text-[#06B6D4] border-cyan-100',
      indigo: 'bg-indigo-50 text-[#4F46E5] border-indigo-100',
      blue: 'bg-blue-50 text-[#2563EB] border-blue-100'
    };
    var tickCls = { cyan: 'text-[#06B6D4]', indigo: 'text-[#4F46E5]', blue: 'text-[#2563EB]' };

    grid.innerHTML = (cms.services || []).map(function (s, idx) {
      var borderCls = s.featured
        ? 'border-2 border-[#4F46E5] shadow-xl shadow-indigo-950/10'
        : 'border border-slate-200/90 shadow-sm hover:border-[#06B6D4] hover:shadow-xl hover:shadow-cyan-950/5';
      var btnCls = s.featured
        ? 'bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] text-white shadow-lg shadow-indigo-500/25 hover:brightness-110'
        : 'border border-slate-200 bg-slate-900 text-white hover:bg-[#4F46E5]';
      var mediaHtml = s.image
        ? '<div class="mb-4 h-36 w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100"><img src="' + esc(safeUrl(s.image)) + '" alt="' + esc(s.title) + '" class="h-full w-full object-cover" loading="lazy" /></div>'
        : '<div class="flex h-12 w-12 items-center justify-center rounded-2xl border ' + (iconCls[s.accent] || iconCls.cyan) + '">' + serviceIconSvg(s.icon) + '</div>';

      return '<div class="group relative flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 ' + borderCls + '">'
        + (s.badge ? '<div class="absolute -top-3.5 right-6 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] px-3.5 py-1 text-[11px] font-bold text-white shadow">' + esc(s.badge) + '</div>' : '')
        + '<div>' + mediaHtml
        + '<h3 class="mt-5 font-display text-xl font-extrabold text-[#0B1120]">' + esc(s.title) + '</h3>'
        + '<p class="mt-2 text-sm text-slate-600">' + esc(s.description) + '</p>'
        + '<ul class="mt-5 space-y-2.5 text-sm text-slate-700">'
        + (s.features || []).map(function (f) { return '<li class="flex items-start gap-2.5"><span class="font-bold ' + (tickCls[s.accent] || 'text-[#06B6D4]') + '">✓</span><span>' + esc(f) + '</span></li>'; }).join('')
        + '</ul></div>'
        + '<button type="button" data-srv-idx="' + idx + '" class="mt-7 w-full rounded-xl py-3 text-sm font-bold transition ' + btnCls + '">' + esc(s.ctaText || 'Request Free Demo →') + '</button>'
        + '</div>';
    }).join('');
  }

  function renderDemos() {
    var demos = cms.demos || [];
    if (!demos.length) return;
    if (!activeDemoId || !demos.some(function (d) { return d.id === activeDemoId; })) {
      activeDemoId = demos[0].id;
    }

    document.getElementById('demoTabsBar').innerHTML = demos.map(function (d) {
      var act = d.id === activeDemoId;
      return '<button type="button" data-demo-tab="' + esc(d.id) + '" class="rounded-xl px-4 py-2 text-xs transition '
        + (act ? 'bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] font-bold text-white' : 'font-semibold text-slate-300 hover:text-white')
        + '">' + esc(d.tabLabel || d.title) + '</button>';
    }).join('');

    var cur = demos.find(function (d) { return d.id === activeDemoId; }) || demos[0];
    var visualHtml = cur.image
      ? '<div class="overflow-hidden rounded-2xl border border-white/10 bg-[#090E1C] shadow-xl"><img src="' + esc(safeUrl(cur.image)) + '" alt="' + esc(cur.title) + '" class="h-64 sm:h-72 w-full object-cover" loading="lazy" /></div>'
      : builtInMockup(cur.mockupType || 'business', cur.tabLabel);

    document.getElementById('showcaseContent').innerHTML =
      '<div class="min-w-0 lg:col-span-6">' + visualHtml + '</div>'
      + '<div class="min-w-0 lg:col-span-6">'
      + '<span class="inline-block rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-300">' + esc(cur.badge || cur.tabLabel) + '</span>'
      + '<h3 class="mt-3 font-display text-2xl font-bold text-white">' + esc(cur.title) + '</h3>'
      + '<p class="mt-2 text-sm text-slate-300 leading-relaxed">' + esc(cur.desc) + '</p>'
      + '<ul class="mt-5 space-y-2 text-sm text-slate-300">'
      + (cur.features || []).map(function (f) { return '<li class="flex items-start gap-2"><span class="text-[#06B6D4] font-bold">✓</span><span>' + esc(f) + '</span></li>'; }).join('')
      + '</ul>'
      + '<div class="mt-6 flex flex-wrap gap-3">'
      + '<button type="button" data-demo-req="' + esc(cur.id) + '" class="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/20 transition hover:brightness-110"><span>Request Similar Free Demo</span><span>→</span></button>'
      + (cur.liveUrl ? '<a href="' + esc(safeUrl(cur.liveUrl)) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-cyan-300 hover:bg-white/10">Open Live Preview</a>' : '')
      + '</div></div>';
  }

  function renderPackagesAndCalculator() {
    var accMap = { cyan: 'text-cyan-400', indigo: 'text-indigo-400', sky: 'text-sky-400', emerald: 'text-emerald-400' };
    document.getElementById('packagesGrid').innerHTML = (cms.packages || []).map(function (p, idx) {
      var cardExtra = p.featured ? 'relative border-cyan-400/50 shadow-xl shadow-cyan-950/30' : '';
      var btnCls = p.featured
        ? 'bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] text-white shadow-lg shadow-indigo-500/25 hover:brightness-110'
        : 'border border-white/15 bg-white/5 text-white hover:bg-white/10';
      return '<div class="glass-dark flex flex-col justify-between rounded-3xl p-7 ' + cardExtra + '">'
        + (p.badge ? '<div class="absolute -top-3 right-6 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] px-3 py-0.5 text-[11px] font-bold text-white">' + esc(p.badge) + '</div>' : '')
        + '<div><div class="text-xs font-bold uppercase tracking-wider ' + (accMap[p.accent] || 'text-cyan-400') + '">' + esc(p.name) + '</div>'
        + '<div class="mt-3 flex items-baseline gap-1.5"><span class="font-display text-4xl font-extrabold text-white">₹' + Number(p.price || 0).toLocaleString('en-IN') + '</span><span class="text-xs text-slate-400">' + esc(p.suffix || 'onwards') + '</span></div>'
        + '<p class="mt-2 text-xs text-slate-400">' + esc(p.description) + '</p>'
        + '<ul class="mt-6 space-y-2.5 text-sm text-slate-300">'
        + (p.features || []).map(function (f) { return '<li>✓ ' + esc(f) + '</li>'; }).join('')
        + '</ul></div>'
        + '<button type="button" data-pkg-idx="' + idx + '" class="mt-7 w-full rounded-xl py-3 text-sm font-bold transition ' + btnCls + '">Get Free Demo First</button>'
        + '</div>';
    }).join('');

    /* Calculator Types & Add-ons */
    var calc = cms.calculator || { types: [], addons: [] };
    var types = calc.types || [];
    if (selectedCalcIdx >= types.length) selectedCalcIdx = 0;

    document.getElementById('calcTypeGroup').innerHTML = types.map(function (t, i) {
      var act = i === selectedCalcIdx;
      return '<button type="button" data-calc-type="' + i + '" class="text-left rounded-2xl border p-4 transition '
        + (act ? 'border-[#06B6D4] bg-cyan-500/15' : 'border-white/10 bg-white/5 hover:border-white/25') + '">'
        + '<div class="font-bold text-sm text-white">' + esc(t.name) + '</div>'
        + '<div class="text-xs mt-0.5 ' + (act ? 'text-cyan-300' : 'text-slate-400') + '">Starts ₹' + Number(t.price || 0).toLocaleString('en-IN') + ' • ~' + esc(t.days) + ' Days</div>'
        + '</button>';
    }).join('');

    document.getElementById('calcAddonsGroup').innerHTML = (calc.addons || []).map(function (ad, i) {
      return '<label class="flex cursor-pointer items-center justify-between rounded-xl border border-white/10 bg-[#090E1C] p-3.5 hover:border-cyan-400/50">'
        + '<div class="flex items-center gap-2.5"><input type="checkbox" class="calc-addon h-4 w-4 accent-[#06B6D4]" data-addon-idx="' + i + '" />'
        + '<span class="text-xs sm:text-sm text-slate-200">' + esc(ad.name) + '</span></div>'
        + '<span class="text-xs font-bold text-cyan-400">+₹' + Number(ad.price || 0).toLocaleString('en-IN') + '</span></label>';
    }).join('');

    updateEstimate();
  }

  function updateEstimate() {
    var calc = cms.calculator || { types: [], addons: [] };
    var sel = (calc.types || [])[selectedCalcIdx] || { name: 'Business Website', price: 4999, days: 5 };
    var totalMin = Number(sel.price) || 4999;
    var totalDays = Number(sel.days) || 5;
    var items = [sel.name];

    document.querySelectorAll('.calc-addon:checked').forEach(function (cb) {
      var ad = (calc.addons || [])[Number(cb.dataset.addonIdx)];
      if (!ad) return;
      totalMin += Number(ad.price) || 0;
      totalDays += Number(ad.days) || 0;
      items.push(ad.name);
    });

    var totalMax = Math.round((totalMin * 1.24) / 100) * 100 - 1;
    document.getElementById('estPriceDisplay').textContent = '₹' + totalMin.toLocaleString('en-IN') + ' – ₹' + totalMax.toLocaleString('en-IN');
    document.getElementById('estDaysDisplay').textContent = '~' + totalDays + ' – ' + (totalDays + 3) + ' Days';
    document.getElementById('estSummaryList').innerHTML = items.map(function (it) { return '<li>✓ ' + esc(it) + '</li>'; }).join('');
  }

  function renderPortfolioReviewsFaqs() {
    var badgeCls = { cyan: 'bg-cyan-500/15 text-cyan-300', indigo: 'bg-indigo-500/15 text-indigo-300', sky: 'bg-sky-500/15 text-sky-300', emerald: 'bg-emerald-500/15 text-emerald-300' };
    document.getElementById('portfolioGrid').innerHTML = (cms.portfolio || []).map(function (pr) {
      var imgHtml = pr.image
        ? '<div class="mb-4 h-40 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#090E1C]"><img src="' + esc(safeUrl(pr.image)) + '" alt="' + esc(pr.title) + '" class="h-full w-full object-cover" loading="lazy" /></div>'
        : '';
      return '<div class="glass-dark rounded-3xl p-6 flex flex-col justify-between transition hover:border-cyan-400/40">'
        + '<div>' + imgHtml
        + '<div class="flex items-center justify-between gap-2"><span class="rounded-full px-3 py-1 text-[11px] font-bold ' + (badgeCls[pr.accent] || badgeCls.cyan) + '">' + esc(pr.category) + '</span>'
        + '<span class="text-xs font-bold text-emerald-400">' + esc(pr.metric) + '</span></div>'
        + '<h3 class="mt-4 font-display text-lg font-bold text-white">' + esc(pr.title) + '</h3>'
        + '<p class="mt-2 text-xs leading-relaxed text-slate-400">' + esc(pr.description) + '</p></div>'
        + '<div class="mt-5 flex items-center justify-between gap-2 flex-wrap border-t border-white/10 pt-4">'
        + '<div class="flex flex-wrap gap-1.5 text-[10px] font-semibold text-slate-300">'
        + (pr.tags || []).map(function (t) { return '<span class="rounded-lg bg-white/5 px-2.5 py-1">' + esc(t) + '</span>'; }).join('')
        + '</div>'
        + (pr.link ? '<a href="' + esc(safeUrl(pr.link)) + '" target="_blank" rel="noopener noreferrer" class="text-xs font-bold text-cyan-400 hover:underline">Live View →</a>' : '')
        + '</div></div>';
    }).join('');

    /* Reviews Auto-Slider */
    document.getElementById('reviewsTrack').innerHTML = (cms.reviews || []).map(function (rv) {
      var st = '';
      for (var i = 0; i < (Number(rv.stars) || 5); i++) st += '★';
      return '<div class="review-slide-card rounded-2xl border border-white/10 bg-[#0B1120] p-5">'
        + '<div class="text-cyan-400 text-sm">' + st + '</div>'
        + '<p class="mt-2.5 text-xs leading-relaxed text-slate-300">"' + esc(rv.quote) + '"</p>'
        + '<div class="mt-4 text-xs font-bold text-white">' + esc(rv.name) + '</div>'
        + '<div class="text-[11px] text-slate-400">' + esc(rv.role) + '</div></div>';
    }).join('');
    startReviewsSlider();

    /* FAQs */
    document.getElementById('faqList').innerHTML = (cms.faqs || []).map(function (fq) {
      return '<div class="glass-dark rounded-2xl overflow-hidden">'
        + '<button type="button" class="faq-btn flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-white hover:bg-white/5">'
        + '<span>' + esc(fq.q) + '</span><span class="faq-icon shrink-0 text-cyan-400 text-lg font-bold">+</span></button>'
        + '<div class="faq-body hidden border-t border-white/10 px-5 py-4 text-xs sm:text-sm leading-relaxed text-slate-300">' + esc(fq.a) + '</div></div>';
    }).join('');
  }

  function applyLanguage() {
    var b = cms.brand || {};
    var dict = STATIC_I18N[currentLang] || STATIC_I18N.en;
    document.getElementById('langLabel').textContent = currentLang === 'en' ? 'हिंदी' : 'English';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (dict[k]) el.innerHTML = dict[k];
    });
    if (currentLang === 'hi') {
      document.getElementById('heroTitle').innerHTML = esc(b.heroTitleHi1 || 'अपने बिज़नेस के लिए') + ' <span class="text-tech-gradient">' + esc(b.heroTitleHiHighlight || 'कस्टम वेबसाइट और मोबाइल ऐप') + '</span>';
      document.getElementById('heroDesc').textContent = b.heroDescHi || '';
    } else {
      document.getElementById('heroTitle').innerHTML = esc(b.heroTitleEn1 || 'Custom Websites & Mobile Apps') + ' <span class="text-tech-gradient">' + esc(b.heroTitleEnHighlight || 'Built for Growth') + '</span>';
      document.getElementById('heroDesc').textContent = b.heroDescEn || '';
    }
    renderBrandAndNav();
  }

  function renderEverything() {
    applyLanguage();
    renderServices();
    renderDemos();
    renderPackagesAndCalculator();
    renderPortfolioReviewsFaqs();
  }

  function resetDemoForm() {
    document.getElementById('demoConfirmation').classList.add('hidden');
    document.getElementById('demoForm').classList.remove('hidden');
    document.getElementById('formError').classList.add('hidden');
  }

  function prefillDemoForm(serviceVal, briefText) {
    resetDemoForm();
    var sel = document.getElementById('serviceType');
    var req = document.getElementById('requirement');
    if (sel && serviceVal) sel.value = serviceVal;
    if (req) req.value = briefText || '';
    document.getElementById('free-demo').scrollIntoView({ behavior: 'smooth' });
    setTimeout(function () { document.getElementById('fullName').focus(); }, 450);
  }

  /* =========================================================================
     CMS LOADER (localStorage -> kreon-data.json -> Firebase live cloud)
     ========================================================================= */
  function loadCmsData() {
    var localObj = null;
    try {
      var raw = localStorage.getItem(CMS_STORAGE_KEY);
      if (raw) { localObj = mergeCms(JSON.parse(raw)); cms = localObj; }
    } catch (e) {}

    renderEverything();

    if (hasFirebase()) {
      try {
        if (!firebase.apps.length) firebase.initializeApp(window.KREON_FIREBASE_CONFIG);
        firebase.firestore().collection('siteContent').doc('kreon').get().then(function (doc) {
          if (doc.exists) {
            cms = mergeCms(doc.data());
            try { localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(cms)); } catch (e) {}
            renderEverything();
          }
        }).catch(function () {});
      } catch (e) {}
    } else if (typeof fetch === 'function') {
      fetch('kreon-data.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j) return;
          var lts = localObj && localObj.updatedAt ? Number(localObj.updatedAt) : 0;
          var fts = j.updatedAt ? Number(j.updatedAt) : 0;
          if (!localObj || fts >= lts) { cms = mergeCms(j); renderEverything(); }
        }).catch(function () {});
    }
  }

  /* =========================================================================
     EVENT BINDINGS
     ========================================================================= */
  function bindEvents() {
    /* Mobile menu */
    var mBtn = document.getElementById('mobileMenuBtn');
    var mDrawer = document.getElementById('mobileMenu');
    var iO = document.getElementById('menuIconOpen');
    var iC = document.getElementById('menuIconClose');
    mBtn.addEventListener('click', function () {
      var hid = mDrawer.classList.toggle('hidden');
      mBtn.setAttribute('aria-expanded', String(!hid));
      iO.classList.toggle('hidden', !hid);
      iC.classList.toggle('hidden', hid);
    });
    mDrawer.addEventListener('click', function (e) {
      if (e.target.closest('.mobile-nav-link')) {
        mDrawer.classList.add('hidden');
        mBtn.setAttribute('aria-expanded', 'false');
        iO.classList.remove('hidden');
        iC.classList.add('hidden');
      }
    });

    /* Language toggle */
    document.getElementById('langToggleBtn').addEventListener('click', function () {
      currentLang = currentLang === 'en' ? 'hi' : 'en';
      applyLanguage();
    });

    /* Hero Preview Switcher */
    var actTabCls = 'flex-1 sm:flex-none rounded-lg bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] px-3 py-1.5 text-[11px] sm:text-xs font-bold text-white transition';
    var inactTabCls = 'flex-1 sm:flex-none rounded-lg px-3 py-1.5 text-[11px] sm:text-xs font-semibold text-slate-400 transition hover:text-white';
    document.getElementById('heroTabWeb').addEventListener('click', function () {
      document.getElementById('heroPreviewWeb').classList.remove('hidden');
      document.getElementById('heroPreviewApp').classList.add('hidden');
      this.className = actTabCls;
      document.getElementById('heroTabApp').className = inactTabCls;
    });
    document.getElementById('heroTabApp').addEventListener('click', function () {
      document.getElementById('heroPreviewApp').classList.remove('hidden');
      document.getElementById('heroPreviewWeb').classList.add('hidden');
      this.className = actTabCls;
      document.getElementById('heroTabWeb').className = inactTabCls;
    });

    /* Services click */
    document.getElementById('servicesGrid').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-srv-idx]');
      if (!btn) return;
      var s = (cms.services || [])[Number(btn.dataset.srvIdx)];
      if (s) prefillDemoForm(s.serviceValue || 'Website Creation', s.brief || ('Free Demo request for ' + s.title));
    });

    /* Demo Tabs & Request */
    document.getElementById('demoTabsBar').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-demo-tab]');
      if (!btn) return;
      activeDemoId = btn.dataset.demoTab;
      renderDemos();
    });
    document.getElementById('showcaseContent').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-demo-req]');
      if (!btn) return;
      var d = (cms.demos || []).find(function (x) { return x.id === btn.dataset.demoReq; });
      if (d) prefillDemoForm(d.serviceValue || 'Website Creation', d.brief || ('Free Demo similar to ' + d.title));
    });

    /* Packages click */
    document.getElementById('packagesGrid').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-pkg-idx]');
      if (!btn) return;
      var p = (cms.packages || [])[Number(btn.dataset.pkgIdx)];
      if (p) prefillDemoForm(p.serviceValue || 'Website Creation', 'Interested in ' + p.name + ' (₹' + Number(p.price).toLocaleString('en-IN') + ' onwards). Please share a Free Demo.');
    });

    /* Calculator */
    document.getElementById('calcTypeGroup').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-calc-type]');
      if (!btn) return;
      selectedCalcIdx = Number(btn.dataset.calcType);
      renderPackagesAndCalculator();
    });
    document.getElementById('calcAddonsGroup').addEventListener('change', updateEstimate);
    document.getElementById('applyEstimateBtn').addEventListener('click', function () {
      var calc = cms.calculator || { types: [], addons: [] };
      var sel = (calc.types || [])[selectedCalcIdx] || { name: 'Business Website', serviceOption: 'Website Creation' };
      var addons = [];
      document.querySelectorAll('.calc-addon:checked').forEach(function (cb) {
        var ad = (calc.addons || [])[Number(cb.dataset.addonIdx)];
        if (ad) addons.push(ad.name);
      });
      var brief = 'Project: ' + sel.name + (addons.length ? (' + ' + addons.join(', ')) : '')
        + '. Estimated Budget: ' + document.getElementById('estPriceDisplay').textContent
        + ' (' + document.getElementById('estDaysDisplay').textContent + '). Please share a Free Demo.';
      prefillDemoForm(sel.serviceOption || 'Website Creation', brief);
    });

    /* FAQ Accordion */
    document.getElementById('faqList').addEventListener('click', function (e) {
      var btn = e.target.closest('.faq-btn');
      if (!btn) return;
      var body = btn.nextElementSibling;
      var icon = btn.querySelector('.faq-icon');
      var hid = body.classList.toggle('hidden');
      if (icon) icon.textContent = hid ? '+' : '−';
    });

    /* Demo Form Submission */
    document.getElementById('demoForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var fullName = document.getElementById('fullName').value.trim();
      var businessName = document.getElementById('businessName').value.trim();
      var phone = document.getElementById('phone').value.trim();
      var serviceType = document.getElementById('serviceType').value;
      var requirement = document.getElementById('requirement').value.trim();
      var errEl = document.getElementById('formError');

      if (!fullName || !businessName || !phone || !requirement) {
        errEl.textContent = 'Please fill in all required fields to generate your Free Demo request.';
        errEl.classList.remove('hidden');
        return;
      }
      if (phone.replace(/\D/g, '').length < 10) {
        errEl.textContent = 'Please enter a valid 10-digit Phone / WhatsApp number.';
        errEl.classList.remove('hidden');
        return;
      }
      errEl.classList.add('hidden');

      var b = cms.brand || {};
      var waMsg = [
        'Hello ' + (b.name || 'KREON') + ' (' + (b.parentUnit || 'AKS TECHNOLOGY') + ' • ' + (b.parentVenture || 'A Venture of AKS EMPIRE') + ')!',
        '',
        'I would like to request a *100% FREE DEMO*:',
        '• *Name:* ' + fullName,
        '• *Business/Brand:* ' + businessName,
        '• *Phone:* ' + phone,
        '• *Service:* ' + serviceType,
        '• *Requirement:* ' + requirement
      ].join('\n');

      document.getElementById('whatsappPrimaryBtn').href = 'https://wa.me/' + getWaNum() + '?text=' + encodeURIComponent(waMsg);
      document.getElementById('confirmationSummary').innerHTML =
        '<div><strong class="text-white">Name:</strong> ' + esc(fullName) + '</div>'
        + '<div><strong class="text-white">Business:</strong> ' + esc(businessName) + '</div>'
        + '<div><strong class="text-white">Phone:</strong> ' + esc(phone) + '</div>'
        + '<div><strong class="text-white">Service:</strong> ' + esc(serviceType) + '</div>'
        + '<div><strong class="text-white">Requirement:</strong> ' + esc(requirement) + '</div>';

      document.getElementById('demoForm').classList.add('hidden');
      document.getElementById('demoConfirmation').classList.remove('hidden');
    });

    document.getElementById('editDemoBtn').addEventListener('click', resetDemoForm);
  }

  function init() {
    bindEvents();
    loadCmsData();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
