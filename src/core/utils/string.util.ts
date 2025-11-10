import { randomBytes } from 'crypto';

export const removeVietnameseTones = (str: string): string => {
  const accentsMap: { [key: string]: string } = {
    a: 'áàảãạâấầẩẫậăắằẳẵặÁÀẢÃẠÂẤẦẨẪẬĂẮẰẲẴẶ',
    e: 'éèẻẽẹêếềểễệÉÈẺẼẸÊẾỀỂỄỆ',
    i: 'íìỉĩịÍÌỈĨỊ',
    o: 'óòỏõọôốồổỗộơớờởỡợÓÒỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢ',
    u: 'úùủũụưứừửữựÚÙỦŨỤƯỨỪỬỮỰ',
    y: 'ýỳỷỹỵÝỲỶỸỴ',
    d: 'đĐ',
  };

  let result = str;

  for (const base in accentsMap) {
    const regex = new RegExp(`[${accentsMap[base]}]`, 'g');
    result = result.replace(regex, base);
  }

  return result;
};

export const generateReferralCode = (
  opts: { length?: number; prefix?: string } = {},
): string => {
  const { length = 8, prefix = 'ZIL' } = opts;
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = randomBytes(length);
  let code = '';
  for (let i = 0; i < length; i++) {
    code += alphabet[bytes[i] % alphabet.length];
  }
  return prefix ? `${prefix.toUpperCase()}-${code}` : code;
};

export const generateBrokerSlug = (
  fullName: string,
  brokerId: number,
  brokerProfileId: number,
): string => {
  // console.log('Generating slug for:', { fullName, brokerId, brokerProfileId });

  let slug = removeVietnameseTones(fullName)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '') // bỏ ký tự đặc biệt
    .replace(/\s+/g, '-') // thay khoảng trắng bằng gạch nối
    .replace(/-+/g, '-'); // bỏ gạch nối trùng

  return `${slug}-${brokerId}-${brokerProfileId}`;
};
