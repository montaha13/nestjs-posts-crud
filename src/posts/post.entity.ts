import {
  Entity,
  ObjectIdColumn,
  Column,
  BeforeInsert,
} from 'typeorm';
import { ObjectId } from 'mongodb';

@Entity()
export class Post {
  @ObjectIdColumn()
  id: ObjectId;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column()
  created_at: Date;

  @Column()
  status: boolean;

  @BeforeInsert()
  initStatus() {
    this.status = true;
    this.created_at = new Date();
  }
}
