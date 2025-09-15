import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListingDocumentEntity } from './entities/listing-document.entity';
import { ListingDocumentFileService } from './listing-document-file.service';
import { ListingDocumentsController } from './listing-documents.controller';
import { ListingDocumentsService } from './listing-documents.service';

@Module({
  imports: [TypeOrmModule.forFeature([ListingDocumentEntity])],
  controllers: [ListingDocumentsController],
  providers: [ListingDocumentsService, ListingDocumentFileService],
  exports: [ListingDocumentsService, ListingDocumentFileService],
})
export class ListingDocumentsModule {}
