import { IsEnum, IsOptional, IsString } from 'class-validator';
import { StatusEnum } from '../../auth/types/StatusEnum';
import { UserRoleEnum } from '../../auth/types/UserRoleEnum';

export class FilterOptionsDto {
  @IsOptional()
  @IsEnum(UserRoleEnum)
  role?: UserRoleEnum;

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsEnum(StatusEnum)
  status?: StatusEnum;
}
