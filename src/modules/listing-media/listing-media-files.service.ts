import { Injectable } from '@nestjs/common';
import { MinioClientService } from '../minio-client/minio-client.service';
import { ListingEntity } from '../listings/entities/listing.entity';
import { ListingMediaType } from '@/shared/enums/listing-media-type.enum';
import * as path from 'path';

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
      isFeatured: boolean;
    }[] = [];

    for (const file of files) {
      const timestamp = Date.now();

      const ext = path.extname(file.originalname);
      const baseName = path.basename(file.originalname, ext);

      const newFileName = `${baseName}_${timestamp}${ext}`;

      const uploadedFile = await this.minioClientService.upload(
        file,
        newFileName,
        `listings/${listing.id}`,
      );

      uploadedFiles.push({
        url: uploadedFile.fileName,
        originalName: newFileName,
        mimeType: file.mimetype,
        size: file.size,
        type: ListingMediaType.IMAGE,
        isFeatured: (file as any).isFeatured || false,
      });
    }

    return uploadedFiles;
  }
}
