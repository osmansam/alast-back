import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, UpdateQuery } from 'mongoose';
import { CreateSchoolDto } from './school.dto';
import { School } from './school.schema';

@Injectable()
export class SchoolService {
  constructor(@InjectModel(School.name) private schoolModel: Model<School>) {}

  async create(createSchoolDto: CreateSchoolDto) {
    const existingSchool = await this.schoolModel.findById(createSchoolDto._id);

    if (existingSchool) {
      throw new HttpException('School already exists', HttpStatus.CONFLICT);
    }

    const school = new this.schoolModel(createSchoolDto);
    try {
      await school.save();
      return school;
    } catch (_error: any) {
      throw new HttpException(
        'Could not create school',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async findAll() {
    return this.schoolModel.find({ isDeleted: false }).sort({ _id: 1 });
  }

  async findOne(id: string) {
    const school = await this.schoolModel.findOne({
      _id: id,
      isDeleted: false,
    });

    if (!school) {
      throw new HttpException('School not found', HttpStatus.NOT_FOUND);
    }

    return school;
  }

  async update(id: string, updateQuery: UpdateQuery<School>) {
    const school = await this.schoolModel.findOneAndUpdate(
      { _id: id, isDeleted: false },
      updateQuery,
      { new: true },
    );

    if (!school) {
      throw new HttpException('School not found', HttpStatus.NOT_FOUND);
    }

    return school;
  }

  async remove(id: string) {
    const school = await this.schoolModel.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { isDeleted: true },
      { new: true },
    );

    if (!school) {
      throw new HttpException('School not found', HttpStatus.NOT_FOUND);
    }

    return school;
  }
}
