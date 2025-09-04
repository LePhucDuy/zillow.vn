export const OcrIdErrorCode = {
  '1': 'Ảnh chụp qua màn hình điện tử',
  '2': 'Ảnh giấy tờ tùy thân là bản photocopy',
  '3': 'Trường id trên giáy tờ tùy thân không đúng format',
  '5': 'Giấy tờ tùy thân bị cắt góc',
  '6': 'Giấy tờ tùy thân bị chụp sát góc',
  '7': 'Một số trường thông tin của thẻ bị che',
  '8': 'Thiếu dấu vân tay',
  '9': 'Ảnh bị mờ',
  '10': 'Ảnh bị chói sáng',
  '11': 'Thông tin trên ảnh có dấu hiệu chinh sửa',
  '12': 'Ảnh chân dung trên thẻ bị thay thế',
  '13': 'Giấy tờ tuỳ thân hết hạn',
  '14': 'Trường ngày sinh trên tài liệu được định dạng không chính xác',
};

export const getOcrIdErrorMessage = (errorCode: string): string => {
  const errorMessage = OcrIdErrorCode[errorCode];
  if (!errorMessage) {
    return 'Không thể đọc thông tin. Vui lòng thử lại.';
  }
  return errorMessage;
};
