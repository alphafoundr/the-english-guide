/**
 * THE ENGLISH GUIDE — LANDING PAGE SCRIPT
 *
 *   1. Security helpers
 *   2. Dictionary (ar / en) — every visible string lives here
 *   3. Topic content
 *   4. Translation engine
 *   5. Motion (scroll reveals, counters, progress ring)
 *   6. UI controllers
 *
 * Markup contract for translations:
 *   data-i18n="key"                        → text content
 *   data-i18n-html="key"                   → text content containing markup
 *   data-i18n-attr="attr:key;attr2:key2"   → attributes (aria-label, placeholder, alt…)
 */

'use strict';

// Opt in to the reveal animations only once JS is confirmed running, so a
// script failure can never leave the page as a blank white screen.
document.documentElement.classList.add('has-js');

/* ==========================================================================
   1. SECURITY HELPERS
   ========================================================================== */
const Security = {
    sanitizeHTML(str) {
        if (typeof str !== 'string') return '';
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    },

    validatePhone(phone) {
        const digits = String(phone).replace(/[^\d]/g, '');
        return /^[+]?[\d\s\-.()]{8,20}$/.test(String(phone).trim()) &&
               digits.length >= 8 && digits.length <= 15;
    },

    validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email).trim());
    }
};

/* ==========================================================================
   2. DICTIONARY
   ========================================================================== */
