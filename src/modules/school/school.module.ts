import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Class, ClassSchema } from './class.schema';
import { Enrollment, EnrollmentSchema } from './enrollment.schema';
import { Participation, ParticipationSchema } from './participation.schema';
import { School, SchoolSchema } from './school.schema';
import { Team, TeamSchema } from './team.schema';

const mongooseModule = MongooseModule.forFeature([
  { name: School.name, schema: SchoolSchema },
  { name: Class.name, schema: ClassSchema },
  { name: Enrollment.name, schema: EnrollmentSchema },
  { name: Participation.name, schema: ParticipationSchema },
  { name: Team.name, schema: TeamSchema },
]);

@Module({
  imports: [mongooseModule],
})
export class SchoolModule {}
