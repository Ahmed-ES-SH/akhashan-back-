import 'dotenv/config';
import { DataSource } from 'typeorm';
import { HomePageContent } from './home-page-content/schema/home-page-content.schema';
import { StatItem } from './stat-items/schema/stat-item.schema';
import { LicensingItem } from './licensing-items/schema/licensing-item.schema';
import { ProcessStep } from './process-steps/schema/process-step.schema';
import { Service } from './services/schema/service.schema';
import { Country, CountryRegion } from './countries/schema/country.schema';
import { ContactMessage } from './contact-messages/schema/contact-message.schema';
import { HostingConfig } from './hosting-config/schema/hosting-config.schema';

/**
 * Build a TypeORM DataSource that registers all entities.
 * Uses the same connection parameters as the NestJS app.
 */
function createDataSource(): DataSource {
  return new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'postgres',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USERNAME || 'app_user',
    password: process.env.DB_PASSWORD || 'strong_password',
    database: process.env.DB_NAME || 'app_db',
    entities: [
      HomePageContent,
      StatItem,
      LicensingItem,
      ProcessStep,
      Service,
      Country,
      ContactMessage,
      HostingConfig,
    ],
    synchronize: false,
    logging: false,
  });
}

// ── Seed Data ──────────────────────────────────────────────────────

const HOME_PAGE_CONTENT: Partial<HomePageContent> = {
  id: 1,
  hero_background_image_en: '/Hero-image.webp',
  hero_background_image_ar: '/Hero-image.webp',
  hero_badge_en: 'Trusted & Certified',
  hero_badge_ar: 'موثوق ومعتمد',
  hero_heading_en: 'Premier Recruitment & Manpower Services',
  hero_heading_ar: 'أفضل شركة استقدام عمالة بالمملكة',
  hero_highlight_text_en: 'Manpower Services',
  hero_highlight_text_ar: 'عمالة بالمملكة',
  hero_description_en:
    "One of the Kingdom's leading manpower recruitment companies operating to the highest international and professional standards.",
  hero_description_ar:
    'يعتبر من أفضل شركات استقدام العمالة بالمملكة بمعايير دولية ومهنية عالية',
  hero_license_en:
    'Licensed by the Ministry of Human Resources & Social Development and the Musaned platform',
  hero_license_ar: 'مرخص من وزارة الموارد البشرية والتنمية الاجتماعية ومنصة مساند',
  hero_cta_primary_en: 'Contact Us',
  hero_cta_primary_ar: 'تواصل معنا',
  hero_whatsapp_number: '966500000000',
  hero_cta_whatsapp_en: 'WhatsApp',
  hero_cta_whatsapp_ar: 'واتساب',
  stats_label_en: 'Our Numbers',
  stats_label_ar: 'إحصائياتنا',
  stats_heading_en: 'Numbers That Speak of Trust',
  stats_heading_ar: 'أرقام تتحدث عن الثقة',
  stats_description_en:
    'Years of experience and commitment in global manpower recruitment — serving clients across the Kingdom.',
  stats_description_ar: 'سنوات من الخبرة والالتزام في مجال استقدام العمالة حول العالم',
  licensing_label_en: 'Licenses & Certifications',
  licensing_label_ar: 'تراخيص واعتمادات',
  licensing_heading_en: 'Officially Accredited',
  licensing_heading_ar: 'معتمدون رسمياً',
  licensing_description_en:
    'Operating under official oversight and licenses to ensure the highest standards of quality and reliability.',
  licensing_description_ar: 'نعمل تحت إشراف ورخص رسمية لضمان أعلى معايير الجودة والموثوقية',
  process_label_en: 'How It Works',
  process_label_ar: 'كيف نعمل',
  process_heading_en: 'Simple, Transparent Process',
  process_heading_ar: 'عملية بسيطة وشفافة',
  process_description_en:
    'From your request to worker arrival — we manage every step with care and professionalism.',
  process_description_ar: 'من طلبك إلى وصول العامل — ندير كل خطوة بعناية واحترافية',
  services_header_label_en: 'What We Offer',
  services_header_label_ar: 'خدماتنا',
  services_header_heading_en: 'Comprehensive Recruitment Solutions',
  services_header_heading_ar: 'حلول استقدام شاملة',
  services_header_description_en:
    'From domestic staffing to corporate workforce solutions — we cover the full spectrum of recruitment needs.',
  services_header_description_ar: 'من العمالة المنزلية إلى حلول القوى العاملة للشركات — نغطي جميع احتياجات الاستقدام',
  countries_header_label_en: 'Source Countries',
  countries_header_label_ar: 'الدول المصدرة',
  countries_header_heading_en: 'Global Reach, Local Expertise',
  countries_header_heading_ar: 'انتشار عالمي وخبرة محلية',
  countries_header_description_en:
    'We partner with trusted agencies across 15+ countries to bring you the best talent from around the world.',
  countries_header_description_ar: 'نحن نتعاون مع وكالات موثوقة في أكثر من ١٥ دولة لتقديم أفضل الكفاءات من جميع أنحاء العالم',
};

