import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * Independent service card displayed on the home page.
 * Not tied to HomePageContent — managed separately.
 */
@Entity('services')
export class Service {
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
  button_label_en?: string;

  @Column({ nullable: true })
  button_label_ar?: string;

  @Column({ nullable: true })
  metric_value?: string;

  @Column({ nullable: true })
  metric_suffix?: string;

  @Column({ nullable: true })
  metric_label_en?: string;

  @Column({ nullable: true })
  metric_label_ar?: string;

  @Column({ default: true })
  is_active: boolean;

  @Column({ type: 'int', default: 0 })
  sort_order: number;

  // ── Audit Columns ─────────────────────────────────────────────
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
