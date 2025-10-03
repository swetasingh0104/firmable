import {
  Controller,
  Get,
  Param,
  Query,
  BadRequestException,
  Post,
  Body,
} from '@nestjs/common';
import { CompanyService } from './company.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { z } from 'zod';
import { AbnIngestService } from 'src/abn-ingest/abn-ingest.service';

const querySchema = z.object({
  q: z.string().optional(),
  state: z.string().optional(),
  page: z.string().default('1').transform(Number),
  perPage: z.string().default('20').transform(Number),
});
@Controller('company')
export class CompanyController {
  constructor(
    private readonly companyService: CompanyService,
    private readonly ingestService: AbnIngestService,
  ) {}

  @Post()
  async ingest(@Body('url') url: string) {
    await this.ingestService.downloadAndIngest(url);
    return { status: 'Ingestion started' };
  }
  @Get()
  async search(@Query() query: any) {
    try {
      const { q, state, page, perPage } = querySchema.parse(query);
      return await this.companyService.searchCompanies(q, state, page, perPage);
    } catch (err) {
      throw new BadRequestException(err.errors);
    }
  }

  @Get(':abn')
  async findByAbn(@Param('abn') abn: string) {
    const company = await this.companyService.findOneByAbn(abn);
    if (!company) {
      throw new BadRequestException('Company not found');
    }
    return company;
  }
}
