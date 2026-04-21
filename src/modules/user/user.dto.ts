import { IsArray, IsEnum, IsOptional, IsString } from 'class-validator';
import { RolePermissionEnum } from './user.enum';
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
}

export class CreateRoleDto {
  @IsString()
  name: string;

  @IsString()
  color: string;

  @IsArray()
  @IsEnum(RolePermissionEnum, { each: true })
  permissions: RolePermissionEnum[];
}

export class UpdateRoleDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  color?: string;

  @IsOptional()
  @IsArray()
  @IsEnum(RolePermissionEnum, { each: true })
  permissions?: RolePermissionEnum[];
}

export class UserResponse {
  first_name: string;

  last_name: string;

  email: string;

  username: string;

  role: Role;
}

export enum RoleEnum {
  MANAGER = 1,
  GAMEMASTER,
  GAMEMANAGER,
  OPERATIONSASISTANT,
  BARISTA,
  KITCHEN,
  SERVICE,
  CLEANING,
  KITCHEN2,
  KITCHEN3,
  BARCHEF,
}
