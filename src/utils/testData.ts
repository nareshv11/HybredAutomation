import { faker } from '@faker-js/faker';
import { User } from '../types';

export function generateUser(): User {
  return {
    name: faker.person.fullName(),
    email: faker.internet.email({ provider: 'testmail.com' }).toLowerCase(),
    password: 'Test@123',
  };
}

export function generateInvalidEmail(): string {
  return `not-an-email-${Date.now()}`;
}

export function generateWrongPassword(): string {
  return `Wrong${faker.string.alphanumeric(8)}!`;
}
