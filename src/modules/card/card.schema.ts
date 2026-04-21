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

  @Prop({ type: String, required: true })
  content: string;

  @Prop({ type: String, required: true })
  answer: string;

  @Prop({ type: Boolean, required: true, default: false })
  isDeleted: boolean;
}

export const CardSchema = SchemaFactory.createForClass(Card);

purifySchema(CardSchema);
