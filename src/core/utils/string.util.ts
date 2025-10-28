import { randomBytes } from 'crypto';

export const removeVietnameseTones = (str: string): string => {
  const accentsMap: { [key: string]: string } = {
    a: 'áàảãạâấầẩẫậăắằẳẵặ',
    e: 'éèẻẽẹêếềểễệ',
    i: 'íìỉĩị',
    o: 'óòỏõọôốồổỗộơớờởỡợ',
    u: 'úùủũụưứừửữự',
    y: 'ýỳỷỹỵ',
    d: 'đ',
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
