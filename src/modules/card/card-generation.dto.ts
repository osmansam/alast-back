import { IsObject, IsString } from 'class-validator';

export class GenerateCardSetCardsDto {
  @IsString()
  topic: string;

  @IsObject()
  counts: Record<string, number>;
}