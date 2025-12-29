import { IsEmail, IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';
import { PermitStatus } from '@prisma/client';

export class UpdatePermitApplicationDto {
  @IsString()
  @IsOptional()
  @MaxLength(255)
  applicationName?: string;

  @IsEmail()
  @IsOptional()
  @MaxLength(320)
  applicantEmail?: string;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  permitType?: string;

  @IsEnum(PermitStatus)
  @IsOptional()
  applicationStatus?: PermitStatus;
}

