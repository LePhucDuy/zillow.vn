import { Injectable } from '@nestjs/common';
import { MinioClientService } from '../minio-client/minio-client.service';

@Injectable()
export class MediaService {
  constructor(private readonly minioClientService: MinioClientService) {}

  async uploadFile(file: Express.Multer.File, folderPath: string) {
    const url = await this.minioClientService.upload(file, folderPath);
    return { url };
  }

  async createFolder(folderPath: string) {
    await this.minioClientService.createFolder(folderPath);
    return { success: true, path: folderPath };
  }

  async listFolders(prefix: string = '') {
    const folders = await this.minioClientService.listFolders(prefix);
    return { folders, prefix };
  }

  async listFiles(prefix: string = '') {
    const files = await this.minioClientService.listFiles(prefix);
    return { files, prefix };
  }

  async deleteFile(path: string) {
    await this.minioClientService.deleteFile(path);
    return { success: true };
  }

  async deleteFolder(path: string) {
    await this.minioClientService.deleteFolder(path);
    return { success: true };
  }

  async browseMedia(path: string = '') {
    const folders = await this.minioClientService.listFolders(path);
    const files = await this.minioClientService.listFiles(path);

    // Build breadcrumb navigation
    const breadcrumbs: { name: string; path: string }[] = [];
    if (path) {
      const parts = path.split('/').filter((p) => p);
      let currentPath = '';

      // Add root
      breadcrumbs.push({ name: 'Home', path: '' });

      // Add each folder in the path
      for (let i = 0; i < parts.length; i++) {
        currentPath += (i > 0 ? '/' : '') + parts[i];
        breadcrumbs.push({
          name: parts[i],
          path: currentPath,
        });
      }
    } else {
      breadcrumbs.push({ name: 'Home', path: '' });
    }

    return {
      folders,
      files,
      currentPath: path,
      breadcrumbs,
    };
  }
}