const i18n = {
    ar: {
        'meta.title': 'The English Guide — تعلم الإنجليزية بثقة وسهولة',
        'meta.description': 'برنامج محادثة مبسط يساعدك على التحدث بالإنجليزية بثقة، خطوة بخطوة.',

        'nav.home': 'The English Guide — الرئيسية',
        'nav.main': 'التنقل الرئيسي',
        'nav.switchLang': 'تغيير اللغة',
        'nav.openMenu': 'فتح القائمة',
        'nav.closeMenu': 'إغلاق القائمة',
        'nav.why': 'لماذا نحن',
        'nav.how': 'كيف نعمل',
        'nav.topics': 'المواضيع',
        'nav.progress': 'تطورك',
        'nav.pricing': 'الأسعار',
        'nav.safety': 'الأمان',
        'nav.faq': 'الأسئلة الشائعة',

        'cta.short': 'احجز تقييمك المجاني',
        'cta.long': 'احجز حصتك التجريبية',
        'cta.how': 'كيف نعمل؟',

        'hero.badge': 'أول حصة مجانية',
        'hero.title': 'تكلّم الإنجليزية <span>بثقة</span>',
        'hero.lead': 'جلسات محادثة قصيرة تجعلك تتحدث من اليوم الأول.',
        'hero.videoAria': 'مشاهدة الفيديو التعريفي',
        'hero.videoAlt': 'متعلمون في جلسة محادثة',

        'stats.caption1': 'من وقت الحصة أنت من يتحدث',
        'stats.caption2': 'أقصى عدد في المجموعة',
        'stats.caption3': 'تقييم مجاني للمستوى',

        'why.kicker': 'الفرق',
        'why.title': 'سنوات من القواعد، وما زلت لا تتحدث',
        'why.tabOurs': 'معنا',
        'why.tabOld': 'الطريقة التقليدية',
        'why.labelOurs': 'معنا',
        'why.labelOld': 'الطريقة التقليدية',
        'why.ours1': 'تتحدث من الحصة الأولى',
        'why.ours2': 'مواضيع تهمك فعلاً',
        'why.ours3': 'مجموعة صغيرة بلا إحراج',
        'why.ours4': 'تقرير تطور كل أسبوع',
        'why.old1': 'حفظ قواعد للامتحان',
        'why.old2': 'مواضيع بعيدة عن حياتك',
        'why.old3': 'فصل مزدحم وخوف من الخطأ',
        'why.old4': 'لا تعرف أين وصلت',

        'how.kicker': 'كيف نعمل',
        'how.title': 'ثلاث خطوات فقط',
        'how.step1Title': 'تقييم مجاني',
        'how.step1Desc': '15 دقيقة نحدد فيها مستواك وهدفك.',
        'how.step2Title': 'حصتان أسبوعياً',
        'how.step2Desc': 'محادثة مباشرة في مجموعة صغيرة أو فردية.',
        'how.step3Title': 'تقرير أسبوعي',
        'how.step3Desc': 'ترى تطورك بالأرقام، لا بالإحساس.',

        'topics.kicker': 'المحتوى',
        'topics.title': 'تتحدث عمّا يهمك',
        'topics.sampleLabel': 'مثال على سؤال الحصة',

        'report.kicker': 'تطورك',
        'report.title': 'تقرير واحد كل أسبوع',
        'report.lead': 'كل أسبوع يصلك تقرير عبر البريد أو واتساب: الحضور، المفردات الجديدة، ومستوى الثقة في التحدث، مع ملاحظة من المعلم.',
        'report.photoAlt': 'أب يساعد ابنه الصغير أمام حاسوب محمول',
        'report.studentName': 'آدم س.',
        'report.studentMeta': 'المستوى A1',
        'report.status': 'الأسبوع 4 • على المسار',
        'report.metric1': 'ثقة التحدث',
        'report.metric2': 'مفردة جديدة',
        'report.metric3': 'حصة حضرها',
        'report.noteLabel': 'ملاحظة المعلم',
        'report.noteBody': '"تجاوز آدم تردده في النقاش، وقاد عرضاً كاملاً بنطق واضح."',

        'safety.kicker': 'الثقة',
        'safety.title': 'بيئة آمنة ومعلمون معتمدون',
        'safety.item1Title': 'معلمون مفحوصون',
        'safety.item1Desc': 'تحقق من الهوية والشهادات والخبرة.',
        'safety.item2Title': 'جلسات موثّقة',
        'safety.item2Desc': 'كل حصة مسجلة لضمان الجودة.',
        'safety.item3Title': 'بياناتك محفوظة',
        'safety.item3Desc': 'لا نشاركها مع أي طرف ثالث.',

        'pricing.kicker': 'الأسعار',
        'pricing.title': 'باقة واحدة، كل شيء مشمول',
        'pricing.flag': 'برنامج 3 أشهر',
        'pricing.period': 'للبرنامج كاملاً — 24 حصة',
        'pricing.compare': '~12$ للحصة',
        'pricing.feat1': 'حصتان مباشرتان كل أسبوع',
        'pricing.feat2': 'مجموعة من 4 أو جلسة فردية',
        'pricing.feat3': 'تقرير تطور أسبوعي',
        'pricing.feat4': 'تقييم مستوى في البداية والنهاية',
        'pricing.feat5': 'تمارين تطبيق بين الحصص',
        'pricing.guarantee': 'استرجاع كامل خلال 14 يوماً',

        'faq.kicker': 'أسئلة',
        'faq.title': 'الأسئلة الشائعة',
        'faq.q1': 'أنا مبتدئ تماماً، هل يناسبني؟',
        'faq.a1': 'نعم. التقييم المجاني يحدد مستواك، ونضعك مع مجموعة في نفس مستواك تماماً.',
        'faq.q2': 'ماذا لو فقدت الحماس؟',
        'faq.a2': 'الحصص قصيرة، والمواضيع تختارها أنت، ومعظم الوقت أنت من يتحدث وليس المعلم.',
        'faq.q3': 'هل يمكن تغيير موعد الحصة؟',
        'faq.a3': 'نعم، بإشعار 24 ساعة ودون أي رسوم إضافية.',
        'faq.q4': 'كيف أتابع تطوري؟',
        'faq.a4': 'تقرير أسبوعي عبر البريد أو واتساب: الحضور، المفردات، ومستوى الثقة.',

        'closing.title': 'ابدأ بحصة مجانية',
        'closing.lead': '15 دقيقة تكفي لتعرف من أين تبدأ.',
        'closing.note': 'بدون بطاقة بنكية، وبدون أي التزام.',

        'footer.about': 'جلسات محادثة عملية تبني ثقتك في التحدث بالإنجليزية.',
        'footer.programTitle': 'البرنامج',
        'footer.trackingTitle': 'المتابعة',
        'footer.reports': 'التقارير الأسبوعية',
        'footer.contactTitle': 'تواصل معنا',
        'footer.rights': '© 2026 The English Guide. جميع الحقوق محفوظة.',
        'footer.privacy': 'سياسة الخصوصية',
        'footer.terms': 'شروط الاستخدام',

        'modal.title': 'احجز حصتك المجانية',
        'modal.lead': 'أدخل بياناتك وسنتواصل معك لتحديد الموعد.',
        'modal.close': 'إغلاق',

        'form.name': 'الاسم',
        'form.namePlaceholder': 'مثال: سارة المنصور',
        'form.phone': 'رقم الهاتف / واتساب',
        'form.phonePlaceholder': 'مثال: ‎+971 50 000 0000',
        'form.email': 'البريد الإلكتروني',
        'form.emailPlaceholder': 'مثال: name@example.com',
        'form.level': 'مستواك الحالي',
        'form.levelBeginner': 'مبتدئ',
        'form.levelIntermediate': 'متوسط',
        'form.levelAdvanced': 'متقدم',
        'form.submit': 'تأكيد الحجز',
        'form.submitting': 'جاري التأكيد...',
        'form.errorName': 'يرجى إدخال اسمك.',
        'form.errorPhone': 'يرجى إدخال رقم هاتف صحيح.',
        'form.errorEmail': 'يرجى إدخال بريد إلكتروني صحيح.',
        'form.success': 'تم استلام طلبك! سنتواصل معك قريباً.',
        'form.generic': 'حدث خطأ ما. يرجى المحاولة مرة أخرى.',

        'bar.title': 'تقييم مجاني 15 دقيقة',
        'bar.sub': 'بدون أي التزام',
        'bar.cta': 'احجز الآن'
    },

    en: {
        'meta.title': 'The English Guide — Speak English with Confidence',
        'meta.description': 'A simple speaking program that gets you talking in English with confidence, step by step.',

        'nav.home': 'The English Guide — Home',
        'nav.main': 'Main navigation',
        'nav.switchLang': 'Change language',
        'nav.openMenu': 'Open menu',
        'nav.closeMenu': 'Close menu',
        'nav.why': 'Why us',
        'nav.how': 'How it works',
        'nav.topics': 'Topics',
        'nav.progress': 'Progress',
        'nav.pricing': 'Pricing',
        'nav.safety': 'Safety',
        'nav.faq': 'FAQ',

        'cta.short': 'Book free assessment',
        'cta.long': 'Book your free trial',
        'cta.how': 'How it works',

        'hero.badge': 'First session free',
        'hero.title': 'Speak English <span>with confidence</span>',
        'hero.lead': 'Short speaking sessions that get you talking from day one.',
        'hero.videoAria': 'Watch the introduction video',
        'hero.videoAlt': 'Learners in a speaking session',

        'stats.caption1': 'of the session is you speaking',
        'stats.caption2': 'maximum group size',
        'stats.caption3': 'free level assessment',

        'why.kicker': 'The difference',
        'why.title': 'Years of grammar, and you still don’t speak',
        'why.tabOurs': 'With us',
        'why.tabOld': 'The old way',
        'why.labelOurs': 'With us',
        'why.labelOld': 'The old way',
        'why.ours1': 'You speak from session one',
        'why.ours2': 'Topics you actually care about',
        'why.ours3': 'Small group, no embarrassment',
        'why.ours4': 'A progress report every week',
        'why.old1': 'Memorising rules for an exam',
        'why.old2': 'Topics far from your life',
        'why.old3': 'Crowded class, fear of mistakes',
        'why.old4': 'No idea how far you have come',

        'how.kicker': 'How it works',
        'how.title': 'Only three steps',
        'how.step1Title': 'Free assessment',
        'how.step1Desc': '15 minutes to place your level and your goal.',
        'how.step2Title': 'Two sessions a week',
        'how.step2Desc': 'Live speaking, in a small group or one-on-one.',
        'how.step3Title': 'Weekly report',
        'how.step3Desc': 'You see your progress in numbers, not in feelings.',

        'topics.kicker': 'The content',
        'topics.title': 'You talk about what matters to you',
        'topics.sampleLabel': 'Sample session prompt',

        'report.kicker': 'Your progress',
        'report.title': 'One report every week',
        'report.lead': 'Every week a clear report reaches you by email or WhatsApp: attendance, new vocabulary and speaking confidence, plus a note from the teacher.',
        'report.photoAlt': 'A father helping his young son at a laptop',
        'report.studentName': 'Adam S.',
        'report.studentMeta': 'Level A1',
        'report.status': 'Week 4 • On track',
        'report.metric1': 'Speaking confidence',
        'report.metric2': 'New words',
        'report.metric3': 'Sessions attended',
        'report.noteLabel': 'Teacher note',
        'report.noteBody': '"Adam got past his hesitation in discussion, and led a full presentation with clear pronunciation."',

        'safety.kicker': 'Trust',
        'safety.title': 'A safe space with certified tutors',
        'safety.item1Title': 'Vetted tutors',
        'safety.item1Desc': 'Identity, certificates and experience all checked.',
        'safety.item2Title': 'Documented sessions',
        'safety.item2Desc': 'Every session recorded for quality.',
        'safety.item3Title': 'Your data stays yours',
        'safety.item3Desc': 'Never shared with any third party.',

        'pricing.kicker': 'Pricing',
        'pricing.title': 'One package, everything included',
        'pricing.flag': '3-month program',
        'pricing.period': 'for the whole program — 24 sessions',
        'pricing.compare': '~$12 per session',
        'pricing.feat1': 'Two live sessions every week',
        'pricing.feat2': 'A group of 4, or one-on-one',
        'pricing.feat3': 'Weekly progress report',
        'pricing.feat4': 'Level assessment at the start and the end',
        'pricing.feat5': 'Practice exercises between sessions',
        'pricing.guarantee': 'Full refund within 14 days',

        'faq.kicker': 'Questions',
        'faq.title': 'Frequently asked questions',
        'faq.q1': 'I am a complete beginner — is this for me?',
        'faq.a1': 'Yes. The free assessment places your level, and you join a group at exactly the same level.',
        'faq.q2': 'What if I lose motivation?',
        'faq.a2': 'Sessions are short, you pick the topics, and most of the time you are the one speaking, not the teacher.',
        'faq.q3': 'Can I reschedule a session?',
        'faq.a3': 'Yes, with 24 hours notice and no extra cost.',
        'faq.q4': 'How do I track my progress?',
        'faq.a4': 'A weekly report by email or WhatsApp: attendance, vocabulary, and your confidence score.',

        'closing.title': 'Start with a free session',
        'closing.lead': '15 minutes is enough to know where to begin.',
        'closing.note': 'No bank card, no commitment.',

        'footer.about': 'Practical speaking sessions that build your confidence in English.',
        'footer.programTitle': 'Program',
        'footer.trackingTitle': 'Tracking',
        'footer.reports': 'Weekly reports',
        'footer.contactTitle': 'Contact',
        'footer.rights': '© 2026 The English Guide. All rights reserved.',
        'footer.privacy': 'Privacy Policy',
        'footer.terms': 'Terms of Service',

        'modal.title': 'Book your free session',
        'modal.lead': 'Enter your details and we will contact you to arrange a time.',
        'modal.close': 'Close',

        'form.name': 'Name',
        'form.namePlaceholder': 'e.g. Sarah Al-Mansoor',
        'form.phone': 'Phone / WhatsApp number',
        'form.phonePlaceholder': 'e.g. +971 50 000 0000',
        'form.email': 'Email address',
        'form.emailPlaceholder': 'e.g. name@example.com',
        'form.level': 'Your current level',
        'form.levelBeginner': 'Beginner',
        'form.levelIntermediate': 'Intermediate',
        'form.levelAdvanced': 'Advanced',
        'form.submit': 'Confirm booking',
        'form.submitting': 'Confirming...',
        'form.errorName': 'Please enter your name.',
        'form.errorPhone': 'Please enter a valid phone number.',
        'form.errorEmail': 'Please enter a valid email address.',
        'form.success': 'Request received! We will contact you shortly.',
        'form.generic': 'Something went wrong. Please try again.',

        'bar.title': 'Free 15-minute assessment',
        'bar.sub': 'No commitment',
        'bar.cta': 'Book now'
    }
};

