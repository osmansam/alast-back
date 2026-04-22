import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { createAutoIncrementConfig } from '../../lib/autoIncrement';
import { ExperimentController } from './experiment.controller';
import { Experiment, ExperimentSchema } from './experiment.schema';
import { ExperimentService } from './experiment.service';
import { Management, ManagementSchema } from './management.schema';

const mongooseModule = MongooseModule.forFeatureAsync([
  createAutoIncrementConfig(Experiment.name, ExperimentSchema),
  createAutoIncrementConfig(Management.name, ManagementSchema),
]);

@Module({
  imports: [mongooseModule],
  controllers: [ExperimentController],
  providers: [ExperimentService],
})
export class ExperimentModule {}
