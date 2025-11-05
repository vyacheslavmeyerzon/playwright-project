import { faker } from '@faker-js/faker';
import { randomAlphanumeric, uniqueString } from './string-helpers';

/**
 * Generate random user data
 */
export function generateUserData() {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    password: generatePassword(),
    phone: faker.phone.number(),
    username: faker.internet.userName(),
    dateOfBirth: faker.date.birthdate({ min: 18, max: 80, mode: 'age' }),
    avatar: faker.image.avatar(),
  };
}

/**
 * Generate random address data
 */
export function generateAddressData() {
  return {
    street: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state(),
    zipCode: faker.location.zipCode(),
    country: faker.location.country(),
    countryCode: faker.location.countryCode(),
  };
}

/**
 * Generate random company data
 */
export function generateCompanyData() {
  return {
    name: faker.company.name(),
    catchPhrase: faker.company.catchPhrase(),
    industry: faker.company.buzzNoun(),
    employees: faker.number.int({ min: 10, max: 10000 }),
    website: faker.internet.url(),
  };
}

/**
 * Generate random product data
 */
export function generateProductData() {
  return {
    name: faker.commerce.productName(),
    description: faker.commerce.productDescription(),
    price: faker.commerce.price(),
    category: faker.commerce.department(),
    sku: `SKU-${randomAlphanumeric(8)}`,
    inStock: faker.datatype.boolean(),
    imageUrl: faker.image.url(),
  };
}

/**
 * Generate random credit card data (for testing only!)
 */
export function generateCreditCardData() {
  return {
    number: faker.finance.creditCardNumber(),
    cvv: faker.finance.creditCardCVV(),
    issuer: faker.finance.creditCardIssuer(),
    expiryMonth: faker.number.int({ min: 1, max: 12 }).toString().padStart(2, '0'),
    expiryYear: faker.number.int({ min: 2024, max: 2030 }).toString(),
  };
}

/**
 * Generate random bank account data
 */
export function generateBankAccountData() {
  return {
    accountNumber: faker.finance.accountNumber(),
    routingNumber: faker.finance.routingNumber(),
    iban: faker.finance.iban(),
    bic: faker.finance.bic(),
  };
}

/**
 * Generate random password
 * @param length - Password length
 * @param includeSpecialChars - Include special characters
 */
export function generatePassword(length = 12, includeSpecialChars = true): string {
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const special = '!@#$%^&*()_+-=[]{}|;:,.<>?';

  let chars = lowercase + uppercase + numbers;
  if (includeSpecialChars) chars += special;

  let password = '';
  // Ensure at least one of each type
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  if (includeSpecialChars) {
    password += special[Math.floor(Math.random() * special.length)];
  }

  // Fill rest with random characters
  for (let i = password.length; i < length; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }

  // Shuffle password
  return password
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('');
}

/**
 * Generate random email with unique timestamp
 * @param domain - Email domain
 */
export function generateUniqueEmail(domain = 'example.com'): string {
  const username = `test_${Date.now()}_${randomAlphanumeric(6)}`;
  return `${username}@${domain}`;
}

/**
 * Generate random phone number
 * @param format - Phone format (e.g., 'US', 'UK')
 */
export function generatePhoneNumber(format = 'US'): string {
  if (format === 'US') {
    return faker.phone.number('###-###-####');
  }
  return faker.phone.number();
}

/**
 * Generate random number within range
 * @param min - Minimum value
 * @param max - Maximum value
 */
export function generateRandomNumber(min: number, max: number): number {
  return faker.number.int({ min, max });
}

/**
 * Generate random boolean
 */
export function generateRandomBoolean(): boolean {
  return faker.datatype.boolean();
}

/**
 * Generate random date
 * @param startDate - Start date
 * @param endDate - End date
 */
export function generateRandomDate(startDate?: Date, endDate?: Date): Date {
  return faker.date.between({ from: startDate || new Date(2020, 0, 1), to: endDate || new Date() });
}

/**
 * Generate random array element
 * @param array - Source array
 */
export function getRandomArrayElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * Generate random order data
 */
export function generateOrderData() {
  return {
    orderId: uniqueString('ORD'),
    orderDate: faker.date.recent(),
    status: getRandomArrayElement(['pending', 'processing', 'shipped', 'delivered', 'cancelled']),
    total: parseFloat(faker.commerce.price()),
    items: Array.from({ length: faker.number.int({ min: 1, max: 5 }) }, () =>
      generateProductData(),
    ),
    shippingAddress: generateAddressData(),
    billingAddress: generateAddressData(),
  };
}

/**
 * Generate lorem ipsum text
 * @param paragraphs - Number of paragraphs
 */
export function generateLoremIpsum(paragraphs = 1): string {
  return faker.lorem.paragraphs(paragraphs);
}

/**
 * Generate random UUID
 */
export function generateUuid(): string {
  return faker.string.uuid();
}

/**
 * Generate random file name
 * @param extension - File extension
 */
export function generateFileName(extension = 'txt'): string {
  return `${faker.system.fileName()}.${extension}`;
}

/**
 * Generate random URL
 */
export function generateUrl(): string {
  return faker.internet.url();
}

/**
 * Generate random IP address
 */
export function generateIpAddress(): string {
  return faker.internet.ip();
}

/**
 * Generate random MAC address
 */
export function generateMacAddress(): string {
  return faker.internet.mac();
}

/**
 * Generate random color
 * @param format - Color format ('hex', 'rgb', 'hsl')
 */
export function generateColor(format: 'hex' | 'rgb' | 'hsl' = 'hex'): string {
  switch (format) {
    case 'hex':
      return faker.internet.color();
    case 'rgb':
      return `rgb(${faker.number.int({ min: 0, max: 255 })}, ${faker.number.int({ min: 0, max: 255 })}, ${faker.number.int({ min: 0, max: 255 })})`;
    case 'hsl':
      return `hsl(${faker.number.int({ min: 0, max: 360 })}, ${faker.number.int({ min: 0, max: 100 })}%, ${faker.number.int({ min: 0, max: 100 })}%)`;
    default:
      return faker.internet.color();
  }
}

/**
 * Set faker seed for reproducible data
 * @param seed - Seed value
 */
export function setFakerSeed(seed: number): void {
  faker.seed(seed);
}
