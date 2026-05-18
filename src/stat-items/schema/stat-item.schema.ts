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
 * Individual stat item displayed on the home page (e.g. "10,000+ Happy Clients").
 * Belongs to a single HomePageContent row.
 */
@Entity('stat_items')
export class StatItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  icon?: string;

  @Column({ type: 'int', nullable: true })
  target?: number;

  @Column({ nullable: true })
  suffix?: string;

  @Column({ nullable: true })
  label_en?: string;

  @Column({ nullable: true })
  label_ar?: string;

  @Column({ type: 'int', default: 0 })
  sort_order: number;

  // ── Relation ──────────────────────────────────────────────────
  @ManyToOne(
    () => HomePageContent,
    (homePageContent) => homePageContent.statItems,
    {
      onDelete: 'CASCADE',
    },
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
