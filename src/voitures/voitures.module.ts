import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Voiture } from './voiture.entity';
import { VoituresService } from './voitures.service';
import { VoituresController } from './voitures.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Voiture])],
  providers: [VoituresService],
  controllers: [VoituresController],
})
export class VoituresModule {}
