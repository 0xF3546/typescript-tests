import { User } from '../entities/user.entity';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';

export const mockUsers: User[] = [
  new User({
    id: 1,
    email: 'john.doe@example.com',
    name: 'John Doe',
    createdAt: new Date('2024-01-01T10:00:00Z'),
    updatedAt: new Date('2024-01-01T10:00:00Z'),
  }),
  new User({
    id: 2,
    email: 'jane.smith@example.com',
    name: 'Jane Smith',
    createdAt: new Date('2024-01-02T12:00:00Z'),
    updatedAt: new Date('2024-01-02T12:00:00Z'),
  }),
  new User({
    id: 3,
    email: 'bob.johnson@example.com',
    name: 'Bob Johnson',
    createdAt: new Date('2024-01-03T14:00:00Z'),
    updatedAt: new Date('2024-01-03T14:00:00Z'),
  }),
];

export const mockCreateUserDto: CreateUserDto = {
  email: 'new.user@example.com',
  name: 'New User',
};

export const mockUpdateUserDto: UpdateUserDto = {
  email: 'updated.email@example.com',
  name: 'Updated Name',
};

export const mockUser: User = new User({
  id: 1,
  email: 'test.user@example.com',
  name: 'Test User',
  createdAt: new Date('2024-01-01T10:00:00Z'),
  updatedAt: new Date('2024-01-01T10:00:00Z'),
});