const STAT_ITEMS: Partial<StatItem>[] = [
  {
    icon: 'FiUsers',
    target: 10000,
    suffix: '+',
    label_en: 'Workers Recruited',
    label_ar: 'عامل تم استقدامهم',
    sort_order: 1,
  },
  {
    icon: 'FiMapPin',
    target: 15,
    suffix: '+',
    label_en: 'Source Countries',
    label_ar: 'دولة مصدرة للعمالة',
    sort_order: 2,
  },
  {
    icon: 'FiClock',
    target: 10,
    suffix: '+',
    label_en: 'Years of Experience',
    label_ar: 'سنوات من الخبرة',
    sort_order: 3,
  },
  {
    icon: 'FiStar',
    target: 98,
    suffix: '%',
    label_en: 'Client Satisfaction',
    label_ar: 'نسبة رضا العملاء',
    sort_order: 4,
  },
];

const LICENSING_ITEMS: Partial<LicensingItem>[] = [
  {
    icon: 'FiShield',
    title_en: 'Ministry of Human Resources & Social Development',
    title_ar: 'وزارة الموارد البشرية والتنمية الاجتماعية',
    desc_en: 'Officially licensed by the Ministry to provide recruitment services across the Kingdom of Saudi Arabia.',
    desc_ar: 'مرخصون ومعتمدون رسمياً من الوزارة لتقديم خدمات الاستقدام في جميع أنحاء المملكة',
    tag_en: 'Official License',
    tag_ar: 'ترخيص رسمي',
    sort_order: 1,
  },
  {
    icon: 'FiCheckCircle',
    title_en: 'Musaned Platform',
    title_ar: 'منصة مساند',
    desc_en: "Registered and fully accredited on the Musaned e-recruitment platform — Saudi Arabia's official domestic worker portal.",
    desc_ar: 'مسجلون ومعتمدون بالكامل في منصة مساند للاستقدام الإلكتروني — البوابة الرسمية للعمالة المنزلية',
    tag_en: 'Accredited Platform',
    tag_ar: 'منصة معتمدة',
    sort_order: 2,
  },
  {
    icon: 'FiSettings',
    title_en: 'International Quality Standards',
    title_ar: 'معايير جودة دولية',
    desc_en: 'We adhere to the highest professional and international standards with rigorous vetting and compliance protocols.',
    desc_ar: 'نلتزم بأعلى المعايير المهنية والدولية مع برامج فحص صارمة وبروتوكولات امتثال',
    tag_en: 'High Quality',
    tag_ar: 'جودة عالية',
    sort_order: 3,
  },
];

