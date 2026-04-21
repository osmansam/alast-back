import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { purifySchema } from '../../lib/purifySchema';

@Schema({
  _id: false,
  timestamps: { createdAt: 'create_time', updatedAt: false },
})
export class Experiment extends Document {
  @Prop({ type: String })
  _id: string;

  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: String, required: true })
  type: string;

  @Prop({ type: String, required: true })
  description: string;

  create_time: Date;

  @Prop({ type: Boolean, required: true, default: false })
  isDeleted: boolean;
}

export const ExperimentSchema = SchemaFactory.createForClass(Experiment);

purifySchema(ExperimentSchema);
