import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import FormData from 'form-data';
import { firstValueFrom, map, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

const URI = 'ZILLOW_PROPERTY_APPRAISAL_URI';

@Injectable()
export class LandAppraisalManagementService {
  constructor(
    private readonly configService: ConfigService,
    private readonly httpService: HttpService,
  ) {}

  processUploadedFile(file: Express.Multer.File, provinceCode: string) {
    const formData = new FormData();
    formData.append('file', file.buffer, {
      filename: file.originalname,
      contentType: file.mimetype,
    });
    formData.append('provinceCode', provinceCode);

    const url = this.configService.get<string>(URI) + `/process-file`;

    return firstValueFrom(
      this.httpService
        .post(url, formData, {
          headers: {
            ...formData.getHeaders(),
            apikey: this.configService.get<string>('ZILLOW_API_KEY'),
          },
          maxBodyLength: Infinity,
          maxContentLength: Infinity,
        })
        .pipe(map((response) => response.data.data || response.data)),
    );
  }

  findAll() {
    return firstValueFrom(
      this.httpService
        .get(this.configService.get<string>(URI) + '/land-appraisals', {
          headers: {
            apikey: this.configService.get<string>('ZILLOW_API_KEY'),
          },
        })
        .pipe(map((response) => response.data.data || response.data)),
    );
  }

  findOne(id: string) {
    return firstValueFrom(
      this.httpService
        .get(this.configService.get<string>(URI) + `/land-appraisals/${id}`, {
          headers: {
            apikey: this.configService.get<string>('ZILLOW_API_KEY'),
          },
        })
        .pipe(map((response) => response.data.data || response.data)),
    );
  }

  findByProvinceAndWardCode(
    provinceCode: string,
    wardCode: string,
    streetName: string,
  ) {
    const params: any = { provinceCode, ward: wardCode, streetName };

    return firstValueFrom(
      this.httpService
        .get(
          this.configService.get<string>(URI) + `/land-appraisals/matching`,
          {
            params,
            headers: {
              apikey: this.configService.get<string>('ZILLOW_API_KEY'),
            },
          },
        )
        .pipe(
          map((response) => response.data.data || response.data),
          catchError((error) => {
            return throwError(() => error.response?.data || error);
          }),
        ),
    );
  }
}
