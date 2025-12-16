import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { NotFoundException } from '@nestjs/common';
import { mockUser, mockCreateUserDto, mockUpdateUserDto } from './__mocks__/user.mock';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersService],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  afterEach(() => {
    service['users'] = [];
    service['currentId'] = 1;
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new user with mock data', () => {
      const user = service.create(mockCreateUserDto);

      expect(user).toBeDefined();
      expect(user.id).toBe(1);
      expect(user.email).toBe(mockCreateUserDto.email);
      expect(user.name).toBe(mockCreateUserDto.name);
      expect(user.createdAt).toBeInstanceOf(Date);
      expect(user.updatedAt).toBeInstanceOf(Date);
    });

    it('should create a user with all required fields', () => {
      const createUserDto: CreateUserDto = {
        email: 'test@example.com',
        name: 'Test User',
      };

      const user = service.create(createUserDto);

      expect(user).toMatchObject({
        email: createUserDto.email,
        name: createUserDto.name,
      });
      expect(user).toHaveProperty('id');
      expect(user).toHaveProperty('createdAt');
      expect(user).toHaveProperty('updatedAt');
    });

    it('should increment user ID for each new user', () => {
      const createUserDto1: CreateUserDto = {
        email: 'test1@example.com',
        name: 'User 1',
      };
      const createUserDto2: CreateUserDto = {
        email: 'test2@example.com',
        name: 'User 2',
      };

      const user1 = service.create(createUserDto1);
      const user2 = service.create(createUserDto2);

      expect(user1.id).toBe(1);
      expect(user2.id).toBe(2);
    });

    it('should set createdAt and updatedAt to the same time on creation', () => {
      const user = service.create(mockCreateUserDto);

      expect(user.createdAt).toBeDefined();
      expect(user.updatedAt).toBeDefined();
      expect(Math.abs(user.updatedAt.getTime() - user.createdAt.getTime())).toBeLessThan(100);
    });

    it('should add user to the users array', () => {
      expect(service.findAll()).toHaveLength(0);

      service.create(mockCreateUserDto);

      expect(service.findAll()).toHaveLength(1);
    });
  });

  describe('findAll', () => {
    it('should return an empty array when no users exist', () => {
      const users = service.findAll();

      expect(users).toEqual([]);
      expect(users).toHaveLength(0);
    });

    it('should return all users with mock data', () => {
      const createUserDto1: CreateUserDto = {
        email: 'john@example.com',
        name: 'John Doe',
      };
      const createUserDto2: CreateUserDto = {
        email: 'jane@example.com',
        name: 'Jane Smith',
      };
      const createUserDto3: CreateUserDto = {
        email: 'bob@example.com',
        name: 'Bob Johnson',
      };

      service.create(createUserDto1);
      service.create(createUserDto2);
      service.create(createUserDto3);

      const users = service.findAll();

      expect(users).toHaveLength(3);
      expect(users[0]).toMatchObject({
        email: createUserDto1.email,
        name: createUserDto1.name,
      });
      expect(users[1]).toMatchObject({
        email: createUserDto2.email,
        name: createUserDto2.name,
      });
      expect(users[2]).toMatchObject({
        email: createUserDto3.email,
        name: createUserDto3.name,
      });
    });

    it('should return array with correct user properties', () => {
      service.create(mockCreateUserDto);

      const users = service.findAll();

      expect(users[0]).toHaveProperty('id');
      expect(users[0]).toHaveProperty('email');
      expect(users[0]).toHaveProperty('name');
      expect(users[0]).toHaveProperty('createdAt');
      expect(users[0]).toHaveProperty('updatedAt');
    });

    it('should return a copy of the users array', () => {
      service.create(mockCreateUserDto);

      const users1 = service.findAll();
      const users2 = service.findAll();

      expect(users1).toEqual(users2);
      expect(users1).toBe(users2);
    });
  });

  describe('findOne', () => {
    it('should return a user by id with mock data', () => {
      const createdUser = service.create(mockCreateUserDto);
      const foundUser = service.findOne(createdUser.id);

      expect(foundUser).toBeDefined();
      expect(foundUser.id).toBe(createdUser.id);
      expect(foundUser.email).toBe(mockCreateUserDto.email);
      expect(foundUser.name).toBe(mockCreateUserDto.name);
    });

    it('should return the exact user object', () => {
      const createUserDto: CreateUserDto = {
        email: 'specific@example.com',
        name: 'Specific User',
      };

      const createdUser = service.create(createUserDto);
      const foundUser = service.findOne(createdUser.id);

      expect(foundUser).toBe(createdUser);
      expect(foundUser).toEqual(createdUser);
    });

    it('should find correct user when multiple users exist', () => {
      const user1 = service.create({ email: 'user1@example.com', name: 'User 1' });
      const user2 = service.create({ email: 'user2@example.com', name: 'User 2' });
      const user3 = service.create({ email: 'user3@example.com', name: 'User 3' });

      const foundUser = service.findOne(user2.id);

      expect(foundUser).toBe(user2);
      expect(foundUser.email).toBe('user2@example.com');
    });

    it('should throw NotFoundException if user does not exist', () => {
      expect(() => service.findOne(999)).toThrow(NotFoundException);
      expect(() => service.findOne(999)).toThrow('User with ID 999 not found');
    });

    it('should throw NotFoundException with correct error message', () => {
      const nonExistentId = 12345;

      expect(() => service.findOne(nonExistentId)).toThrow(
        `User with ID ${nonExistentId} not found`,
      );
    });

    it('should throw NotFoundException for negative IDs', () => {
      expect(() => service.findOne(-1)).toThrow(NotFoundException);
    });

    it('should throw NotFoundException for ID 0', () => {
      expect(() => service.findOne(0)).toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update user email with mock data', () => {
      const user = service.create(mockCreateUserDto);
      const updateDto: UpdateUserDto = {
        email: mockUpdateUserDto.email,
      };

      const updatedUser = service.update(user.id, updateDto);

      expect(updatedUser.email).toBe(mockUpdateUserDto.email);
      expect(updatedUser.name).toBe(mockCreateUserDto.name);
      expect(updatedUser.id).toBe(user.id);
    });

    it('should update user name with mock data', () => {
      const user = service.create(mockCreateUserDto);
      const updateDto: UpdateUserDto = {
        name: mockUpdateUserDto.name,
      };

      const updatedUser = service.update(user.id, updateDto);

      expect(updatedUser.name).toBe(mockUpdateUserDto.name);
      expect(updatedUser.email).toBe(mockCreateUserDto.email);
    });

    it('should update both email and name', () => {
      const createUserDto: CreateUserDto = {
        email: 'original@example.com',
        name: 'Original Name',
      };
      const user = service.create(createUserDto);

      const updatedUser = service.update(user.id, mockUpdateUserDto);

      expect(updatedUser.email).toBe(mockUpdateUserDto.email);
      expect(updatedUser.name).toBe(mockUpdateUserDto.name);
    });

    it('should update only email when name is undefined', () => {
      const user = service.create(mockCreateUserDto);
      const originalName = user.name;

      const updateDto: UpdateUserDto = {
        email: 'newemail@example.com',
      };

      const updatedUser = service.update(user.id, updateDto);

      expect(updatedUser.email).toBe('newemail@example.com');
      expect(updatedUser.name).toBe(originalName);
    });

    it('should update only name when email is undefined', () => {
      const user = service.create(mockCreateUserDto);
      const originalEmail = user.email;

      const updateDto: UpdateUserDto = {
        name: 'New Name Only',
      };

      const updatedUser = service.update(user.id, updateDto);

      expect(updatedUser.name).toBe('New Name Only');
      expect(updatedUser.email).toBe(originalEmail);
    });

    it('should update updatedAt timestamp', () => {
      const user = service.create(mockCreateUserDto);
      const originalUpdatedAt = user.updatedAt;

      const updateUserDto: UpdateUserDto = {
        name: 'Updated Name',
      };

      const updatedUser = service.update(user.id, updateUserDto);

      expect(updatedUser.updatedAt.getTime()).toBeGreaterThanOrEqual(
        originalUpdatedAt.getTime(),
      );
    });

    it('should not change createdAt timestamp', () => {
      const user = service.create(mockCreateUserDto);
      const originalCreatedAt = user.createdAt;

      const updatedUser = service.update(user.id, mockUpdateUserDto);

      expect(updatedUser.createdAt).toEqual(originalCreatedAt);
    });

    it('should return the same user object reference', () => {
      const user = service.create(mockCreateUserDto);
      const updatedUser = service.update(user.id, mockUpdateUserDto);

      expect(updatedUser).toBe(user);
    });

    it('should throw NotFoundException if user does not exist', () => {
      const updateUserDto: UpdateUserDto = {
        name: 'Updated Name',
      };

      expect(() => service.update(999, updateUserDto)).toThrow(NotFoundException);
      expect(() => service.update(999, updateUserDto)).toThrow('User with ID 999 not found');
    });

    it('should handle empty update dto', () => {
      const user = service.create(mockCreateUserDto);
      const originalEmail = user.email;
      const originalName = user.name;

      const updatedUser = service.update(user.id, {});

      expect(updatedUser.email).toBe(originalEmail);
      expect(updatedUser.name).toBe(originalName);
    });

    it('should update user in the correct position when multiple users exist', () => {
      const user1 = service.create({ email: 'user1@example.com', name: 'User 1' });
      const user2 = service.create({ email: 'user2@example.com', name: 'User 2' });
      const user3 = service.create({ email: 'user3@example.com', name: 'User 3' });

      service.update(user2.id, { name: 'Updated User 2' });

      const allUsers = service.findAll();
      expect(allUsers[0].name).toBe('User 1');
      expect(allUsers[1].name).toBe('Updated User 2');
      expect(allUsers[2].name).toBe('User 3');
    });
  });

  describe('remove', () => {
    it('should remove a user with mock data', () => {
      const user = service.create(mockCreateUserDto);

      expect(service.findAll()).toHaveLength(1);

      service.remove(user.id);

      expect(service.findAll()).toHaveLength(0);
    });

    it('should remove correct user when multiple users exist', () => {
      const user1 = service.create({ email: 'user1@example.com', name: 'User 1' });
      const user2 = service.create({ email: 'user2@example.com', name: 'User 2' });
      const user3 = service.create({ email: 'user3@example.com', name: 'User 3' });

      expect(service.findAll()).toHaveLength(3);

      service.remove(user2.id);

      const remainingUsers = service.findAll();
      expect(remainingUsers).toHaveLength(2);
      expect(remainingUsers[0].id).toBe(user1.id);
      expect(remainingUsers[1].id).toBe(user3.id);
    });

    it('should make removed user unfindable', () => {
      const user = service.create(mockCreateUserDto);

      service.remove(user.id);

      expect(() => service.findOne(user.id)).toThrow(NotFoundException);
    });

    it('should throw NotFoundException if user does not exist', () => {
      expect(() => service.remove(999)).toThrow(NotFoundException);
      expect(() => service.remove(999)).toThrow('User with ID 999 not found');
    });

    it('should throw NotFoundException with correct error message', () => {
      const nonExistentId = 12345;

      expect(() => service.remove(nonExistentId)).toThrow(
        `User with ID ${nonExistentId} not found`,
      );
    });

    it('should throw NotFoundException for negative IDs', () => {
      expect(() => service.remove(-1)).toThrow(NotFoundException);
    });

    it('should not affect other users when removing one', () => {
      const user1 = service.create({ email: 'user1@example.com', name: 'User 1' });
      const user2 = service.create({ email: 'user2@example.com', name: 'User 2' });

      service.remove(user1.id);

      const foundUser2 = service.findOne(user2.id);
      expect(foundUser2).toBeDefined();
      expect(foundUser2.email).toBe('user2@example.com');
    });

    it('should allow removing all users one by one', () => {
      const user1 = service.create(mockCreateUserDto);
      const user2 = service.create({ email: 'another@example.com', name: 'Another User' });

      service.remove(user1.id);
      expect(service.findAll()).toHaveLength(1);

      service.remove(user2.id);
      expect(service.findAll()).toHaveLength(0);
    });

    it('should throw error when trying to remove same user twice', () => {
      const user = service.create(mockCreateUserDto);

      service.remove(user.id);

      expect(() => service.remove(user.id)).toThrow(NotFoundException);
    });
  });
});
