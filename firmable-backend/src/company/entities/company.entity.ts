import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Company {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  abn: string;

  @Column({ nullable: true })
  legalName: string;

  @Column({ type: 'text', nullable: true })
  businessNames: string;

  @Column({ nullable: true })
  state: string;

  @Column({ nullable: true })
  postcode: string;

  @Column({ nullable: true })
  gstStatus: string;

  @Column({ nullable: true })
  entityType: string;

  @Column({ nullable: true })
  recordLastUpdatedDate: string;
}
