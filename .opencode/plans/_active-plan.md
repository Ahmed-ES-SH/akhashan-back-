# Seed Data Update Plan — FOR_SEED_BACKEND.md → seed.ts

## Objective
Update `src/seed.ts` data constants to match the real content from `src/FOR_SEED_BACKEND.md` (recruitment/manpower domain instead of business setup).

## Mapping: Markdown → Seed Fields

### 1. HomePageContent (id=1)

| Field | Current Value | New Value (from MD) |
|---|---|---|
| hero_badge_en | 'Trusted & Certified' | 'Trusted & Certified' ✅ same |
| hero_badge_ar | 'موثوق ومعتمد' | 'موثوق ومعتمد' ✅ same |
| hero_heading_en | 'Your Trusted Partner...' | 'Premier Recruitment<br /><span class="highlight">& Manpower Services</span>' |
| hero_heading_ar | 'شريكك الموثوق...' | 'أفضل شركة استقدام<br /><span class="highlight">عمالة بالمملكة</span>' |
| hero_highlight_text_en | 'Business Setup' | '& Manpower Services' (extracted from highlight span) |
| hero_highlight_text_ar | 'تأسيس الأعمال' | 'عمالة بالمملكة' |
| hero_description_en | Business licensing text | "One of the Kingdom's <span class='highlight'>leading</span> manpower recruitment companies operating to the <span class='highlight'>highest</span> international and professional standards." |
| hero_description_ar | ترخيص تجاري text | 'يعتبر من <span class="highlight">أفضل</span> شركات استقدام العمالة بالمملكة بمعايير دولية ومهنية <span class="highlight">عالية</span>' |
| hero_license_en | 'Licensed & Regulated...' | 'Licensed by the Ministry of Human Resources & Social Development and the Musaned platform' |
| hero_license_ar | 'مرخص ومنظم...' | 'مرخص من وزارة الموارد البشرية والتنمية الاجتماعية ومنصة مساند' |
| hero_cta_primary_en | 'Get Started' | 'Contact Us' |
| hero_cta_primary_ar | 'ابدأ الآن' | 'تواصل معنا' |
| hero_whatsapp_number | '966500000000' | Keep placeholder or update |
| hero_cta_whatsapp_en/ar | 'WhatsApp'/'واتساب' | ✅ same |
| stats_label_en | 'Our Numbers' | 'Our Numbers' ✅ same |
| stats_label_ar | 'أرقامنا' | 'إحصائياتنا' |
| stats_heading_en | 'Trusted by Thousands' | 'Numbers That Speak of Trust' |
| stats_heading_ar | 'موثوق من الآلاف' | 'أرقام تتحدث عن الثقة' |
| stats_description_en | 'We deliver excellence...' | 'Years of experience and commitment in global manpower recruitment — serving clients across the Kingdom.' |
| stats_description_ar | 'نقدم التميز...' | 'سنوات من الخبرة والالتزام في مجال استقدام العمالة حول العالم' |
| licensing_label_en | 'Licensing' | 'Licenses & Certifications' |
| licensing_label_ar | 'الترخيص' | 'تراخيص واعتمادات' |
| licensing_heading_en | 'Licensing Services' | 'Officially Accredited' |
| licensing_heading_ar | 'خدمات الترخيص' | 'معتمدون رسمياً' |
| licensing_description_en | 'Complete licensing support...' | 'Operating under official oversight and licenses to ensure the highest standards of quality and reliability.' |
| licensing_description_ar | 'دعم ترخيص شامل...' | 'نعمل تحت إشراف ورخص رسمية لضمان أعلى معايير الجودة والموثوقية' |
| process_label_en | 'Process' | 'How It Works' |
| process_label_ar | 'العملية' | 'كيف نعمل' |
| process_heading_en | 'How It Works' | 'Simple, Transparent Process' |
| process_heading_ar | 'كيف يعمل' | 'عملية بسيطة وشفافة' |
| process_description_en | 'Simple steps...' | 'From your request to worker arrival — we manage every step with care and professionalism.' |
| process_description_ar | 'خطوات بسيطة...' | 'من طلبك إلى وصول العامل — ندير كل خطوة بعناية واحترافية' |
| services_header_label_en | 'Services' | 'What We Offer' |
| services_header_label_ar | 'الخدمات' | 'خدماتنا' |
| services_header_heading_en | 'Our Services' | 'Comprehensive Recruitment Solutions' |
| services_header_heading_ar | 'خدماتنا' | 'حلول استقدام شاملة' |
| services_header_description_en | 'Explore what we offer...' | 'From domestic staffing to corporate workforce solutions — we cover the full spectrum of recruitment needs.' |
| services_header_description_ar | 'استكشف ما نقدمه...' | 'من العمالة المنزلية إلى حلول القوى العاملة للشركات — نغطي جميع احتياجات الاستقدام' |
| countries_header_label_en | 'Countries' | 'Source Countries' |
| countries_header_label_ar | 'الدول' | 'الدول المصدرة' |
| countries_header_heading_en | 'Destinations' | 'Global Reach, Local Expertise' |
| countries_header_heading_ar | 'الوجهات' | 'انتشار عالمي وخبرة محلية' |
| countries_header_description_en | 'Countries we serve...' | 'We partner with trusted agencies across 15+ countries to bring you the best talent from around the world.' |
| countries_header_description_ar | 'الدول التي نخدمها...' | 'نحن نتعاون مع وكالات موثوقة في أكثر من ١٥ دولة لتقديم أفضل الكفاءات من جميع أنحاء العالم' |

