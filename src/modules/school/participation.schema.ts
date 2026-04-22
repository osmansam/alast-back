import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { purifySchema } from '../../lib/purifySchema';
import { CardSet } from '../card/card-set.schema';
import { Experiment } from '../experiment/experiment.schema';
import { User } from '../user/user.schema';
import { Class as SchoolClass } from './class.schema';
import { School } from './school.schema';
import { Team } from './team.schema';

@Schema({ _id: false })
export class Participation extends Document {
  @Prop({ type: Number })
  _id: number;

  @Prop({ type: String, ref: Experiment.name, required: true })
  experiment: Experiment;

  @Prop({ type: String, ref: School.name, required: true })
  school: School;

  @Prop({ type: Number, ref: SchoolClass.name, required: true })
  class: SchoolClass;

  @Prop({ type: Number, ref: User.name, required: true })
  student: User;

  @Prop({ type: Number, ref: Team.name, required: true })
  team: Team;

  @Prop({ type: Number, ref: User.name, required: true })
  teacher: User;

  @Prop({ type: Number, ref: CardSet.name, required: true })
  cardSet: CardSet;
}

export const ParticipationSchema = SchemaFactory.createForClass(Participation);

purifySchema(ParticipationSchema);
