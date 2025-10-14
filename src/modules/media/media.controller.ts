import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiQuery } from '@nestjs/swagger';
import { MediaService } from './media.service';

@Controller({
  path: 'media',
  version: '1',
})
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Body('folder') folder: string = '',
  ) {
    return this.mediaService.uploadFile(file, folder);
  }

  @Post('folder')
  async createFolder(@Body('path') folderPath: string) {
    return this.mediaService.createFolder(folderPath);
  }

  @Get('folders')
  async listFolders(@Query('prefix') prefix: string = '') {
    return this.mediaService.listFolders(prefix);
  }

  @Get('files')
  async listFiles(@Query('prefix') prefix: string = '') {
    return this.mediaService.listFiles(prefix);
  }

  @Delete('file/*path')
  async deleteFile(@Param('path') path: string) {
    return this.mediaService.deleteFile(path);
  }

  @Delete('folder/*path')
  async deleteFolder(@Param('path') path: string) {
    return this.mediaService.deleteFolder(path);
  }

  @Get('browse')
  @ApiQuery({ name: 'path', required: false, type: String, default: 'media' })
  async browseMedia(@Query('path') path: string = 'media') {
    return this.mediaService.browseMedia(path);
  }

  // Endpoint for CKEditor file browser integration
  // @Get('browser')
  // serveBrowser(@Res() res: Response) {
  //   res.sendFile(join(process.cwd(), 'public/media-browser/index.html'));
  // }
}
