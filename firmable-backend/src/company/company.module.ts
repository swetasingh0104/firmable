import { Module } from '@nestjs/common';
import { CompanyService } from './company.service';
import { CompanyController } from './company.controller';
// import { CompanyProvider } from './company.provider';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Company } from './entities/company.entity';
@Module({
  imports: [TypeOrmModule.forFeature([Company])],
  controllers: [CompanyController],
  providers: [CompanyService],
})
export class CompanyModule {}
