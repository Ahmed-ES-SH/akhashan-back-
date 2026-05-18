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
 * Individual process step displayed on the home page.
 * Belongs to a single HomePageContent row.
 */
@Entity('process_steps')
export class ProcessStep {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  step_number: number;

  @Column({ nullable: true })
  title_en?: string;

  @Column({ nullable: true })
  title_ar?: string;

  @Column({ type: 'text', nullable: true })
  desc_en?: string;

  @Column({ type: 'text', nullable: true })
  desc_ar?: string;

  @Column({ type: 'int', default: 0 })
  sort_order: number;

  // ── Relation ──────────────────────────────────────────────────
  @ManyToOne(
    () => HomePageContent,
    (homePageContent) => homePageContent.processSteps,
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
