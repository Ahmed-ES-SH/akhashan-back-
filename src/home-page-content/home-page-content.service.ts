import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HomePageContent } from './schema/home-page-content.schema';
import { UpdateHomePageContentDto } from './dto/home-page-content.dto';
import { HeroImageUploadResponseDto } from './dto/home-page-content-upload-response.dto';
import {
  HomePageContentResponseDto,
  HeroResponseDto,
  StatsSectionResponseDto,
  StatItemResponseDto,
  LicensingSectionResponseDto,
  LicensingItemResponseDto,
  ProcessSectionResponseDto,
  ProcessStepResponseDto,
  SectionHeaderResponseDto,
} from './dto/home-page-content-response.dto';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Supported locale codes for public API responses.
 */
export type Locale = 'en' | 'ar';

@Injectable()
export class HomePageContentService {
  private readonly logger = new Logger(HomePageContentService.name);

  constructor(
    @InjectRepository(HomePageContent)
    private readonly homePageContentRepository: Repository<HomePageContent>,
  ) {}

  /**
   * Returns the single HomePageContent row (id=1).
   * Throws NotFoundException if no row exists yet.
   */
  async findOne(): Promise<HomePageContent> {
    const entity = await this.homePageContentRepository.findOne({
      where: { id: 1 },
      relations: ['statItems', 'licensingItems', 'processSteps'],
      order: {
        statItems: { sort_order: 'ASC' },
        licensingItems: { sort_order: 'ASC' },
        processSteps: { sort_order: 'ASC' },
      },
    });

    if (!entity) {
      throw new NotFoundException(
        'Home page content not found. Run the seed command first.',
      );
    }

    return entity;
  }

  /**
   * Returns locale-filtered home page content for the public API.
   * Maps DB entity fields to a clean nested structure with only the
   * requested locale's text (en or ar).
   */
  async findPublic(locale: Locale): Promise<HomePageContentResponseDto> {
    const entity = await this.findOne();

    // ── Hero ──────────────────────────────────────────────────
    const hero: HeroResponseDto = {
      background_image:
        locale === 'en'
          ? entity.hero_background_image_en
          : entity.hero_background_image_ar,
      badge: locale === 'en' ? entity.hero_badge_en : entity.hero_badge_ar,
      heading:
        locale === 'en' ? entity.hero_heading_en : entity.hero_heading_ar,
      highlight_text:
        locale === 'en'
          ? entity.hero_highlight_text_en
          : entity.hero_highlight_text_ar,
      description:
        locale === 'en'
          ? entity.hero_description_en
          : entity.hero_description_ar,
      license:
        locale === 'en' ? entity.hero_license_en : entity.hero_license_ar,
      cta_primary:
        locale === 'en'
          ? entity.hero_cta_primary_en
          : entity.hero_cta_primary_ar,
      whatsapp_number: entity.hero_whatsapp_number,
      cta_whatsapp:
        locale === 'en'
          ? entity.hero_cta_whatsapp_en
          : entity.hero_cta_whatsapp_ar,
    };

    // ── Stats ─────────────────────────────────────────────────
    const statItems: StatItemResponseDto[] = entity.statItems.map((item) => ({
      icon: item.icon,
      target: item.target ?? undefined,
      suffix: item.suffix,
      label: locale === 'en' ? item.label_en : item.label_ar,
    }));

    const stats: StatsSectionResponseDto = {
      label: locale === 'en' ? entity.stats_label_en : entity.stats_label_ar,
      heading:
        locale === 'en' ? entity.stats_heading_en : entity.stats_heading_ar,
      description:
        locale === 'en'
          ? entity.stats_description_en
          : entity.stats_description_ar,
      items: statItems,
    };

    // ── Licensing ─────────────────────────────────────────────
    const licensingItems: LicensingItemResponseDto[] =
      entity.licensingItems.map((item) => ({
        icon: item.icon,
        title: locale === 'en' ? item.title_en : item.title_ar,
        desc: locale === 'en' ? item.desc_en : item.desc_ar,
        tag: locale === 'en' ? item.tag_en : item.tag_ar,
      }));

    const licensing: LicensingSectionResponseDto = {
      label:
        locale === 'en' ? entity.licensing_label_en : entity.licensing_label_ar,
      heading:
        locale === 'en'
          ? entity.licensing_heading_en
          : entity.licensing_heading_ar,
      description:
        locale === 'en'
          ? entity.licensing_description_en
          : entity.licensing_description_ar,
      items: licensingItems,
    };

    // ── Process ───────────────────────────────────────────────
    const processItems: ProcessStepResponseDto[] = entity.processSteps.map(
      (item) => ({
        step_number: item.step_number,
        title: locale === 'en' ? item.title_en : item.title_ar,
        desc: locale === 'en' ? item.desc_en : item.desc_ar,
      }),
    );

    const process: ProcessSectionResponseDto = {
      label:
        locale === 'en' ? entity.process_label_en : entity.process_label_ar,
      heading:
        locale === 'en' ? entity.process_heading_en : entity.process_heading_ar,
      description:
        locale === 'en'
          ? entity.process_description_en
          : entity.process_description_ar,
      items: processItems,
    };

    // ── Services Header ───────────────────────────────────────
    const services_header: SectionHeaderResponseDto = {
      label:
        locale === 'en'
          ? entity.services_header_label_en
          : entity.services_header_label_ar,
      heading:
        locale === 'en'
          ? entity.services_header_heading_en
          : entity.services_header_heading_ar,
      description:
        locale === 'en'
          ? entity.services_header_description_en
          : entity.services_header_description_ar,
    };

    // ── Countries Header ──────────────────────────────────────
    const countries_header: SectionHeaderResponseDto = {
      label:
        locale === 'en'
          ? entity.countries_header_label_en
          : entity.countries_header_label_ar,
      heading:
        locale === 'en'
          ? entity.countries_header_heading_en
          : entity.countries_header_heading_ar,
      description:
        locale === 'en'
          ? entity.countries_header_description_en
          : entity.countries_header_description_ar,
    };

    return {
      hero,
      stats,
      licensing,
      process,
      services_header,
      countries_header,
    };
  }

