import { Controller, Get, NotFoundException, Query, Res } from '@nestjs/common';
import { MinioClientService } from './minio-client.service';
import type { Response } from 'express';
import { lookup } from 'mime-types';

@Controller('files')
export class MinioClientController {
  constructor(private readonly minioClientService: MinioClientService) {}
  @Get('stream')
  async findByKey(@Res() res: Response, @Query('minioKey') minioKey: string) {
    try {
      const stats = await this.minioClientService.getStatObject(minioKey);

      const mimeType = lookup(minioKey);
      const contentType =
        typeof mimeType === 'string' ? mimeType : 'application/octet-stream';

      res.type(contentType);
      res.setHeader('Content-Length', stats.size);

      const stream = await this.minioClientService.getObject(minioKey);

      stream.on('error', (err: unknown) => {
        console.error('Stream error:', err);

        if (!res.headersSent) {
          res.status(404).send('File not found');
        } else {
          res.end();
        }
      });

      stream.pipe(res);
    } catch (error: unknown) {
      console.error(error);
      throw new NotFoundException('File not found');
    }
  }
}
