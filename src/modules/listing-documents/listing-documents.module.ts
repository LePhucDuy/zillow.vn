import { Module } from '@nestjs/common';
import { ListingDocumentsService } from './listing-documents.service';
import { ListingDocumentsController } from './listing-documents.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListingDocumentEntity } from './entities/listing-document.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ListingDocumentEntity])],
  controllers: [ListingDocumentsController],
  providers: [ListingDocumentsService],
  exports: [ListingDocumentsService],
})
export class ListingDocumentsModule {}
