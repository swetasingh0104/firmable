import { Injectable, Logger } from '@nestjs/common';
import { Company } from '../company/entities/company.entity';
import * as fs from 'fs';
import * as fastcsv from 'fast-csv';
import axios from 'axios';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class AbnIngestService {
  private readonly logger = new Logger(AbnIngestService.name);

  constructor(
    @InjectRepository(Company)
    private readonly companyRepo: Repository<Company>,
  ) {}

  async downloadAndIngest(url: string, localFile = 'abn-data.csv') {
    this.logger.log('Downloading dataset...');
    const response = await axios({
      method: 'GET',
      url,
      responseType: 'stream',
    });

    const writer = fs.createWriteStream(localFile);
    response.data.pipe(writer);

    await new Promise<void>((resolve, reject) => {
      writer.on('finish', () => resolve());
      writer.on('error', reject);
    });

    this.logger.log('Download completed. Start ingestion...');

    const stream = fs.createReadStream(localFile);
    const batchSize = 1000;
    let batch: Company[] = [];

    const csvStream = fastcsv
      .parse({ headers: true })
      .on('error', (error) => this.logger.error(error))
      .on('data', async (row) => {
        const company = new Company();
        company.abn = row.ABN?.trim();
        company.legalName = row.EntityName?.trim();
        company.businessNames = row.BusinessName?.trim();
        company.state = row.State?.trim();
        company.postcode = row.Postcode?.trim();
        company.gstStatus = row.GSTStatus?.trim();
        company.entityType = row.EntityType?.trim();

        try {
          batch.push(company);
          if (batch.length >= batchSize) {
            await this.companyRepo.save(batch);
            batch = [];
          }
        } catch (err) {
          this.logger.warn(`Skipping ABN ${company.abn}: ${err.message}`);
        }
      })
      .on('end', (rowCount: number) => {
        this.logger.log(`Ingestion completed. ${rowCount} rows processed.`);
      });

    stream.pipe(csvStream);
  }
}