const PROCESS_STEPS: Partial<ProcessStep>[] = [
  {
    step_number: 1,
    title_en: 'Submit Request',
    title_ar: 'تقديم الطلب',
    desc_en: 'Tell us your requirements — we will help you choose the right profile.',
    desc_ar: 'أخبرنا بمتطلباتك — وسنساعدك في اختيار المرشح المناسب',
    sort_order: 1,
  },
  {
    step_number: 2,
    title_en: 'Select Candidates',
    title_ar: 'اختيار المرشحين',
    desc_en: 'Browse and select from pre-vetted candidates matched to your needs.',
    desc_ar: 'تصفح واختر من بين المرشحين المعتمدين المطابقين لاحتياجاتك',
    sort_order: 2,
  },
  {
    step_number: 3,
    title_en: 'Visa & Processing',
    title_ar: 'التأشيرة والإجراءات',
    desc_en: 'We handle all visa paperwork, government approvals, and travel arrangements.',
    desc_ar: 'نتولى جميع أوراق التأشيرة والموافقات الحكومية وترتيبات السفر',
    sort_order: 3,
  },
  {
    step_number: 4,
    title_en: 'Arrival & Handover',
    title_ar: 'القدوم والتسليم',
    desc_en: 'Worker arrives, we handle orientation and post-placement follow-up.',
    desc_ar: 'يصل العامل ونتولى التوجيه والمتابعة بعد التسليم',
    sort_order: 4,
  },
];

const SERVICES: Partial<Service>[] = [
  {
    icon: 'FiBriefcase',
    title_en: 'Company Formation',
    title_ar: 'تأسيس الشركات',
    desc_en:
      'Complete company setup from registration to licensing with full legal support',
    desc_ar: 'إعداد الشركة بالكامل من التسجيل إلى الترخيص مع دعم قانوني كامل',
    button_label_en: 'Learn More',
    button_label_ar: 'اعرف المزيد',
    metric_value: '500',
    metric_suffix: '+',
    metric_label_en: 'Companies Formed',
    metric_label_ar: 'شركة مؤسسة',
    is_active: true,
    sort_order: 1,
  },
  {
    icon: 'FiFileText',
    title_en: 'License Renewal',
    title_ar: 'تجديد الرخصة',
    desc_en: 'Hassle-free license renewal service with document preparation',
    desc_ar: 'خدمة تجديد رخصة بدون عناء مع إعداد المستندات',
    button_label_en: 'Learn More',
    button_label_ar: 'اعرف المزيد',
    metric_value: '1200',
    metric_suffix: '+',
    metric_label_en: 'Licenses Renewed',
    metric_label_ar: 'رخصة مجددة',
    is_active: true,
    sort_order: 2,
  },
  {
    icon: 'FiGlobe',
    title_en: 'Visa Services',
    title_ar: 'خدمات التأشيرة',
    desc_en: 'Employment and residency visa processing for your team',
    desc_ar: 'معالجة تأشيرات العمل والإقامة لفريقك',
    button_label_en: 'Learn More',
    button_label_ar: 'اعرف المزيد',
    metric_value: '3000',
    metric_suffix: '+',
    metric_label_en: 'Visas Processed',
    metric_label_ar: 'تأشيرة معالجة',
    is_active: true,
    sort_order: 3,
  },
];

const COUNTRIES: Partial<Country>[] = [
  {
    flag_emoji: '🇸🇦',
    name_en: 'Saudi Arabia',
    name_ar: 'المملكة العربية السعودية',
    specialty: 'GCC Hub',
    region: CountryRegion.ASIA,
    workers_label: 'Local Experts',
    is_active: true,
    sort_order: 1,
  },
  {
    flag_emoji: '🇦🇪',
    name_en: 'United Arab Emirates',
    name_ar: 'الإمارات العربية المتحدة',
    specialty: 'Free Zones',
    region: CountryRegion.ASIA,
    workers_label: 'Free Zone Specialists',
    is_active: true,
    sort_order: 2,
  },
  {
    flag_emoji: '🇰🇼',
    name_en: 'Kuwait',
    name_ar: 'الكويت',
    specialty: 'Local Partnerships',
    region: CountryRegion.ASIA,
    workers_label: 'Sponsor Services',
    is_active: true,
    sort_order: 3,
  },
  {
    flag_emoji: '🇪🇬',
    name_en: 'Egypt',
    name_ar: 'مصر',
    specialty: 'North Africa Gateway',
    region: CountryRegion.AFRICA,
    workers_label: 'Regional Hub',
    is_active: true,
    sort_order: 4,
  },
];

