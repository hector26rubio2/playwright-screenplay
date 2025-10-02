import { faker } from '@faker-js/faker';

export interface User {
    username: string;
    password: string;
    role: 'admin' | 'user';
}

export class UserFactory {
    static create(role: 'admin' | 'user'): User {
        return {
            username: faker.internet.username(),
            password: faker.internet.password(),
            role,
        };
    }
}
