import { Test, TestingModule } from '@nestjs/testing';
import { AbnIngestService } from './abn-ingest.service';

describe('AbnIngestService', () => {
  let service: AbnIngestService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AbnIngestService],
    }).compile();

    service = module.get<AbnIngestService>(AbnIngestService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
