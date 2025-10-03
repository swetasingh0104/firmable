import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { DatabaseModule } from "./database/database.module";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { CompanyModule } from "./company/company.module";
import { AbnIngestService } from './abn-ingest/abn-ingest.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    CompanyModule,
  ],
  controllers: [AppController],
  providers: [AppService, AbnIngestService],
})
export class AppModule {}