/* ==========================================================================
   3. TOPIC CONTENT
   ========================================================================== */
const topics = {
    daily: {
        ar: {
            title: 'محادثات الحياة اليومية',
            desc: 'يومك، عائلتك، خططك — بمفردات بسيطة تستخدمها فوراً.',
            sample: '"Tell me about the best part of your week."'
        },
        en: {
            title: 'Everyday conversations',
            desc: 'Your day, your family, your plans — in words you can use right away.',
            sample: '"Tell me about the best part of your week."'
        }
    },
    tech: {
        ar: {
            title: 'التكنولوجيا والذكاء الاصطناعي',
            desc: 'التطبيقات والذكاء الاصطناعي وأثره على عملك ودراستك.',
            sample: '"How has AI changed the way you work?"'
        },
        en: {
            title: 'Technology and AI',
            desc: 'Apps, AI, and how it is changing the way you work and study.',
            sample: '"How has AI changed the way you work?"'
        }
    },
    work: {
        ar: {
            title: 'لغة العمل والدراسة',
            desc: 'تقدّم نفسك، تشرح عملك، وتشارك في الاجتماعات بثقة.',
            sample: '"Walk me through what you do."'
        },
        en: {
            title: 'The language of work',
            desc: 'Introduce yourself, explain your work, and speak up in meetings.',
            sample: '"Walk me through what you do."'
        }
    },
    culture: {
        ar: {
            title: 'السفر والثقافة',
            desc: 'المطارات، الفنادق، الطعام، والمواقف التي تحتاجها فعلاً.',
            sample: '"One day in a new city — how do you spend it?"'
        },
        en: {
            title: 'Travel and culture',
            desc: 'Airports, hotels, food, and the situations you actually face.',
            sample: '"One day in a new city — how do you spend it?"'
        }
    }
};

