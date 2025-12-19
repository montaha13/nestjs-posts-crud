import { Controller, Get, Post, Put, Delete, Body, Param, UseInterceptors, UsePipes } from '@nestjs/common';
import { VoituresService } from './voitures.service';
import { CreateVoitureDto } from './dto/create-voiture.dto';
import { UpdateVoitureDto } from './dto/update-voiture.dto';
import { PrixPipe } from './pipes/prix.pipe';
import { PrixInterceptor } from './interceptors/prix.interceptor';

@Controller('voitures')
export class VoituresController {
  constructor(private readonly service: VoituresService) {}

  @Post()
  @UsePipes(PrixPipe)
  create(@Body() dto: CreateVoitureDto) {
    return this.service.create(dto);
  }

  @Get()
  @UseInterceptors(PrixInterceptor)
  findAll() {
    return this.service.findAll();
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateVoitureDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }

  @Get('sum-by-marque')
  sumByMarque() {
    return this.service.sumPrixByMarque();
  }
}
