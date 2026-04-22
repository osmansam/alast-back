import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { purifySchema } from '../../lib/purifySchema';
import { User } from '../user/user.schema';
import { Experiment } from './experiment.schema';

@Schema({ _id: false })
export class Management extends Document {
  @Prop({ type: Number })
  _id: number;

  @Prop({ type: String, ref: Experiment.name, required: true })
  experiment: Experiment;

  @Prop({ type: Number, ref: User.name, required: true })
  teacher: User;
}

export const ManagementSchema = SchemaFactory.createForClass(Management);

purifySchema(ManagementSchema);