/* ==========================================================================
   4. TRANSLATION ENGINE
   ========================================================================== */
const STORAGE_KEY = 'teg-lang';

const App = {
    lang: 'ar',

    t(key) {
        const dict = i18n[this.lang] || i18n.ar;
        return dict[key] !== undefined ? dict[key] : key;
    },

    setLanguage(lang) {
        if (!i18n[lang]) return;
        this.lang = lang;

        const root = document.documentElement;
        root.setAttribute('lang', lang);
        root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

        this.translateDOM();
        this.renderTopics();

        const label = document.getElementById('lang-label');
        if (label) label.textContent = lang === 'ar' ? 'English' : 'العربية';

        try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode */ }
    },

    translateDOM() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            el.textContent = this.t(el.getAttribute('data-i18n'));
        });

        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            el.innerHTML = this.t(el.getAttribute('data-i18n-html'));
        });

        document.querySelectorAll('[data-i18n-attr]').forEach(el => {
            el.getAttribute('data-i18n-attr').split(';').forEach(pair => {
                const [attr, key] = pair.split(':').map(s => s && s.trim());
                if (attr && key) el.setAttribute(attr, this.t(key));
            });
        });

        document.title = this.t('meta.title');
        const desc = document.querySelector('meta[name="description"]');
        if (desc) desc.setAttribute('content', this.t('meta.description'));
    },

    renderTopics() {
        document.querySelectorAll('.topic-card').forEach(card => {
            const data = topics[card.dataset.topic] && topics[card.dataset.topic][this.lang];
            if (!data) return;

            const title = card.querySelector('[data-topic-title]');
            const desc = card.querySelector('[data-topic-desc]');
            const sample = card.querySelector('[data-topic-sample]');

            if (title) title.textContent = data.title;
            if (desc) desc.textContent = data.desc;
            if (sample) sample.textContent = data.sample;
        });
    },

    async submitBooking(data) {
        const clean = {
            name: Security.sanitizeHTML(data.name).trim(),
            phone: Security.sanitizeHTML(data.phone).trim(),
            email: Security.sanitizeHTML(data.email).trim(),
            level: Security.sanitizeHTML(data.level),
            submittedAt: new Date().toISOString()
        };

        if (!clean.name) throw new Error(this.t('form.errorName'));
        if (!Security.validatePhone(data.phone)) throw new Error(this.t('form.errorPhone'));
        if (!Security.validateEmail(data.email)) throw new Error(this.t('form.errorEmail'));

        // NOTE: nothing is sent anywhere yet — wire this up to a form backend
        // (Netlify Forms, Formspree, …) before running any campaign.
        return new Promise(resolve => setTimeout(() => resolve({ ok: true, data: clean }), 600));
    }
};

