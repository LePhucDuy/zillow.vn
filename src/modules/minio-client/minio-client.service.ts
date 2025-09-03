import { Inject, Injectable } from '@nestjs/common';
import { Client } from 'minio';
import { MINIO_CONNECTION } from 'nestjs-minio';

@Injectable()
export class MinioClientService {
  bucketName = 'zillowvn';

  constructor(@Inject(MINIO_CONNECTION) private readonly minioClient: Client) {}

  async createBucketIfNotExists() {
    const bucketExists = await this.minioClient.bucketExists(this.bucketName);

    if (!bucketExists) {
      await this.minioClient.makeBucket(this.bucketName);
    }
  }

  async upload(file: Express.Multer.File, fileName: string, path = '') {
    await this.createBucketIfNotExists();

    const metaData = {
      'Content-Type': file.mimetype, // This is the crucial part!
    };

    const fullPath = `${path}/${fileName}`;
    const fileBuffer = file.buffer;

    await this.minioClient.putObject(
      this.bucketName,
      fullPath,
      fileBuffer,
      file.size,
      metaData,
    );

    return {
      bucket: this.bucketName,
      fileName: fullPath,
      size: file.size,
      contentType: file.mimetype,
    };
  }

  async deleteFile(fileName: string) {
    if (!fileName) return;
    await this.minioClient.removeObject(this.bucketName, fileName);
  }

  async getPresignedUrl(bucket: string, key: string, expiresSeconds = 3600) {
    const presignedUrl = await this.minioClient.presignedUrl(
      'GET',
      bucket,
      key,
      expiresSeconds,
    );

    return presignedUrl;
  }

  async removeFolder(path: string) {
    if (!path) return;

    // Ensure path ends with a slash
    const prefix = path.endsWith('/') ? path : `${path}/`;

    const objectsList: string[] = [];
    const stream = this.minioClient.listObjects(this.bucketName, prefix, true);

    for await (const obj of stream) {
      if ('name' in obj) {
        objectsList.push(obj.name);
      }
    }

    if (objectsList.length > 0) {
      await this.minioClient.removeObjects(this.bucketName, objectsList);
    }
  }
}
