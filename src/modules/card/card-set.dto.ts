import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateCardSetDto {
  @IsNumber()
  teacher: number;

  @IsNumber()
  game_type: number;

  @IsString()
  name: string;
}

export class UpdateCardSetDto {
  @IsOptional()
  @IsNumber()
  teacher?: number;

  @IsOptional()
  @IsNumber()
  game_type?: number;

  @IsOptional()
  @IsString()
  name?: string;
}
