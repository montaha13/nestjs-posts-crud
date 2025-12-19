import { IsString, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateVoitureDto {
  @IsString()
  marque: string;

  @IsString()
  modele: string;

  @Type(() => Number)
  @IsNumber()
  prix: number;
}
