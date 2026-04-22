import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { createAutoIncrementConfig } from '../../lib/autoIncrement';
import { ClassController } from './class.controller';
import { Class, ClassSchema } from './class.schema';
import { ClassService } from './class.service';
import { Enrollment, EnrollmentSchema } from './enrollment.schema';
import { Participation, ParticipationSchema } from './participation.schema';
import { SchoolController } from './school.controller';
import { School, SchoolSchema } from './school.schema';
import { SchoolService } from './school.service';
import { Team, TeamSchema } from './team.schema';

const mongooseModule = MongooseModule.forFeatureAsync([
  { name: School.name, useFactory: () => SchoolSchema },
  createAutoIncrementConfig(Class.name, ClassSchema),
  createAutoIncrementConfig(Team.name, TeamSchema),
  createAutoIncrementConfig(Enrollment.name, EnrollmentSchema),
  createAutoIncrementConfig(Participation.name, ParticipationSchema),
]);

@Module({
  imports: [mongooseModule],
  controllers: [SchoolController, ClassController],
  providers: [SchoolService, ClassService],
})
export class SchoolModule {}
