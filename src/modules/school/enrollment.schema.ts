import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { purifySchema } from '../../lib/purifySchema';
import { User } from '../user/user.schema';
import { Class } from './class.schema';
import { School } from './school.schema';

@Schema({ _id: false })
export class Enrollment extends Document {
  @Prop({ type: Number })
  _id: number;

  @Prop({ type: Number, ref: Class.name, required: true })
  class: Class;

  @Prop({ type: String, ref: School.name, required: true })
  school: School;

  @Prop({ type: Number, ref: User.name, required: true })
  student: User;
}

export const EnrollmentSchema = SchemaFactory.createForClass(Enrollment);

purifySchema(EnrollmentSchema);