### 2. StatItems (4 items)

| # | icon | target | suffix | label_en | label_ar |
|---|---|---|---|---|---|
| 1 | FiUsers | 10000 | + | Workers Recruited | عامل تم استقدامهم |
| 2 | FiMapPin | 15 | + | Source Countries | دولة مصدرة للعمالة |
| 3 | FiClock | 10 | + | Years of Experience | سنوات من الخبرة |
| 4 | FiStar | 98 | % | Client Satisfaction | نسبة رضا العملاء |

### 3. LicensingItems (3 items)

| # | icon | title_en | title_ar | desc_en | desc_ar | tag_en | tag_ar |
|---|---|---|---|---|---|---|---|
| 1 | FiShield | Ministry of Human Resources & Social Development | وزارة الموارد البشرية والتنمية الاجتماعية | Officially licensed by the Ministry... | مرخصون ومعتمدون رسمياً... | Official License | ترخيص رسمي |
| 2 | FiCheckCircle | Musaned Platform | منصة مساند | Registered and fully accredited... | مسجلون ومعتمدون بالكامل... | Accredited Platform | منصة معتمدة |
| 3 | FiSettings | International Quality Standards | معايير جودة دولية | We adhere to the highest... | نلتزم بأعلى المعايير... | High Quality | جودة عالية |

### 4. ProcessSteps (4 items)

| # | step_number | title_en | title_ar | desc_en | desc_ar |
|---|---|---|---|---|---|
| 1 | 1 | Submit Request | تقديم الطلب | Tell us your requirements... | أخبرنا بمتطلباتك... |
| 2 | 2 | Select Candidates | اختيار المرشحين | Browse and select from pre-vetted... | تصفح واختر من بين... |
| 3 | 3 | Visa & Processing | التأشيرة والإجراءات | We handle all visa paperwork... | نتولى جميع أوراق التأشيرة... |
| 4 | 4 | Arrival & Handover | القدوم والتسليم | Worker arrives, we handle... | يصل العامل ونتولى... |

### 5. Services (10 items — expanded from 3)

All 10 services from MD with: icon, title_en/ar, desc_en/ar, button_label_en='Order Service', button_label_ar='اطلب الخدمة', metric_value, metric_suffix='+', metric_label_en/ar, is_active=true, sort_order 1-10.

Services: Domestic Worker, Corporate Workforce, Medical Staff, Engineers & Technicians, Construction & Labor, Hospitality & Tourism, Agricultural Workers, Seasonal & Contract, Executive Recruitment, Visa & Documentation.

### 6. Countries (8 items — expanded from 4)

All 8 countries from MD with: flag_emoji, name_en/ar, specialty, region (asia/africa), workers_label, is_active=true, sort_order 1-8.

Countries: Philippines, Bangladesh, Sri Lanka, India, Nepal (asia), Kenya, Uganda, Ethiopia (africa).

## Changes to `src/seed.ts`

1. Replace `HOME_PAGE_CONTENT` constant with mapped values
2. Replace `STAT_ITEMS` array with 4 new items
3. Replace `LICENSING_ITEMS` array with 3 new items
4. Replace `PROCESS_STEPS` array with 4 new items
5. Replace `SERVICES` array with 10 new items
6. Replace `COUNTRIES` array with 8 new items
7. No schema changes needed — all fields already exist

## Risk Assessment
- Low risk: only data constant changes, no logic or schema modifications
- Seed is idempotent (skips if data exists)
- HTML in hero fields contains `<span>` and `<br>` tags — allowed by xss sanitizer

