import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { purifySchema } from '../../lib/purifySchema';

@Schema({ _id: false })
export class School extends Document {
  @Prop({ type: String })
  _id: string;

  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: Boolean, required: true, default: false })
  isDeleted: boolean;
}

export const SchoolSchema = SchemaFactory.createForClass(School);

purifySchema(SchoolSchema);
