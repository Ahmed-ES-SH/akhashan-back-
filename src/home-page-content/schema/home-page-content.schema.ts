import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { StatItem } from '../../stat-items/schema/stat-item.schema';
import { LicensingItem } from '../../licensing-items/schema/licensing-item.schema';
import { ProcessStep } from '../../process-steps/schema/process-step.schema';

/**
 * Single-row table (id = 1) that holds all home page content.
 * All text fields are bilingual (_en / _ar).
 * Hero background images use two separate fields for EN/AR.
 */
@Entity('home_page_content')
export class HomePageContent {
  @PrimaryGeneratedColumn()
  id: number;

  // ── Hero Section ──────────────────────────────────────────────
  @Column({ nullable: true })
  hero_background_image_en?: string;

  @Column({ nullable: true })
  hero_background_image_ar?: string;

  @Column({ nullable: true })
  hero_badge_en?: string;

  @Column({ nullable: true })
  hero_badge_ar?: string;

  @Column({ type: 'text', nullable: true })
  hero_heading_en?: string;

  @Column({ type: 'text', nullable: true })
  hero_heading_ar?: string;

  @Column({ nullable: true })
  hero_highlight_text_en?: string;

  @Column({ nullable: true })
  hero_highlight_text_ar?: string;

  @Column({ type: 'text', nullable: true })
  hero_description_en?: string;

  @Column({ type: 'text', nullable: true })
  hero_description_ar?: string;

  @Column({ nullable: true })
  hero_license_en?: string;

  @Column({ nullable: true })
  hero_license_ar?: string;

  @Column({ nullable: true })
  hero_cta_primary_en?: string;

  @Column({ nullable: true })
  hero_cta_primary_ar?: string;

  @Column({ nullable: true })
  hero_whatsapp_number?: string;

  @Column({ nullable: true })
  hero_cta_whatsapp_en?: string;

  @Column({ nullable: true })
  hero_cta_whatsapp_ar?: string;

  // ── Stats Section ─────────────────────────────────────────────
  @Column({ nullable: true })
  stats_label_en?: string;

  @Column({ nullable: true })
  stats_label_ar?: string;

  @Column({ nullable: true })
  stats_heading_en?: string;

  @Column({ nullable: true })
  stats_heading_ar?: string;

  @Column({ type: 'text', nullable: true })
  stats_description_en?: string;

  @Column({ type: 'text', nullable: true })
  stats_description_ar?: string;

  // ── Licensing Section ─────────────────────────────────────────
  @Column({ nullable: true })
  licensing_label_en?: string;

  @Column({ nullable: true })
  licensing_label_ar?: string;

  @Column({ nullable: true })
  licensing_heading_en?: string;

  @Column({ nullable: true })
  licensing_heading_ar?: string;

  @Column({ type: 'text', nullable: true })
  licensing_description_en?: string;

  @Column({ type: 'text', nullable: true })
  licensing_description_ar?: string;

  // ── Process Section ───────────────────────────────────────────
  @Column({ nullable: true })
  process_label_en?: string;

  @Column({ nullable: true })
  process_label_ar?: string;

  @Column({ nullable: true })
  process_heading_en?: string;

  @Column({ nullable: true })
  process_heading_ar?: string;

  @Column({ type: 'text', nullable: true })
  process_description_en?: string;

  @Column({ type: 'text', nullable: true })
  process_description_ar?: string;

  // ── Services Header ───────────────────────────────────────────
  @Column({ nullable: true })
  services_header_label_en?: string;

  @Column({ nullable: true })
  services_header_label_ar?: string;

  @Column({ nullable: true })
  services_header_heading_en?: string;

  @Column({ nullable: true })
  services_header_heading_ar?: string;

  @Column({ type: 'text', nullable: true })
  services_header_description_en?: string;

  @Column({ type: 'text', nullable: true })
  services_header_description_ar?: string;

  // ── Countries Header ──────────────────────────────────────────
  @Column({ nullable: true })
  countries_header_label_en?: string;

  @Column({ nullable: true })
  countries_header_label_ar?: string;

  @Column({ nullable: true })
  countries_header_heading_en?: string;

  @Column({ nullable: true })
  countries_header_heading_ar?: string;

  @Column({ type: 'text', nullable: true })
  countries_header_description_en?: string;

  @Column({ type: 'text', nullable: true })
  countries_header_description_ar?: string;

  // ── Relations ─────────────────────────────────────────────────
  @OneToMany(() => StatItem, (statItem) => statItem.homePageContent, {
    cascade: true,
  })
  statItems: StatItem[];

  @OneToMany(
    () => LicensingItem,
    (licensingItem) => licensingItem.homePageContent,
    { cascade: true },
  )
  licensingItems: LicensingItem[];

  @OneToMany(() => ProcessStep, (processStep) => processStep.homePageContent, {
    cascade: true,
  })
  processSteps: ProcessStep[];

  // ── Audit Columns ─────────────────────────────────────────────
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
