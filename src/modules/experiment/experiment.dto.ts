import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateExperimentDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  type: string;

  @IsString()
  description: string;

  @IsNumber()
  teacher: number;
}

export class UpdateExperimentDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  type?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNumber()
  teacher?: number;
}
