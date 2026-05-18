import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { HomePageContent } from '../../home-page-content/schema/home-page-content.schema';

/**
 * Individual licensing item displayed on the home page.
 * Belongs to a single HomePageContent row.
 */
@Entity('licensing_items')
export class LicensingItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  icon?: string;

  @Column({ nullable: true })
  title_en?: string;

  @Column({ nullable: true })
  title_ar?: string;

  @Column({ type: 'text', nullable: true })
  desc_en?: string;

  @Column({ type: 'text', nullable: true })
  desc_ar?: string;

  @Column({ nullable: true })
  tag_en?: string;

  @Column({ nullable: true })
  tag_ar?: string;

  @Column({ type: 'int', default: 0 })
  sort_order: number;

  // ── Relation ──────────────────────────────────────────────────
  @ManyToOne(
    () => HomePageContent,
    (homePageContent) => homePageContent.licensingItems,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn({ name: 'home_page_content_id' })
  homePageContent: HomePageContent;

  @Column({ name: 'home_page_content_id', nullable: true })
  homePageContentId: number;

  // ── Audit Columns ─────────────────────────────────────────────
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
