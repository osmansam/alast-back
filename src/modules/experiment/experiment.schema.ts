import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { purifySchema } from '../../lib/purifySchema';
import { User } from '../user/user.schema';

@Schema({
  _id: false,
  timestamps: { createdAt: 'create_time', updatedAt: false },
})
export class Experiment extends Document {
  @Prop({ type: Number })
  _id: number;

  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: String, required: false })
  type: string;

  @Prop({ type: String, required: true })
  description: string;

  @Prop({ type: Number, ref: User.name, required: true })
  teacher: User;

  create_time: Date;

  @Prop({ type: Boolean, required: true, default: false })
  isDeleted: boolean;
}

export const ExperimentSchema = SchemaFactory.createForClass(Experiment);

purifySchema(ExperimentSchema);
