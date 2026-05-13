import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { purifySchema } from '../../lib/purifySchema';
import { CardSet } from './card-set.schema';

@Schema({ _id: false })
export class Card extends Document {
  @Prop({ type: Number })
  _id: number;

  @Prop({ type: Number, ref: CardSet.name, required: true })
  cardSet: CardSet;

  // store translations as a map where keys are language codes (eg. 'en', 'tr')
  @Prop({ type: Map, of: String, required: true, default: {} })
  content: Map<string, string> | Record<string, string> | string;

  @Prop({ type: Map, of: String, required: true, default: {} })
  answer: Map<string, string> | Record<string, string> | string;

  @Prop({ type: Boolean, required: true, default: false })
  isDeleted: boolean;
}

export const CardSchema = SchemaFactory.createForClass(Card);

purifySchema(CardSchema);
