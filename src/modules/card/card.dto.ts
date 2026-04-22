import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateCardDto {
  @IsNumber()
  cardSet: number;

  @IsString()
  content: string;

  @IsString()
  answer: string;
}

export class UpdateCardDto {
  @IsOptional()
  @IsNumber()
  cardSet?: number;

  @IsOptional()
  @IsString()
  content?: string;

  @IsOptional()
  @IsString()
  answer?: string;
}
