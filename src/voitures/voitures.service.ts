import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { Voiture } from './voiture.entity';
import { ObjectId } from 'mongodb';

@Injectable()
export class VoituresService {
  constructor(
    @InjectRepository(Voiture)
    private voitureRepo: MongoRepository<Voiture>,
  ) {}

  create(voiture: Partial<Voiture>) {
    const v = this.voitureRepo.create(voiture);
    return this.voitureRepo.save(v);
  }

  findAll() {
    return this.voitureRepo.find();
  }

  async update(id: string, data: Partial<Voiture>) {
  const voiture = await this.voitureRepo.findOneBy({ _id: new ObjectId(id) });
  if (!voiture) throw new NotFoundException('Voiture non trouvée');

  Object.assign(voiture, data);
  return this.voitureRepo.save(voiture);
}

async delete(id: string) {
  const voiture = await this.voitureRepo.findOneBy({ _id: new ObjectId(id) });
  if (!voiture) throw new NotFoundException('Voiture non trouvée');

  await this.voitureRepo.remove(voiture);
  return { message: 'Voiture supprimée' };
}

  async sumPrixByMarque() {
    return this.voitureRepo.aggregate([
      { $group: { _id: '$marque', total: { $sum: '$prix' } } }
    ]).toArray();
  }
}
