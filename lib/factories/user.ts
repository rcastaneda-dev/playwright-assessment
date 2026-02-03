// factories/user.ts
import { Factory } from 'fishery';
import { type UserData } from '../definitions/UserData';
import { faker } from '@faker-js/faker';

/**
 * Factory for creating user data
 */
const UserDataFactory = Factory.define<UserData>(({ params }) => ({
  username: params.username ?? faker.internet.username(),
  email: params.email ?? faker.internet.email(),
  password: params.password ?? faker.internet.password(),
  confirmPassword: params.confirmPassword ?? faker.internet.password(),
}));

export default UserDataFactory;
