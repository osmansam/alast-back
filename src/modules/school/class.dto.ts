import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateClassDto {
  @IsString()
  name: string;

  @IsString()
  classId: string;

  @IsNumber()
  grade: number;

  @IsNumber()
  teacher: number;

  @IsString()
  school: string;
}

export class UpdateClassDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  classId?: string;

  @IsOptional()
  @IsNumber()
  grade?: number;

  @IsOptional()
  @IsNumber()
  teacher?: number;

  @IsOptional()
  @IsString()
  school?: string;
}
