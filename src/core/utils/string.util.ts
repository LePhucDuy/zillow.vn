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
