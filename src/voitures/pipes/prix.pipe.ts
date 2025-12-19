import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';
import { CreateVoitureDto } from '../dto/create-voiture.dto';

@Injectable()
export class PrixPipe implements PipeTransform {
  transform(value: CreateVoitureDto) {
    if (typeof value.prix !== 'number') {
      throw new BadRequestException('Le prix doit être un nombre');
    }
    return value;
  }
}
