import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateClassDto, UpdateClassDto } from './class.dto';
import { Class } from './class.schema';

@Injectable()
export class ClassService {
  constructor(@InjectModel(Class.name) private classModel: Model<Class>) {}

  async create(createClassDto: CreateClassDto) {
    await this.ensureTeacherClassIdUnique(
      createClassDto.teacher,
      createClassDto.classId,
    );

    const schoolClass = new this.classModel(createClassDto);

    try {
      await schoolClass.save();
      return schoolClass;
    } catch (error: any) {
      if (error?.code === 11000) {
        throw new HttpException(
          'The same teacher cannot have duplicate classId values',
          HttpStatus.CONFLICT,
        );
      }

      throw new HttpException(
        'Could not create class',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async findAll() {
    return this.classModel.find({ isDeleted: false }).sort({ _id: 1 });
  }

  async findOne(id: number) {
    const schoolClass = await this.classModel.findOne({
      _id: id,
      isDeleted: false,
    });

    if (!schoolClass) {
      throw new HttpException('Class not found', HttpStatus.NOT_FOUND);
    }

    return schoolClass;
  }

  async update(id: number, updateClassDto: UpdateClassDto) {
    const currentClass = await this.classModel.findOne({
      _id: id,
      isDeleted: false,
    });

    if (!currentClass) {
      throw new HttpException('Class not found', HttpStatus.NOT_FOUND);
    }

    const nextTeacher = updateClassDto.teacher ?? (currentClass.teacher as any);
    const nextClassId = updateClassDto.classId ?? currentClass.classId;

    if (
      updateClassDto.teacher !== undefined ||
      updateClassDto.classId !== undefined
    ) {
      await this.ensureTeacherClassIdUnique(nextTeacher, nextClassId, id);
    }

    try {
      const schoolClass = await this.classModel.findOneAndUpdate(
        { _id: id, isDeleted: false },
        updateClassDto,
        { new: true },
      );

      if (!schoolClass) {
        throw new HttpException('Class not found', HttpStatus.NOT_FOUND);
      }

      return schoolClass;
    } catch (error: any) {
      if (error?.code === 11000) {
        throw new HttpException(
          'The same teacher cannot have duplicate classId values',
          HttpStatus.CONFLICT,
        );
      }

      throw new HttpException(
        'Could not update class',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async remove(id: number) {
    const schoolClass = await this.classModel.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { isDeleted: true },
      { new: true },
    );

    if (!schoolClass) {
      throw new HttpException('Class not found', HttpStatus.NOT_FOUND);
    }

    return schoolClass;
  }

  private async ensureTeacherClassIdUnique(
    teacher: number,
    classId: string,
    excludeId?: number,
  ) {
    if (teacher === undefined || classId === undefined) {
      throw new HttpException(
        'teacher and classId are required',
        HttpStatus.BAD_REQUEST,
      );
    }

    const query: any = {
      teacher,
      classId,
      isDeleted: false,
    };

    if (excludeId !== undefined) {
      query._id = { $ne: excludeId };
    }

    const duplicate = await this.classModel.findOne(query);

    if (duplicate) {
      throw new HttpException(
        'The same teacher cannot have duplicate classId values',
        HttpStatus.CONFLICT,
      );
    }
  }
}
