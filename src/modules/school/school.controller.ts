import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { UpdateQuery } from 'mongoose';
import { CreateSchoolDto } from './school.dto';
import { School } from './school.schema';
import { SchoolService } from './school.service';

@Controller('schools')
export class SchoolController {
  constructor(private readonly schoolService: SchoolService) {}

  @Post()
  create(@Body() createSchoolDto: CreateSchoolDto) {
    return this.schoolService.create(createSchoolDto);
  }

  @Get()
  findAll() {
    return this.schoolService.findAll();
  }

  @Get('/:id')
  findOne(@Param('id') id: string) {
    return this.schoolService.findOne(id);
  }

  @Patch('/:id')
  update(@Param('id') id: string, @Body() updateQuery: UpdateQuery<School>) {
    return this.schoolService.update(id, updateQuery);
  }

  @Delete('/:id')
  remove(@Param('id') id: string) {
    return this.schoolService.remove(id);
  }
}
