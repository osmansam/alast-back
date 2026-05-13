import { IsNumber, IsOptional } from 'class-validator';

// Content and answer may be a plain string or a map of language codes to strings.
export class CreateCardDto {
  @IsNumber()
  cardSet: number;

  // string | Record<string, string>
  content: any;

  // string | Record<string, string>
  answer: any;
}

export class UpdateCardDto {
  @IsOptional()
  @IsNumber()
  cardSet?: number;

  @IsOptional()
  content?: any;

  @IsOptional()
  answer?: any;
}
