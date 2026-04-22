import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { createAutoIncrementConfig } from '../../lib/autoIncrement';
import { CardSetController } from './card-set.controller';
import { CardGenerationService } from './card-generation.service';
import { CardSet, CardSetSchema } from './card-set.schema';
import { CardSetService } from './card-set.service';
import { CardController } from './card.controller';
import { Card, CardSchema } from './card.schema';
import { CardService } from './card.service';

const mongooseModule = MongooseModule.forFeatureAsync([
  createAutoIncrementConfig(CardSet.name, CardSetSchema),
  createAutoIncrementConfig(Card.name, CardSchema),
]);

@Module({
  imports: [mongooseModule],
  controllers: [CardSetController, CardController],
  providers: [CardSetService, CardService, CardGenerationService],
})
export class CardModule {}
