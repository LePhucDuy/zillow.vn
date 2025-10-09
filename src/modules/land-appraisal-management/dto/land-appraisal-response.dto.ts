export class LandAppraisalRecordResponseDto {
  ward: string;
  streetName: string;
  unitPriceMillion: number;
}

export class LandAppraisalResponseDto {
  _id: string;
  provinceCode: string;
  province: string;
  records?: LandAppraisalRecordResponseDto[];
}

export class LandAppraisalDetailResponseDto {
  _id: string;
  provinceCode: string;
  province: string;
  records?: {
    ward: string;
    streets: Pick<
      LandAppraisalRecordResponseDto,
      'streetName' | 'unitPriceMillion'
    >[];
  }[];
}
