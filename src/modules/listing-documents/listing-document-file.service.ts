import { ListingDocumentType } from '@/shared/enums/listing-document-type';
import { Injectable } from '@nestjs/common';
import { MinioClientService } from '../minio-client/minio-client.service';

@Injectable()
export class ListingDocumentFileService {
  constructor(private readonly minioClientService: MinioClientService) {}

  async uploadDocumentFile(
    file: Express.Multer.File,
    listingId: number,
    documentType: ListingDocumentType,
  ) {
    const fileExtension = file.originalname.split('.').pop();
    const objectName = `listings/${listingId}/${documentType}-${+Date.now()}.${fileExtension}`;
    const response = await this.minioClientService.upload(file, objectName);

    return response;
  }
}
