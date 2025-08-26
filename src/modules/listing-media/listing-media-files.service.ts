import { Injectable } from '@nestjs/common';
import { MinioClientService } from '../minio-client/minio-client.service';
import { ListingEntity } from '../listings/entities/listing.entity';
import { ListingMediaType } from '@/shared/enums/listing-media-type.enum';

@Injectable()
export class ListingMediaFilesService {
  constructor(private readonly minioClientService: MinioClientService) {}

  async uploadFile(files: Array<Express.Multer.File>, listing: ListingEntity) {
    if (!files || files.length === 0) return [];

    const uploadedFiles: {
      url: string;
      originalName: string;
      mimeType: string;
      size: number;
      type: ListingMediaType;
    }[] = [];

    for (const file of files) {
      const uploadedFile = await this.minioClientService.upload(
        file,
        file.originalname,
        `listings/${listing.id}/${file.originalname}`,
      );
      console.log('file originalname:', file.originalname);
      console.log('file filename:', file.filename);

      uploadedFiles.push({
        url: uploadedFile.fileName,
        originalName: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
        type: ListingMediaType.IMAGE,
      });
    }

    return uploadedFiles;
  }
}
