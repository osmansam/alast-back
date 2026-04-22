import { IsString } from 'class-validator';

export class CreateSchoolDto {
  @IsString()
  _id: string;

  @IsString()
  name: string;
}
