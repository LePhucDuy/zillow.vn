import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ListingDocumentsService } from './listing-documents.service';
import { CreateListingDocumentDto } from './dto/request/create-listing-document.dto';
import { UpdateListingDocumentDto } from './dto/request/update-listing-document.dto';


@Controller('listing-documents')
export class ListingDocumentsController {
  constructor(private readonly listingDocumentsService: ListingDocumentsService) {}

  @Post()
  create(@Body() createListingDocumentDto: CreateListingDocumentDto) {
    return this.listingDocumentsService.create(createListingDocumentDto);
  }

  @Get()
  findAll() {
    return this.listingDocumentsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.listingDocumentsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateListingDocumentDto: UpdateListingDocumentDto) {
    return this.listingDocumentsService.update(+id, updateListingDocumentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.listingDocumentsService.remove(+id);
  }
}
