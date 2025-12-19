import { IsOptional, IsNumber, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateVoitureDto {
  @IsOptional()
  @IsString()
  marque?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  prix?: number;

  @IsOptional()
  @IsString()
  modele?: string;
}
