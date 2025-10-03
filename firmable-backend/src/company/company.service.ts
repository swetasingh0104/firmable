import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Company } from './entities/company.entity';

@Injectable()
export class CompanyService {
  constructor(
    @InjectRepository(Company)
    private companyRepo: Repository<Company>,
  ) {}

  async searchCompanies(q?: string, state?: string, page = 1, perPage = 20) {
    const [data, total] = await this.companyRepo.findAndCount({
      where: [
        ...(q
          ? [{ legalName: Like(`%${q}%`) }, { businessNames: Like(`%${q}%`) }]
          : [{}]),
        ...(state ? [{ state }] : []),
      ],
      skip: (page - 1) * perPage,
      take: perPage,
    });

    return { data, total, page, perPage };
  }

  async findOneByAbn(abn: string) {
    return this.companyRepo.findOne({ where: { abn } });
  }
}
