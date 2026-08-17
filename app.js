/**
 * THE ENGLISH GUIDE — CLIENT APPLICATION & SECURITY ENGINE
 * Scalable Architecture designed for Landing Page & Future Learning Platform Expansion
 */

'use strict';

/* ==========================================================================
   1. SECURITY HELPER LAYER (XSS Prevention & Data Isolation)
   ========================================================================== */
const Security = {
    /**
     * Sanitizes arbitrary string input to prevent XSS vulnerability
     * @param {string} str 
     * @returns {string}
     */
    sanitizeHTML(str) {
        if (!str || typeof str !== 'string') return '';
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    },

    /**
     * Validates phone numbers safely
     * @param {string} phone 
     * @returns {boolean}
     */
    validatePhone(phone) {
        const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,8}$/;
        return phoneRegex.test(phone.trim());
    },

    /**
     * Validates email format strictly
     * @param {string} email 
     * @returns {boolean}
     */
    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email.trim());
    }
};

/* ==========================================================================
   2. BILINGUAL DICTIONARY (English & Arabic)
   ========================================================================== */
const i18n = {
    en: {
        navMethodology: "Methodology",
        navTeenTopics: "Topics",
        navProgress: "Progress Tracking",
        navSafety: "Safety & Tutors",
        navPricing: "Pricing",
        navBookTrial: "Book Free Placement",
        
        heroBadge: "Your First Step to Speaking English Simply",
        heroTitle: "Speak English with Confidence and Ease, <span>Step by Step</span>",
        heroSubtitle: "A simplified coaching program designed to help you build speaking fluency naturally, step by step with ease and without complexity.",
        heroCta: "Book Your Free 15-Min Session",
        heroVideoTag: "100% Monitored & Safe Digital Environment",
        heroVideoCaption: "Watch How Learners Build Real Speaking Confidence",
        
        trustStat1: "98% Learner & Parent Satisfaction Rate",
        trustStat2: "Simplified Progression Roadmap",
        trustStat3: "Background-Checked Native & Fluent Tutors",

        problemKicker: "The Learning Challenge",
        problemTitle: "Why Traditional Methods Don't Build Speaking Fluency",
        problemSub: "Many learners spend years studying rules, yet need a simple, practical way to start speaking naturally.",
        
        methodKicker: "The Simple 3-Step Solution",
        methodTitle: "How The English Guide Builds Fast Fluency",
        method1Title: "1. Interactive Topics You Enjoy",
        method1Desc: "No dry grammar drills. We practice through real-life topics, technology, and everyday conversations.",
        method2Title: "2. Safe Small-Group Speaking",
        method2Desc: "Interactive 1-on-1 or small friendly groups. Zero judgment environment designed to build confidence from Day 1.",
        method3Title: "3. Clear Milestones",
        method3Desc: "Structured progression milestones so you can see tangible, real-world speaking progress week after week.",

        topicTitle: "Engaging Curriculum Built for Quick Progress",
        topicSub: "Explore modern topics that keep learning enjoyable and stress-free.",
        
        parentReportTitle: "Complete Oversight & Clear Progress",
        parentReportSub: "Receive simple weekly progress reports right to your phone with vocabulary and speaking fluency milestones.",
        
        safetyTitle: "100% Verified, Certified & Monitored",
        safetySub: "Your safety and learning comfort are our highest priority.",

        pricingKicker: "Exclusive 3-Month Offer",
        pricingTitle: "The Complete Fluency 3-Month Program",
        pricingSub: "Comprehensive coaching designed to guide you step-by-step from beginner to confident speaker.",
        pricingPerLesson: "Just ~$12 per session (vs. $45+ private tutors)",
        pricingGuarantee: "100% Risk-Free 14-Day Guarantee",
        pricingCta: "Claim 3-Month Offer & Book Free Trial",

        faqTitle: "Frequently Asked Questions",
        modalTitle: "Book Free Trial & Level Assessment",
        modalSub: "Fill out the quick form below. Our academic advisor will contact you to schedule your 15-minute live assessment.",
        formSubmit: "Confirm Booking Request"
    },
    ar: {
        navMethodology: "منهجية التعلم",
        navTeenTopics: "مواضيع المنهج",
        navProgress: "متابعة التطور",
        navSafety: "الأمان والمعلمون",
        navPricing: "الأسعار والعروض",
        navBookTrial: "احجز تقييمك المجاني",

        heroBadge: "خطوتك الأولى للتحدث بالإنجليزي بكل بساطة",
        heroTitle: "تكلّم الإنجليزية بثقة وسهولة، <span>خطوة بخطوة</span>",
        heroSubtitle: "برنامج مبسط ومصمم لمساعدتك على بناء طلاقتك في المحادثة بأسلوب ممتع، سلس وبدون أي تعقيد.",
        heroCta: "احجز حصتك التجريبية والتقييم المجاني",
        heroVideoTag: "بيئة تعليمية آمنة ومرافقون معتمدون 100%",
        heroVideoCaption: "شاهد كيف تبدأ التحدث بالإنجليزية بكل أريحية وثقة",

        trustStat1: "98% نسبة رضا المتعلمين وأولياء الأمور",
        trustStat2: "مسار تعلم مبسط وفق معايير عالمية",
        trustStat3: "معلمون ومرافقون مفحوصون وموثوقون",

        problemKicker: "التحدي في التعلم",
        problemTitle: "لماذا لا تمنحنا الطرق التقليدية القدرة على التحدث بطلاقة؟",
        problemSub: "يقضي الكثيرون سنوات في حفظ القواعد الجافة، لكنهم يحتاجون لتطبيق عملي وسلس لتبدؤوا في التحدث بطبيعية.",

        methodKicker: "الحل الثلاثي المبسط",
        methodTitle: "كيف تبني طلاقتك بمرونة في \"The English Guide\"؟",
        method1Title: "1. مواضيع تفاعلية تهمك وتستمتع بها",
        method1Desc: "بعيداً عن الحفظ الجاف. نتعلم ونمارس عبر مواضيع الحياة اليومية، التكنولوجيا، والاهتمامات الحالية.",
        method2Title: "2. ممارسة التحدث في بيئة مشجعة وآمنة",
        method2Desc: "مجموعات صغيرة وودودة أو جلسات فردية. بيئة داعمة تكسر الخجل وتمنحك الثقة من الحصة الأولى.",
        method3Title: "3. خطة تعلم واضحة ومحددة",
        method3Desc: "مخطط تعليمي يضمن لك رؤية تطور ملموس وسريع في التحدث أسبوعاً بعد أسبوع.",

        topicTitle: "محتوى ممتع مصمم لتطور سريع",
        topicSub: "استكشف محاور المنهج التفاعلي الذي يجعل التعلم تجربة سلسة ومشوقة.",

        parentReportTitle: "متابعة دقيقة وشفافة للتقدم",
        parentReportSub: "تقرير أسبوعي مفصل يتضمن حصيلة المفردات ومستوى الطلاقة والتطور في التواصل.",

        safetyTitle: "أمان كامل 100% وجلسات مراقبة",
        safetySub: "راحة المتعلمين وأمان الجلسات على رأس أولوياتنا.",

        pricingKicker: "عرض 3 أشهر المميز",
        pricingTitle: "برنامج الطلاقة الشامل (3 أشهر)",
        pricingSub: "تدريب سلس ومكثف يأخذ بيد المتعلم خطوة بخطوة نحو التحدث بكل ثقة.",
        pricingPerLesson: "فقط ~12$ للحصة (مقارنة بـ 45$+ للمدرس الخاص)",
        pricingGuarantee: "ضمان مرن بدون مخاطرة لمدة 14 يوماً",
        pricingCta: "استفد من العرض واحجز حصتك المجانية",

        faqTitle: "الأسئلة الشائعة",
        modalTitle: "احجز الحصة التجريبية وتقييم المستوى",
        modalSub: "أدخل بياناتك وسيتم التواصل معك مباشرة لتحديد الموعد المناسب.",
        formSubmit: "تأكيد طلب الحجز"
    }
};

