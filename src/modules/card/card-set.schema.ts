import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { purifySchema } from '../../lib/purifySchema';
import { User } from '../user/user.schema';

@Schema({ _id: false })
export class CardSet extends Document {
  @Prop({ type: Number })
  _id: number;

  @Prop({ type: Number, ref: User.name, required: true })
  teacher: User;

  @Prop({ type: Number, required: true })
  game_type: number;

  @Prop({ type: String, required: true })
  name: string;

  // translations for the set name keyed by language code
  @Prop({ type: Map, of: String, required: false, default: {} })
  nameTranslations: Map<string, string> | Record<string, string> | string;

  @Prop({ type: Boolean, required: true, default: false })
  isDeleted: boolean;
}

export const CardSetSchema = SchemaFactory.createForClass(CardSet);

purifySchema(CardSetSchema);
