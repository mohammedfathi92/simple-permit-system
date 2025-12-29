import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { PermitApplicationService } from './permit.service';
import { CreatePermitApplicationDto } from './dto/create-permit.dto';
import { UpdatePermitApplicationDto } from './dto/update-permit.dto';

@Controller('permit-applications')
export class PermitApplicationController {
  constructor(
    private readonly permitApplicationService: PermitApplicationService,
  ) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  async findAll() {
    return this.permitApplicationService.findAll();
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async findOne(@Param('id') id: string) {
    return this.permitApplicationService.findOne(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreatePermitApplicationDto) {
    return this.permitApplicationService.create(dto);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  async update(
    @Param('id') id: string,
    @Body() dto: UpdatePermitApplicationDto,
  ) {
    return this.permitApplicationService.update(id, dto);
  }
}