/* ==========================================================================
   5. MOTION
   ========================================================================== */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Reveals elements as they scroll into view. Siblings inside the same parent
 * are staggered so grids and lists cascade instead of popping in together.
 */
function initReveals() {
    const items = document.querySelectorAll('.reveal, .reveal-scale');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        items.forEach(el => el.classList.add('is-in'));
        return;
    }

    // Stagger by position among revealing siblings
    const seen = new Map();
    items.forEach(el => {
        const parent = el.parentElement;
        const index = seen.get(parent) || 0;
        seen.set(parent, index + 1);
        if (index > 0) el.style.setProperty('--d', Math.min(index * 90, 360) + 'ms');
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    items.forEach(el => observer.observe(el));

    // Safety net: observers are paused while the document is hidden (a page
    // opened in a background tab). If anything on screen is still hidden a
    // couple of seconds in, show it rather than risk a blank first paint.
    setTimeout(() => {
        items.forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight) {
                el.classList.add('is-in');
            }
        });
    }, 2000);
}

/**
 * Runs `apply` once the element first scrolls into view. Falls back to running
 * immediately when observers are unavailable or motion is reduced, and always
 * runs after 2s for anything already on screen — a paused observer (hidden
 * tab) must never leave a counter reading zero or a ring left empty.
 */
