import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateExperimentDto, UpdateExperimentDto } from './experiment.dto';
import { Experiment } from './experiment.schema';

@Injectable()
export class ExperimentService {
  constructor(
    @InjectModel(Experiment.name) private experimentModel: Model<Experiment>,
  ) {}

  async create(createExperimentDto: CreateExperimentDto) {
    const experiment = new this.experimentModel(createExperimentDto);

    try {
      await experiment.save();
      return experiment;
    } catch (_error: any) {
      throw new HttpException(
        'Could not create experiment',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async findAll() {
    return this.experimentModel.find({ isDeleted: false }).sort({ _id: 1 });
  }

  async findOne(id: number) {
    const experiment = await this.experimentModel.findOne({
      _id: id,
      isDeleted: false,
    });

    if (!experiment) {
      throw new HttpException('Experiment not found', HttpStatus.NOT_FOUND);
    }

    return experiment;
  }

  async update(id: number, updateExperimentDto: UpdateExperimentDto) {
    const experiment = await this.experimentModel.findOneAndUpdate(
      { _id: id, isDeleted: false },
      updateExperimentDto,
      { new: true },
    );

    if (!experiment) {
      throw new HttpException('Experiment not found', HttpStatus.NOT_FOUND);
    }

    return experiment;
  }

  async remove(id: number) {
    const experiment = await this.experimentModel.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { isDeleted: true },
      { new: true },
    );

    if (!experiment) {
      throw new HttpException('Experiment not found', HttpStatus.NOT_FOUND);
    }

    return experiment;
  }
}
