import { faker } from '@faker-js/faker';

// SKU constraint from the website: SKU must be 4-16 alphanumeric characters (allows - and _)
export const generateSKU = (): string => {
  return faker.helpers.fromRegExp(/[A-Za-z0-9_-]{4,16}/);
};