function whenVisible(el, apply, threshold) {
    if (!el) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        apply();
        return;
    }

    let done = false;
    const once = () => {
        if (done) return;
        done = true;
        apply();
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            observer.unobserve(entry.target);
            once();
        });
    }, { threshold: threshold || 0.4 });

    observer.observe(el);

    setTimeout(() => {
        if (el.getBoundingClientRect().top < window.innerHeight) once();
    }, 2000);
}

/**
 * Counts a number up when it scrolls into view.
 * <span data-count="92" data-suffix="%" data-prefix="+">92%</span>
 * The markup keeps the final value, so it reads correctly before and after.
 */
function initCounters() {
    document.querySelectorAll('[data-count]').forEach(el => {
        const target = Number(el.getAttribute('data-count'));
        const prefix = el.getAttribute('data-prefix') || '';
        const suffix = el.getAttribute('data-suffix') || '';
        const render = value => { el.textContent = prefix + value + suffix; };

        whenVisible(el, () => {
            if (prefersReducedMotion) return render(target);

            const duration = 1200;
            const start = performance.now();

            const tick = (now) => {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
                render(Math.round(target * eased));
                if (progress < 1) requestAnimationFrame(tick);
            };

            requestAnimationFrame(tick);
        }, 0.5);
    });
}

/** Fills the conic-gradient ring when it scrolls in. */
function initProgressGraphics() {
    const ring = document.querySelector('[data-ring]');

    whenVisible(ring, () => ring.style.setProperty('--value', ring.getAttribute('data-ring')));
}

