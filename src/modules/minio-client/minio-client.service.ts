import { buildBucketPolicy } from '@/config/minio.config';
import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Client } from 'minio';

import { MINIO_CONNECTION } from 'nestjs-minio';

@Injectable()
export class MinioClientService {
  bucketName = process.env.MINIO_BUCKET || 'zillowvn';
  private readonly baseUrl: string;

  constructor(
    @Inject(MINIO_CONNECTION) private readonly minioClient: Client,
    private readonly configService: ConfigService,
  ) {
    const endpoint = this.configService.get<string>('minio.endpoint');
    const port = this.configService.get<string>('minio.port');
    const useSSL = this.configService.get<string>('minio.useSSL') === 'true';
    const protocol = useSSL ? 'https' : 'http';
    this.baseUrl = `${protocol}://${endpoint}:${port}/${this.bucketName}`;
    // this.createBucketIfNotExists().then(() => {
    //   this.minioClient.setBucketPolicy(
    //     this.bucketName,
    //     JSON.stringify(MINIO_POLICIES),
    //   );
    // });
    const policy = buildBucketPolicy(this.bucketName);
    this.createBucketIfNotExists().then(() => {
      this.minioClient.setBucketPolicy(this.bucketName, JSON.stringify(policy));
    });
  }

  async createBucketIfNotExists() {
    const bucketExists = await this.minioClient.bucketExists(this.bucketName);

    if (!bucketExists) {
      await this.minioClient.makeBucket(this.bucketName);
    }
  }

  async upload(file: Express.Multer.File, fileName: string, path = '') {
    const metaData = {
      'Content-Type': file.mimetype,
    };

    const sanitizedFileName = fileName
      .normalize('NFD') // loại bỏ dấu tiếng Việt
      .replace(/[\u0300-\u036f]/g, '') // xoá ký tự tổ hợp dấu
      .replace(/[^a-zA-Z0-9._-]/g, '_') // thay mọi ký tự đặc biệt bằng "_"
      .replace(/_+/g, '_') // gộp nhiều "_" liên tiếp thành 1
      .replace(/^_+|_+$/g, ''); // xoá "_" ở đầu/cuối

    const fullPath = path ? `${path}/${sanitizedFileName}` : sanitizedFileName;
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

  async getPresignedUrl(key: string, expiresSeconds = 3600) {
    const presignedUrl = await this.minioClient.presignedUrl(
      'GET',
      this.bucketName,
      key,
      expiresSeconds,
    );

    return presignedUrl;
  }

  async deleteFolder(path: string) {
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

  async createFolder(folderPath: string): Promise<void> {
    if (!folderPath.endsWith('/')) {
      folderPath += '/';
    }

    await this.minioClient.putObject(
      this.bucketName,
      folderPath + '.folder',
      Buffer.from(''),
      0,
    );
  }

  async listFolders(prefix: string = ''): Promise<string[]> {
    const folders = new Set<string>();

    // Ensure prefix ends with a slash if not empty
    if (prefix && !prefix.endsWith('/')) {
      prefix += '/';
    }

    // List all objects with the given prefix
    const stream = this.minioClient.listObjects(this.bucketName, prefix, true);

    return new Promise((resolve, reject) => {
      stream.on('data', (obj) => {
        // Extract folder path from object name
        const name = obj.name;
        if (name !== prefix) {
          // Get folder path by removing the prefix and taking everything up to the next slash
          const relativePath = name?.slice(prefix.length);
          const parts = relativePath?.split('/');

          if (parts && parts.length > 1) {
            // This is an object within a subfolder
            folders.add(parts[0]);
          }
        }
      });

      stream.on('error', reject);

      stream.on('end', () => {
        resolve(Array.from(folders));
      });
    });
  }

  async listFiles(prefix: string = ''): Promise<any[]> {
    const files: any[] = [];

    // Ensure prefix ends with a slash if not empty
    if (prefix && !prefix.endsWith('/')) {
      prefix += '/';
    }

    // List all objects with the given prefix
    const stream = this.minioClient.listObjects(this.bucketName, prefix, false);

    return new Promise((resolve, reject) => {
      stream.on('data', (obj) => {
        // Skip folder markers
        if (obj.name?.endsWith('.folder') || obj.name?.endsWith('/')) {
          return;
        }

        // Skip if this is not directly in the current folder
        if (prefix) {
          const relativePath = obj.name?.slice(prefix.length);
          if (relativePath?.includes('/')) {
            return;
          }
        } else if (obj.name?.includes('/')) {
          return;
        }

        // Add file info
        files.push({
          name: obj.name?.split('/').pop(),
          path: obj.name,
          url: `${this.baseUrl}/${obj.name}`,
          size: obj.size,
          lastModified: obj.lastModified,
        });
      });

      stream.on('error', reject);

      stream.on('end', () => {
        resolve(files);
      });
    });
  }

  async getObject(filename: string) {
    return this.minioClient.getObject(this.bucketName, filename);
  }

  async getStatObject(filename: string) {
    return this.minioClient.statObject(this.bucketName, filename);
  }
}
