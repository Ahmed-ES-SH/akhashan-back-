import 'dotenv/config';
import { DataSource } from 'typeorm';
import { HomePageContent } from './home-page-content/schema/home-page-content.schema';
import { StatItem } from './stat-items/schema/stat-item.schema';
import { LicensingItem } from './licensing-items/schema/licensing-item.schema';
import { ProcessStep } from './process-steps/schema/process-step.schema';
import { Service } from './services/schema/service.schema';
import { Country, CountryRegion } from './countries/schema/country.schema';
import { ContactMessage } from './contact-messages/schema/contact-message.schema';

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
  hero_heading_en: 'Your Trusted Partner for Business Setup',
  hero_heading_ar: 'شريكك الموثوق لتأسيس الأعمال',
  hero_highlight_text_en: 'Business Setup',
  hero_highlight_text_ar: 'تأسيس الأعمال',
  hero_description_en:
    'We provide comprehensive <strong>business licensing</strong> and company formation services across the GCC with expert guidance at every step.',
  hero_description_ar:
    'نقدم خدمات <strong>الترخيص التجاري</strong> وتأسيس الشركات الشاملة في دول الخليج مع إرشاد خبراء في كل خطوة.',
  hero_license_en: 'Licensed & Regulated by Official Authorities',
  hero_license_ar: 'مرخص ومنظم من الجهات الرسمية',
  hero_cta_primary_en: 'Get Started',
  hero_cta_primary_ar: 'ابدأ الآن',
  hero_whatsapp_number: '966500000000',
  hero_cta_whatsapp_en: 'WhatsApp',
  hero_cta_whatsapp_ar: 'واتساب',
  stats_label_en: 'Our Numbers',
  stats_label_ar: 'أرقامنا',
  stats_heading_en: 'Trusted by Thousands',
  stats_heading_ar: 'موثوق من الآلاف',
  stats_description_en: 'We deliver excellence across every project',
  stats_description_ar: 'نقدم التميز في كل مشروع',
  licensing_label_en: 'Licensing',
  licensing_label_ar: 'الترخيص',
  licensing_heading_en: 'Licensing Services',
  licensing_heading_ar: 'خدمات الترخيص',
  licensing_description_en:
    'Complete licensing support for your business needs',
  licensing_description_ar: 'دعم ترخيص شامل لاحتياجات عملك',
  process_label_en: 'Process',
  process_label_ar: 'العملية',
  process_heading_en: 'How It Works',
  process_heading_ar: 'كيف يعمل',
  process_description_en: 'Simple steps to get your business up and running',
  process_description_ar: 'خطوات بسيطة لتشغيل عملك',
  services_header_label_en: 'Services',
  services_header_label_ar: 'الخدمات',
  services_header_heading_en: 'Our Services',
  services_header_heading_ar: 'خدماتنا',
  services_header_description_en:
    'Explore what we offer to help your business grow',
  services_header_description_ar: 'استكشف ما نقدمه لمساعدة عملك على النمو',
  countries_header_label_en: 'Countries',
  countries_header_label_ar: 'الدول',
  countries_header_heading_en: 'Destinations',
  countries_header_heading_ar: 'الوجهات',
  countries_header_description_en: 'Countries we serve with dedicated support',
  countries_header_description_ar: 'الدول التي نخدمها بدعم مخصص',
};

const STAT_ITEMS: Partial<StatItem>[] = [
  {
    icon: 'FiUsers',
    target: 10000,
    suffix: '+',
    label_en: 'Happy Clients',
    label_ar: 'عميل سعيد',
    sort_order: 1,
  },
  {
    icon: 'FiBriefcase',
    target: 500,
    suffix: '+',
    label_en: 'Projects Completed',
    label_ar: 'مشروع منجز',
    sort_order: 2,
  },
  {
    icon: 'FiGlobe',
    target: 15,
    suffix: '+',
    label_en: 'Countries Served',
    label_ar: 'دولة مخدومة',
    sort_order: 3,
  },
  {
    icon: 'FiAward',
    target: 99,
    suffix: '%',
    label_en: 'Success Rate',
    label_ar: 'نسبة النجاح',
    sort_order: 4,
  },
];

const LICENSING_ITEMS: Partial<LicensingItem>[] = [
  {
    icon: 'FiFileText',
    title_en: 'Commercial License',
    title_ar: 'رخصة تجارية',
    desc_en: 'Full commercial licensing for trading and business activities',
    desc_ar: 'ترخيص تجاري كامل لأنشطة التجارة والأعمال',
    tag_en: 'Popular',
    tag_ar: 'شائع',
    sort_order: 1,
  },
  {
    icon: 'FiSettings',
    title_en: 'Industrial License',
    title_ar: 'رخصة صناعية',
    desc_en: 'Manufacturing and industrial operation licensing',
    desc_ar: 'ترخيص العمليات الصناعية والتصنيعية',
    tag_en: '',
    tag_ar: '',
    sort_order: 2,
  },
  {
    icon: 'FiMonitor',
    title_en: 'Professional License',
    title_ar: 'رخصة مهنية',
    desc_en: 'Professional services and consultancy licensing',
    desc_ar: 'ترخيص الخدمات المهنية والاستشارات',
    tag_en: 'New',
    tag_ar: 'جديد',
    sort_order: 3,
  },
];

const PROCESS_STEPS: Partial<ProcessStep>[] = [
  {
    step_number: 1,
    title_en: 'Consultation',
    title_ar: 'الاستشارة',
    desc_en: 'Free initial consultation to understand your business needs',
    desc_ar: 'استشارة أولية مجانية لفهم احتياجات عملك',
    sort_order: 1,
  },
  {
    step_number: 2,
    title_en: 'Documentation',
    title_ar: 'التوثيق',
    desc_en: 'We prepare and handle all required paperwork',
    desc_ar: 'نقوم بإعداد ومعالجة جميع الأوراق المطلوبة',
    sort_order: 2,
  },
  {
    step_number: 3,
    title_en: 'Submission',
    title_ar: 'التقديم',
    desc_en: 'Submit applications to relevant government authorities',
    desc_ar: 'تقديم الطلبات للجهات الحكومية المختصة',
    sort_order: 3,
  },
  {
    step_number: 4,
    title_en: 'Approval & Launch',
    title_ar: 'الموافقة والإطلاق',
    desc_en: 'Receive your license and start your business operations',
    desc_ar: 'استلام رخصتك وبدء عمليات عملك',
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
    console.log('\n🎉 Seed completed successfully');
  } catch (error) {
    console.error('\n❌ Seed failed:', error);
    process.exit(1);
  } finally {
    await dataSource.destroy();
  }
}

main();
