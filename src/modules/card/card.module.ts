import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { createAutoIncrementConfig } from '../../lib/autoIncrement';
import { CardSet, CardSetSchema } from './card-set.schema';
import { Card, CardSchema } from './card.schema';

const mongooseModule = MongooseModule.forFeatureAsync([
  createAutoIncrementConfig(CardSet.name, CardSetSchema),
  createAutoIncrementConfig(Card.name, CardSchema),
]);

@Module({
  imports: [mongooseModule],
})
export class CardModule {}