/* ==========================================================================
   3. APP STATE & FUTURE LEARNING PLATFORM STORE (Scalable Base)
   ========================================================================== */
class PlatformStore {
    constructor() {
        this.currentLang = 'ar';
        this.activeTopic = 'gaming';
        this.userAuth = null; // Prepared for future login/auth token
        this.trialBookings = [];
    }

    setLanguage(lang) {
        if (i18n[lang]) {
            this.currentLang = lang;
            document.documentElement.setAttribute('lang', lang);
            document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
            this.updateDOMTexts();
        }
    }

    updateDOMTexts() {
        const texts = i18n[this.currentLang];
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (texts[key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = texts[key];
                } else if (texts[key].includes('<')) {
                    // If translation string includes HTML tags like <span>
                    el.innerHTML = texts[key];
                } else {
                    // Handle elements with inline icons
                    const icon = el.querySelector('svg');
                    if (icon) {
                        const textSpan = el.querySelector('span:not(.hero-badge-dot)');
                        if (textSpan) {
                            textSpan.textContent = texts[key];
                        } else {
                            // Update text node cleanly
                            el.childNodes.forEach(child => {
                                if (child.nodeType === Node.TEXT_NODE && child.textContent.trim() !== '') {
                                    child.textContent = ' ' + texts[key];
                                }
                            });
                        }
                    } else {
                        const span = el.querySelector('span');
                        if (span && !el.classList.contains('hero-badge')) {
                            span.textContent = texts[key];
                        } else {
                            el.textContent = texts[key];
                        }
                    }
                }
            }
        });

        // Update language button label
        const langBtnText = document.getElementById('lang-text');
        if (langBtnText) {
            langBtnText.textContent = this.currentLang === 'en' ? 'العربية' : 'English';
        }
    }

    async submitBooking(data) {
        // Secure sanitization
        const safeData = {
            parentName: Security.sanitizeHTML(data.parentName),
            phone: Security.sanitizeHTML(data.phone),
            email: Security.sanitizeHTML(data.email),
            teenAge: Security.sanitizeHTML(data.teenAge),
            timestamp: new Date().toISOString()
        };

        if (!Security.validatePhone(safeData.phone)) {
            throw new Error(this.currentLang === 'ar' ? 'يرجى إدخال رقم هاتف صحيح' : 'Please enter a valid phone number.');
        }

        // Simulate secure API endpoint dispatch (Extensible for LMS backend)
        return new Promise((resolve) => {
            setTimeout(() => {
                this.trialBookings.push(safeData);
                resolve({ success: true, id: 'BOOK-' + Math.floor(Math.random() * 100000) });
            }, 600);
        });
    }
}