/* ==========================================================================
   6. UI CONTROLLERS
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {

    /* ---- Language toggle ---- */
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            App.setLanguage(App.lang === 'ar' ? 'en' : 'ar');
        });
    }

    /* ---- Header shadow + sticky CTA bar ---- */
    const header = document.getElementById('site-header');
    const ctaBar = document.getElementById('cta-bar');

    const onScroll = () => {
        const y = window.scrollY;
        if (header) header.classList.toggle('is-scrolled', y > 8);
        if (ctaBar) ctaBar.classList.toggle('is-visible', y > 500);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---- Mobile drawer ---- */
    const menuBtn = document.getElementById('menu-toggle');
    const drawer = document.getElementById('nav-drawer');
    const iconOpen = menuBtn && menuBtn.querySelector('.icon-open');
    const iconClose = menuBtn && menuBtn.querySelector('.icon-close');

    function setDrawer(open) {
        if (!drawer || !menuBtn) return;
        drawer.classList.toggle('is-open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.setAttribute('aria-label', App.t(open ? 'nav.closeMenu' : 'nav.openMenu'));
        if (iconOpen) iconOpen.hidden = open;
        if (iconClose) iconClose.hidden = !open;
        document.body.style.overflow = open ? 'hidden' : '';
    }

    if (menuBtn) {
        menuBtn.addEventListener('click', () => setDrawer(!drawer.classList.contains('is-open')));
    }

    document.querySelectorAll('.drawer-link').forEach(link => {
        link.addEventListener('click', () => setDrawer(false));
    });

    /* ---- Versus tabs (mobile only; both cards show on desktop) ---- */
    const versusTabs = document.querySelectorAll('.versus-tab');
    versusTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.getAttribute('data-panel');

            versusTabs.forEach(t => {
                const on = t === tab;
                t.classList.toggle('is-active', on);
                t.setAttribute('aria-selected', String(on));
            });

            document.querySelectorAll('.versus-panel').forEach(panel => {
                const on = panel.id === 'panel-' + target;
                panel.classList.toggle('is-active', on);
                // Make sure a card revealed inside a hidden panel is visible
                if (on) panel.querySelectorAll('.reveal, .reveal-scale')
                             .forEach(el => el.classList.add('is-in'));
            });
        });
    });

    /* ---- FAQ accordion ---- */
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const willOpen = !item.classList.contains('is-open');

            document.querySelectorAll('.faq-item').forEach(other => {
                other.classList.remove('is-open');
                const q = other.querySelector('.faq-question');
                if (q) q.setAttribute('aria-expanded', 'false');
            });

            item.classList.toggle('is-open', willOpen);
            btn.setAttribute('aria-expanded', String(willOpen));
        });
    });

    /* ---- Modals ---- */
    const bookingModal = document.getElementById('booking-modal');
    const videoModal = document.getElementById('video-modal');
    const video = document.getElementById('promo-video');
    let lastFocused = null;

    function openModal(modal) {
        if (!modal) return;
        lastFocused = document.activeElement;
        modal.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        const focusable = modal.querySelector('input, select, button, video');
        if (focusable) focusable.focus({ preventScroll: true });
    }

    function closeModal(modal) {
        if (!modal) return;
        modal.classList.remove('is-open');
        document.body.style.overflow = '';
        if (video && modal === videoModal) video.pause();
        if (lastFocused) lastFocused.focus({ preventScroll: true });
    }

    document.querySelectorAll('.open-booking').forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault();
            setDrawer(false);
            openModal(bookingModal);
        });
    });

    const videoTrigger = document.getElementById('video-trigger');
    if (videoTrigger) {
        videoTrigger.addEventListener('click', () => openModal(videoModal));
        videoTrigger.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(videoModal);
            }
        });
    }

    document.querySelectorAll('[data-close-modal]').forEach(btn => {
        btn.addEventListener('click', () => closeModal(btn.closest('.modal')));
    });

    [bookingModal, videoModal].forEach(modal => {
        if (!modal) return;
        modal.addEventListener('click', e => {
            if (e.target === modal) closeModal(modal);
        });
    });

    document.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        document.querySelectorAll('.modal.is-open').forEach(closeModal);
        if (drawer && drawer.classList.contains('is-open')) setDrawer(false);
    });

    /* ---- Booking form ---- */
    const form = document.getElementById('booking-form');
    const feedback = document.getElementById('form-feedback');

    function showFeedback(message, type) {
        if (!feedback) return;
        feedback.textContent = message;
        feedback.className = 'form-feedback is-' + type;
        feedback.hidden = false;
    }

    if (form) {
        form.addEventListener('submit', async e => {
            e.preventDefault();
            const submitBtn = form.querySelector('button[type="submit"]');
            if (feedback) feedback.hidden = true;

            submitBtn.disabled = true;
            submitBtn.textContent = App.t('form.submitting');

            try {
                await App.submitBooking({
                    name: document.getElementById('field-name').value,
                    phone: document.getElementById('field-phone').value,
                    email: document.getElementById('field-email').value,
                    level: document.getElementById('field-level').value
                });

                showFeedback(App.t('form.success'), 'success');
                form.reset();
                setTimeout(() => closeModal(bookingModal), 2800);
            } catch (err) {
                showFeedback(err.message || App.t('form.generic'), 'error');
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = App.t('form.submit');
            }
        });
    }

    /* ---- Boot ---- */
    let saved = 'ar';
    try { saved = localStorage.getItem(STORAGE_KEY) || 'ar'; } catch (e) { /* private mode */ }
    App.setLanguage(i18n[saved] ? saved : 'ar');

    initReveals();
    initCounters();
    initProgressGraphics();
});
