import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { MinioClientService } from '../minio-client/minio-client.service';
import { CreateListingDocumentDto } from './dto/request/create-listing-document.dto';
import { ListingDocumentFiltersDto } from './dto/request/listing-document-filters.dto';
import { UpdateListingDocumentDto } from './dto/request/update-listing-document.dto';
import { ListingDocumentsService } from './listing-documents.service';

@Controller('listing-documents')
@ApiTags('Listing_Documents')
export class ListingDocumentsController {
  constructor(
    private readonly listingDocumentsService: ListingDocumentsService,
    private readonly minioClientService: MinioClientService,
  ) {}

  @Post()
  create(@Body() createListingDocumentDto: CreateListingDocumentDto) {
    return this.listingDocumentsService.create(createListingDocumentDto);
  }

  @Get()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  async findAll(@Query() query: ListingDocumentFiltersDto) {
    const documents = await this.listingDocumentsService.findAll(query);
    // const transformedDocuments = documents.map(async (doc) => {
    //   return {
    //     ...doc,
    //     fileUrl: await this.minioClientService.getPresignedUrl(doc.fileName),
    //   };
    // });

    // return Promise.all(transformedDocuments);
    return documents;
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.listingDocumentsService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateListingDocumentDto: UpdateListingDocumentDto,
  ) {
    return this.listingDocumentsService.update(+id, updateListingDocumentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.listingDocumentsService.remove(+id);
  }
}
