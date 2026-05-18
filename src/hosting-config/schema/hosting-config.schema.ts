import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * Single-row configuration table for hosting expiration tracking.
 * Always has id = 1.
 */
@Entity('hosting_config')
export class HostingConfig {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'timestamp' })
  expiration_date: Date;

  @Column({ type: 'timestamp', nullable: true })
  last_notified_at?: Date;

  @Column({ default: true })
  is_active: boolean;

  // ── Audit Columns ─────────────────────────────────────────────
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