  /**
   * Updates the existing HomePageContent row (id=1).
   * Throws NotFoundException if no row exists yet.
   */
  async update(dto: UpdateHomePageContentDto): Promise<HomePageContent> {
    const entity = await this.findOne();

    Object.assign(entity, dto);

    return this.homePageContentRepository.save(entity);
  }

  /**
   * Seeds initial data if no HomePageContent row exists.
   * Idempotent — safe to run multiple times.
   */
  async seed(): Promise<HomePageContent> {
    const existing = await this.homePageContentRepository.findOne({
      where: { id: 1 },
    });

    if (existing) {
      return existing;
    }

    const defaults: Partial<HomePageContent> = {
      id: 1,
      hero_background_image_en: '/Hero-image.webp',
      hero_background_image_ar: '/Hero-image.webp',
      hero_badge_en: 'Trusted & Certified',
      hero_badge_ar: 'موثوق ومعتمد',
      hero_heading_en: 'Your text here with',
      hero_heading_ar: 'النص الخاص بك هنا مع',
      hero_highlight_text_en: 'highlighted',
      hero_highlight_text_ar: 'مميز',
      hero_description_en:
        'Description text with <span class="highlight">highlight</span>',
      hero_description_ar: 'نص الوصف مع <span class="highlight">تمييز</span>',
      hero_license_en: 'Licensed text',
      hero_license_ar: 'نص مرخص',
      hero_cta_primary_en: 'Contact Us',
      hero_cta_primary_ar: 'اتصل بنا',
      hero_whatsapp_number: '966XXXXXXXXX',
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
      licensing_description_en: 'Complete licensing support',
      licensing_description_ar: 'دعم ترخيص شامل',
      process_label_en: 'Process',
      process_label_ar: 'العملية',
      process_heading_en: 'How It Works',
      process_heading_ar: 'كيف يعمل',
      process_description_en: 'Simple steps to get started',
      process_description_ar: 'خطوات بسيطة للبدء',
      services_header_label_en: 'Services',
      services_header_label_ar: 'الخدمات',
      services_header_heading_en: 'Our Services',
      services_header_heading_ar: 'خدماتنا',
      services_header_description_en: 'Explore what we offer',
      services_header_description_ar: 'استكشف ما نقدمه',
      countries_header_label_en: 'Countries',
      countries_header_label_ar: 'الدول',
      countries_header_heading_en: 'Destinations',
      countries_header_heading_ar: 'الوجهات',
      countries_header_description_en: 'Countries we serve',
      countries_header_description_ar: 'الدول التي نخدمها',
    };

    return this.homePageContentRepository.save(defaults);
  }

  /**
   * Returns only the WhatsApp number from home page content.
   * Public-facing — useful for lightweight header/footer calls.
   */
  async getWhatsAppNumber(): Promise<{ whatsapp_number: string | null }> {
    const entity = await this.findOne();
    return { whatsapp_number: entity.hero_whatsapp_number ?? null };
  }

  async uploadHeroImages(files: {
    image_en?: Express.Multer.File;
    image_ar?: Express.Multer.File;
  }): Promise<HeroImageUploadResponseDto> {
    const entity = await this.findOne();

    // Capture old image paths before updating so we can delete them after save
    const oldImageEn = entity.hero_background_image_en;
    const oldImageAr = entity.hero_background_image_ar;

    const response: HeroImageUploadResponseDto = {};

    if (files.image_en) {
      entity.hero_background_image_en = `/uploads/hero/${files.image_en.filename}`;
      response.imageUrl_en = entity.hero_background_image_en;
    }

    if (files.image_ar) {
      entity.hero_background_image_ar = `/uploads/hero/${files.image_ar.filename}`;
      response.imageUrl_ar = entity.hero_background_image_ar;
    }

    await this.homePageContentRepository.save(entity);

    // Delete old images after successful DB update
    if (files.image_en && oldImageEn) {
      this.deleteImageFile(oldImageEn);
    }

    if (files.image_ar && oldImageAr) {
      this.deleteImageFile(oldImageAr);
    }

    return response;
  }

  /**
   * Deletes an image file from disk.
   * Gracefully handles ENOENT (file already removed) by logging a warning.
   */
  private deleteImageFile(filePath: string): void {
    // Strip leading slash to get relative path from project root
    const relativePath = filePath.startsWith('/') ? filePath.slice(1) : filePath;
    const absolutePath = path.join(process.cwd(), relativePath);

    try {
      fs.unlinkSync(absolutePath);
    } catch (err: unknown) {
      const error = err as NodeJS.ErrnoException;
      if (error.code === 'ENOENT') {
        this.logger.warn(
          `Old image file already missing, skipping delete: ${relativePath}`,
        );
      } else {
        this.logger.error(
          `Failed to delete old image file: ${relativePath}`,
          error.message,
        );
      }
    }
  }
}
