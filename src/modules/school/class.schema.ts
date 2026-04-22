import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { purifySchema } from '../../lib/purifySchema';
import { User } from '../user/user.schema';
import { School } from './school.schema';

@Schema({ _id: false })
export class Class extends Document {
  @Prop({ type: Number })
  _id: number;

  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: String, required: true })
  classId: string;

  @Prop({ type: Number, required: true })
  grade: number;

  @Prop({ type: Number, ref: User.name, required: true })
  teacher: User;

  @Prop({ type: String, ref: School.name, required: true })
  school: School;

  @Prop({ type: Boolean, required: true, default: false })
  isDeleted: boolean;
}

export const ClassSchema = SchemaFactory.createForClass(Class);

purifySchema(ClassSchema);