const store = new PlatformStore();

/* ==========================================================================
   4. UI CONTROLLERS & INTERACTION HANDLERS
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {

    // A. Language Switcher Button
    const langBtn = document.getElementById('lang-toggle-btn');
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            const newLang = store.currentLang === 'en' ? 'ar' : 'en';
            store.setLanguage(newLang);
        });
    }

    // B. Teen Topic Tab Switcher
    const topicBtns = document.querySelectorAll('.topic-btn');
    const topicTitle = document.getElementById('topic-display-title');
    const topicDesc = document.getElementById('topic-display-desc');
    const topicSample = document.getElementById('topic-display-sample');

    const topicData = {
        gaming: {
            en: { title: "Esports & Gaming Culture", desc: "Learn strategy vocabulary, team communication, and streaming phraseology through popular games.", sample: "\"Let's coordinate our strategy before the next round!\"" },
            ar: { title: "الألعاب والتواصل المباشر", desc: "تعلم المفردات والتواصل الجماعي والعبارات الشائعة عبر الألعاب والتطبيقات الحديثة.", sample: "\"دعنا ننسق استراتيجيتنا قبل الجولة القادمة!\"" }
        },
        tech: {
            en: { title: "AI & Future Tech", desc: "Discuss artificial intelligence, robotics, app design, and coding concepts in natural conversational English.", sample: "\"How do machine learning algorithms customize your video feed?\"" },
            ar: { title: "الذكاء الاصطناعي والتكنولوجيا", desc: "مناقشة ابتكارات الذكاء الاصطناعي والتطبيقات وتأثيرها على المستقبل بالإنجليزية.", sample: "\"كيف تخصص خوارزميات الذكاء الاصطناعي محتواك المفضّل؟\"" }
        },
        culture: {
            en: { title: "Global Youth Culture & Travel", desc: "Explore international cuisines, music trends, teen life in different countries, and university preparation.", sample: "\"Comparing student life in London versus Tokyo.\"" },
            ar: { title: "الثقافة العالمية وحياة الشباب", desc: "استكشاف أساليب الحياة والدراسة الجامعية في مختلف بلدان العالم باللغة الإنجليزية.", sample: "\"مقارنة بين حياة الطلاب في لندن وطوكيو.\"" }
        }
    };

    topicBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            topicBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const topicKey = btn.getAttribute('data-topic');
            store.activeTopic = topicKey;

            const currentContent = topicData[topicKey][store.currentLang];
            if (topicTitle && topicDesc && topicSample) {
                topicTitle.textContent = currentContent.title;
                topicDesc.textContent = currentContent.desc;
                topicSample.textContent = currentContent.sample;
            }
        });
    });

    // C. FAQ Accordion Logic
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const isActive = item.classList.contains('active');
            
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // D. Modal Handlers (Booking Modal & Video Modal)
    const bookingModal = document.getElementById('booking-modal');
    const videoModal = document.getElementById('video-modal');
    const openBookingBtns = document.querySelectorAll('.open-booking-modal');
    const closeBookingBtn = document.getElementById('close-booking-modal');
    const openVideoBtn = document.getElementById('hero-video-trigger');
    const closeVideoBtn = document.getElementById('close-video-modal');

    openBookingBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if (bookingModal) bookingModal.classList.add('active');
        });
    });

    if (closeBookingBtn) {
        closeBookingBtn.addEventListener('click', () => bookingModal.classList.remove('active'));
    }

    if (openVideoBtn && videoModal) {
        openVideoBtn.addEventListener('click', () => videoModal.classList.add('active'));
    }

    if (closeVideoBtn) {
        closeVideoBtn.addEventListener('click', () => {
            videoModal.classList.remove('active');
            const videoFrame = document.getElementById('modal-video-element');
            if (videoFrame) videoFrame.pause();
        });
    }

    // Close on overlay click
    [bookingModal, videoModal].forEach(modal => {
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) modal.classList.remove('active');
            });
        }
    });

    // E. Booking Form Submission Handling with Security Validation
    const bookingForm = document.getElementById('trial-booking-form');
    const formFeedback = document.getElementById('form-feedback-message');

    if (bookingForm) {
        bookingForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            formFeedback.style.display = 'none';

            const formData = {
                parentName: document.getElementById('input-parent-name').value,
                phone: document.getElementById('input-phone').value,
                email: document.getElementById('input-email').value,
                teenAge: document.getElementById('input-teen-age').value
            };

            try {
                const submitBtn = bookingForm.querySelector('button[type="submit"]');
                submitBtn.disabled = true;
                submitBtn.textContent = store.currentLang === 'ar' ? 'جاري التأكيد...' : 'Confirming...';

                const response = await store.submitBooking(formData);

                formFeedback.textContent = store.currentLang === 'ar' 
                    ? 'تم حجز الطلب بنجاح! كود الحجز: ' + response.id + '. سيتواصل معك مستشارنا خلال ساعتين.'
                    : 'Booking successful! Reference ID: ' + response.id + '. Our advisor will contact you within 2 hours.';
                formFeedback.style.color = 'var(--color-success-700)';
                formFeedback.style.display = 'block';

                bookingForm.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = i18n[store.currentLang].formSubmit;

                setTimeout(() => {
                    if (bookingModal) bookingModal.classList.remove('active');
                }, 3500);

            } catch (err) {
                formFeedback.textContent = err.message || 'An error occurred. Please try again.';
                formFeedback.style.color = 'var(--color-error-500)';
                formFeedback.style.display = 'block';
                const submitBtn = bookingForm.querySelector('button[type="submit"]');
                submitBtn.disabled = false;
                submitBtn.textContent = i18n[store.currentLang].formSubmit;
            }
        });
    }

    // Initialize default texts
    store.setLanguage('en');
});