// ── Seed Functions ─────────────────────────────────────────────────

async function seedHomePageContent(ds: DataSource): Promise<HomePageContent> {
  const repo = ds.getRepository(HomePageContent);
  const existing = await repo.findOne({ where: { id: 1 } });
  if (existing) {
    console.log('  ⏭  HomePageContent (id=1) already exists — skipping');
    return existing;
  }

  // Check if a row exists with a wrong id (from a previous broken seed)
  const anyRow = await repo.findOne({ where: {}, order: { id: 'DESC' } });
  if (anyRow) {
    await repo.query(`UPDATE home_page_content SET id = 1 WHERE id = $1`, [
      anyRow.id,
    ]);
    await repo.query(
      `SELECT setval(pg_get_serial_sequence('home_page_content', 'id'), 1, true)`,
    );
    console.log('  ✅ HomePageContent (id=1) fixed');
    return (await repo.findOne({ where: { id: 1 } }))!;
  }

  const saved = await repo.save(HOME_PAGE_CONTENT);

  if (saved.id !== 1) {
    await repo.query(`UPDATE home_page_content SET id = 1 WHERE id = $1`, [
      saved.id,
    ]);
    await repo.query(
      `SELECT setval(pg_get_serial_sequence('home_page_content', 'id'), 1, true)`,
    );
  }

  console.log('  ✅ HomePageContent (id=1) seeded');
  return (await repo.findOne({ where: { id: 1 } }))!;
}

async function seedStatItems(ds: DataSource): Promise<void> {
  const repo = ds.getRepository(StatItem);
  const count = await repo.count();
  if (count > 0) {
    console.log(`  ⏭  StatItems already exist (${count} records) — skipping`);
    return;
  }
  const items = STAT_ITEMS.map((s) => ({ ...s, homePageContentId: 1 }));
  await repo.save(items);
  console.log(`  ✅ ${items.length} StatItems seeded`);
}

async function seedLicensingItems(ds: DataSource): Promise<void> {
  const repo = ds.getRepository(LicensingItem);
  const count = await repo.count();
  if (count > 0) {
    console.log(
      `  ⏭  LicensingItems already exist (${count} records) — skipping`,
    );
    return;
  }
  const items = LICENSING_ITEMS.map((s) => ({ ...s, homePageContentId: 1 }));
  await repo.save(items);
  console.log(`  ✅ ${items.length} LicensingItems seeded`);
}

async function seedProcessSteps(ds: DataSource): Promise<void> {
  const repo = ds.getRepository(ProcessStep);
  const count = await repo.count();
  if (count > 0) {
    console.log(
      `  ⏭  ProcessSteps already exist (${count} records) — skipping`,
    );
    return;
  }
  const items = PROCESS_STEPS.map((s) => ({ ...s, homePageContentId: 1 }));
  await repo.save(items);
  console.log(`  ✅ ${items.length} ProcessSteps seeded`);
}

async function seedServices(ds: DataSource): Promise<void> {
  const repo = ds.getRepository(Service);
  const count = await repo.count();
  if (count > 0) {
    console.log(`  ⏭  Services already exist (${count} records) — skipping`);
    return;
  }
  await repo.save(SERVICES);
  console.log(`  ✅ ${SERVICES.length} Services seeded`);
}

