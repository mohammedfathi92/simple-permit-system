import { Injectable, NotFoundException } from '@nestjs/common';
import { PermitStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePermitApplicationDto } from './dto/create-permit.dto';
import { UpdatePermitApplicationDto } from './dto/update-permit.dto';

@Injectable()
export class PermitApplicationService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    // TODO: Implement pagination, filtering, and sorting
    return this.prisma.permitApplication.findMany({
      orderBy: { submittedAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const permit = await this.prisma.permitApplication.findUnique({
      where: { id },
    });

    if (!permit) {
      throw new NotFoundException(`Permit application with ID ${id} not found`);
    }

    return permit;
  }

  async create(dto: CreatePermitApplicationDto) {
    const data: Prisma.PermitApplicationCreateInput = {
      applicationName: dto.applicationName,
      applicantEmail: dto.applicantEmail,
      permitType: dto.permitType,
    };

    return this.prisma.permitApplication.create({ data });
  }

  async update(id: string, dto: UpdatePermitApplicationDto) {
    await this.findOne(id);

    const data: Prisma.PermitApplicationUpdateInput = {};

    if (dto.applicationName !== undefined) {
      data.applicationName = dto.applicationName;
    }

    if (dto.applicantEmail !== undefined) {
      data.applicantEmail = dto.applicantEmail;
    }

    if (dto.permitType !== undefined) {
      data.permitType = dto.permitType;
    }

    if (dto.applicationStatus !== undefined) {
      data.applicationStatus = dto.applicationStatus;
    }

    return this.prisma.permitApplication.update({
      where: { id },
      data,
    });
  }

  // TODO: Add methods for querying by filters
}

