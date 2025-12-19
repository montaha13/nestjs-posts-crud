import { Entity, ObjectIdColumn, Column, BeforeInsert } from 'typeorm';
import { ObjectId } from 'mongodb';

@Entity()
export class Voiture {
  @ObjectIdColumn()
  id: ObjectId;

  @Column()
  marque: string;

  @Column()
  modele: string;

  @Column()
  prix: number;

  @Column()
  dateCreation: Date;

  @BeforeInsert()
  initDate() {
    this.dateCreation = new Date();
  }
}
