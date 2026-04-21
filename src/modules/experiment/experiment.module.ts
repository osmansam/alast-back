import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Experiment, ExperimentSchema } from './experiment.schema';
import { Management, ManagementSchema } from './management.schema';

const mongooseModule = MongooseModule.forFeature([
  { name: Experiment.name, schema: ExperimentSchema },
  { name: Management.name, schema: ManagementSchema },
]);

@Module({
  imports: [mongooseModule],
})
export class ExperimentModule {}
