import { IsOptional, IsString } from 'class-validator';
import { School } from '../school/school.schema';
import { Role } from './user.role.schema';

export class CreateUserDto {
  @IsString()
  first_name: string;

  @IsString()
  last_name: string;

  @IsString()
  email: string;

  @IsString()
  username: string;

  @IsString()
  password: string;

  @IsOptional()
  school?: string;

  @IsOptional()
  role?: number;
}

export class CreateRoleDto {
  @IsString()
  name: string;

  @IsString()
  color: string;
}

export class UpdateRoleDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  color?: string;
}

export class UserResponse {
  first_name: string;

  last_name: string;

  email: string;

  username: string;

  role: Role;

  school?: School;
}

export enum RoleEnum {
  ADMIN = 1,
  TEACHER,
  STUDENT,
}
