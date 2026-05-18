import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * Region enum for countries.
 */
export enum CountryRegion {
  ASIA = 'asia',
  AFRICA = 'africa',
}

/**
 * Independent country record displayed on the home page.
 * Not tied to HomePageContent — managed separately.
 */
@Entity('countries')
export class Country {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  flag_emoji?: string;

  @Column({ nullable: true })
  name_en?: string;

  @Column({ nullable: true })
  name_ar?: string;

  @Column({ nullable: true })
  specialty?: string;

  @Column({
    type: 'enum',
    enum: CountryRegion,
    nullable: true,
  })
  region?: CountryRegion;

  @Column({ nullable: true })
  workers_label?: string;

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
