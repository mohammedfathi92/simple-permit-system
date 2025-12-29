import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { PermitStatus } from '@prisma/client';

export class CreatePermitApplicationDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  applicationName: string;

  @IsEmail()
  @IsNotEmpty()
  @MaxLength(320)
  applicantEmail: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  permitType: string;

  @IsEnum(PermitStatus)
  @IsOptional()
  applicationStatus?: PermitStatus;

}

