import { Injectable } from '@nestjs/common';
import { BrokerEntity } from '../brokers/entities/broker.entity';
import { MinioClientService } from '../minio-client/minio-client.service';

@Injectable()
export class BrokerCertificateFilesService {
  constructor(private readonly minioClientService: MinioClientService) {}

  async uploadFile(files: Array<Express.Multer.File>, broker: BrokerEntity) {
    if (!files || files.length === 0) return [];

    const uploadedFiles: string[] = [];

    for (const file of files) {
      const uploadedFile = await this.minioClientService.upload(
        file,
        file.originalname,
        `brokers/${broker.id}/${file.originalname}`,
      );
      uploadedFiles.push(uploadedFile.fileName);
    }

    return uploadedFiles;
  }
}
