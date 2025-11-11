import { registerDecorator, ValidationOptions } from 'class-validator';
import { parsePhoneNumberWithError } from 'libphonenumber-js';

export function IsVietnamesePhone(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isVietnamesePhone',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any) {
          if (typeof value !== 'string') return false;
          try {
            const phoneNumber = parsePhoneNumberWithError(value, 'VN'); // Parse with Vietnam region
            return phoneNumber.isValid() && phoneNumber.country === 'VN';
          } catch {
            return false;
          }
        },
        defaultMessage() {
          return 'Phone number must be a valid Vietnamese phone number.';
        },
      },
    });
  };
}