async function seedCountries(ds: DataSource): Promise<void> {
  const repo = ds.getRepository(Country);
  const count = await repo.count();
  if (count > 0) {
    console.log(`  ⏭  Countries already exist (${count} records) — skipping`);
    return;
  }
  await repo.save(COUNTRIES);
  console.log(`  ✅ ${COUNTRIES.length} Countries seeded`);
}

async function seedHostingConfig(ds: DataSource): Promise<void> {
  const repo = ds.getRepository(HostingConfig);

  // Ensure table exists (seed runs with synchronize: false)
  await repo.query(`
    CREATE TABLE IF NOT EXISTS hosting_config (
      id SERIAL PRIMARY KEY,
      expiration_date TIMESTAMP NOT NULL,
      last_notified_at TIMESTAMP,
      is_active BOOLEAN NOT NULL DEFAULT true,
      "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
      "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);

  const existing = await repo.findOne({ where: { id: 1 } });
  if (existing) {
    console.log('  ⏭  HostingConfig (id=1) already exists — skipping');
    return;
  }

  const defaultExpiration = new Date();
  defaultExpiration.setDate(defaultExpiration.getDate() + 30);

  const config = repo.create({
    id: 1,
    expiration_date: defaultExpiration,
    is_active: true,
  });
  await repo.save(config);

  // Ensure id=1
  if (config.id !== 1) {
    await repo.query(`UPDATE hosting_config SET id = 1 WHERE id = $1`, [
      config.id,
    ]);
    await repo.query(
      `SELECT setval(pg_get_serial_sequence('hosting_config', 'id'), 1, true)`,
    );
  }

  console.log('  ✅ HostingConfig (id=1) seeded — expires in 30 days');
}

// ── Main ───────────────────────────────────────────────────────────

/**
 * Fix orphaned data from previous broken seeds:
 * - Ensure the single HomePageContent row has id=1
 * - Reparent any child rows that reference a wrong home_page_content_id
 */
async function fixOrphanedData(ds: DataSource): Promise<void> {
  const hpcRepo = ds.getRepository(HomePageContent);

  const correct = await hpcRepo.findOne({ where: { id: 1 } });
  if (correct) return; // All good

  const anyRow = await hpcRepo.findOne({ where: {}, order: { id: 'DESC' } });
  if (!anyRow) return; // Nothing to fix

  const wrongId = anyRow.id;
  await hpcRepo.query(`UPDATE home_page_content SET id = 1 WHERE id = $1`, [
    wrongId,
  ]);
  await hpcRepo.query(
    `SELECT setval(pg_get_serial_sequence('home_page_content', 'id'), 1, true)`,
  );

  // Reparent child rows
  await ds
    .getRepository(StatItem)
    .query(
      `UPDATE stat_items SET home_page_content_id = 1 WHERE home_page_content_id = $1`,
      [wrongId],
    );
  await ds
    .getRepository(LicensingItem)
    .query(
      `UPDATE licensing_items SET home_page_content_id = 1 WHERE home_page_content_id = $1`,
      [wrongId],
    );
  await ds
    .getRepository(ProcessStep)
    .query(
      `UPDATE process_steps SET home_page_content_id = 1 WHERE home_page_content_id = $1`,
      [wrongId],
    );

  console.log(`  🔧 Fixed orphaned data (id ${wrongId} → 1)`);
}

async function main(): Promise<void> {
  console.log('🌱 Starting database seed...\n');

  const dataSource = createDataSource();
  await dataSource.initialize();
  console.log('✅ Connected to database\n');

  try {
    console.log('Seeding tables:');
    await fixOrphanedData(dataSource);
    await seedHomePageContent(dataSource);
    await seedStatItems(dataSource);
    await seedLicensingItems(dataSource);
    await seedProcessSteps(dataSource);
    await seedServices(dataSource);
    await seedCountries(dataSource);
    await seedHostingConfig(dataSource);
    console.log('\n🎉 Seed completed successfully');
  } catch (error) {
    console.error('\n❌ Seed failed:', error);
    process.exit(1);
  } finally {
    await dataSource.destroy();
  }
}

main();
