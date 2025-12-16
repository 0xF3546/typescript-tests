import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { NotFoundException } from '@nestjs/common';
import {
  mockUser,
  mockUsers,
  mockCreateUserDto,
  mockUpdateUserDto,
} from './__mocks__/user.mock';

describe('UsersController', () => {
  let controller: UsersController;
  let service: UsersService;

  const mockUsersService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: mockUsersService,
        },
      ],
    }).compile();

    controller = module.get<UsersController>(UsersController);
    service = module.get<UsersService>(UsersService);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should have service injected', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new user with mock data', () => {
      mockUsersService.create.mockReturnValue(mockUser);

      const result = controller.create(mockCreateUserDto);

      expect(result).toBe(mockUser);
      expect(mockUsersService.create).toHaveBeenCalledWith(mockCreateUserDto);
      expect(mockUsersService.create).toHaveBeenCalledTimes(1);
    });

    it('should call service.create with correct parameters', () => {
      const createUserDto: CreateUserDto = {
        email: 'test@example.com',
        name: 'Test User',
      };
      mockUsersService.create.mockReturnValue(mockUser);

      controller.create(createUserDto);

      expect(mockUsersService.create).toHaveBeenCalledWith(createUserDto);
    });

    it('should return the created user', () => {
      const expectedUser = { ...mockUser, id: 5 };
      mockUsersService.create.mockReturnValue(expectedUser);

      const result = controller.create(mockCreateUserDto);

      expect(result).toEqual(expectedUser);
      expect(result.id).toBe(5);
    });
  });

  describe('findAll', () => {
    it('should return an array of all users with mock data', () => {
      mockUsersService.findAll.mockReturnValue(mockUsers);

      const result = controller.findAll();

      expect(result).toBe(mockUsers);
      expect(result).toHaveLength(3);
      expect(mockUsersService.findAll).toHaveBeenCalledTimes(1);
    });

    it('should return an empty array when no users exist', () => {
      mockUsersService.findAll.mockReturnValue([]);

      const result = controller.findAll();

      expect(result).toEqual([]);
      expect(result).toHaveLength(0);
    });

    it('should call service.findAll', () => {
      mockUsersService.findAll.mockReturnValue(mockUsers);

      controller.findAll();

      expect(mockUsersService.findAll).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a single user by id with mock data', () => {
      mockUsersService.findOne.mockReturnValue(mockUser);

      const result = controller.findOne(1);

      expect(result).toBe(mockUser);
      expect(mockUsersService.findOne).toHaveBeenCalledWith(1);
      expect(mockUsersService.findOne).toHaveBeenCalledTimes(1);
    });

    it('should call service.findOne with correct id', () => {
      const userId = 42;
      mockUsersService.findOne.mockReturnValue(mockUser);

      controller.findOne(userId);

      expect(mockUsersService.findOne).toHaveBeenCalledWith(userId);
    });

    it('should throw NotFoundException when user does not exist', () => {
      mockUsersService.findOne.mockImplementation(() => {
        throw new NotFoundException('User with ID 999 not found');
      });

      expect(() => controller.findOne(999)).toThrow(NotFoundException);
    });

    it('should return user with all properties', () => {
      mockUsersService.findOne.mockReturnValue(mockUser);

      const result = controller.findOne(1);

      expect(result).toHaveProperty('id');
      expect(result).toHaveProperty('email');
      expect(result).toHaveProperty('name');
      expect(result).toHaveProperty('createdAt');
      expect(result).toHaveProperty('updatedAt');
    });
  });

  describe('update', () => {
    it('should update a user with mock data', () => {
      const updatedUser = { ...mockUser, ...mockUpdateUserDto };
      mockUsersService.update.mockReturnValue(updatedUser);

      const result = controller.update(1, mockUpdateUserDto);

      expect(result).toEqual(updatedUser);
      expect(mockUsersService.update).toHaveBeenCalledWith(1, mockUpdateUserDto);
      expect(mockUsersService.update).toHaveBeenCalledTimes(1);
    });

    it('should call service.update with correct parameters', () => {
      const userId = 5;
      const updateDto: UpdateUserDto = { name: 'New Name' };
      const updatedUser = { ...mockUser, ...updateDto };
      mockUsersService.update.mockReturnValue(updatedUser);

      controller.update(userId, updateDto);

      expect(mockUsersService.update).toHaveBeenCalledWith(userId, updateDto);
    });

    it('should return updated user with changed fields', () => {
      const updateDto: UpdateUserDto = {
        email: 'newemail@example.com',
        name: 'New Name',
      };
      const updatedUser = { ...mockUser, ...updateDto };
      mockUsersService.update.mockReturnValue(updatedUser);

      const result = controller.update(1, updateDto);

      expect(result.email).toBe(updateDto.email);
      expect(result.name).toBe(updateDto.name);
    });

    it('should throw NotFoundException when user does not exist', () => {
      mockUsersService.update.mockImplementation(() => {
        throw new NotFoundException('User with ID 999 not found');
      });

      expect(() => controller.update(999, mockUpdateUserDto)).toThrow(NotFoundException);
    });

    it('should handle partial updates', () => {
      const partialUpdate: UpdateUserDto = { name: 'Only Name Updated' };
      const updatedUser = { ...mockUser, name: 'Only Name Updated' };
      mockUsersService.update.mockReturnValue(updatedUser);

      const result = controller.update(1, partialUpdate);

      expect(result.name).toBe('Only Name Updated');
      expect(result.email).toBe(mockUser.email);
    });
  });

  describe('remove', () => {
    it('should remove a user with mock data', () => {
      mockUsersService.remove.mockReturnValue(undefined);

      const result = controller.remove(1);

      expect(result).toBeUndefined();
      expect(mockUsersService.remove).toHaveBeenCalledWith(1);
      expect(mockUsersService.remove).toHaveBeenCalledTimes(1);
    });

    it('should call service.remove with correct id', () => {
      const userId = 42;
      mockUsersService.remove.mockReturnValue(undefined);

      controller.remove(userId);

      expect(mockUsersService.remove).toHaveBeenCalledWith(userId);
    });

    it('should throw NotFoundException when user does not exist', () => {
      mockUsersService.remove.mockImplementation(() => {
        throw new NotFoundException('User with ID 999 not found');
      });

      expect(() => controller.remove(999)).toThrow(NotFoundException);
    });

    it('should not return any value', () => {
      mockUsersService.remove.mockReturnValue(undefined);

      const result = controller.remove(1);

      expect(result).toBeUndefined();
    });
  });

  describe('integration with service mock', () => {
    it('should properly use mocked service for complete CRUD flow', () => {
      mockUsersService.create.mockReturnValue(mockUser);
      const created = controller.create(mockCreateUserDto);
      expect(created).toBe(mockUser);

      mockUsersService.findAll.mockReturnValue([mockUser]);
      const allUsers = controller.findAll();
      expect(allUsers).toHaveLength(1);

      mockUsersService.findOne.mockReturnValue(mockUser);
      const found = controller.findOne(1);
      expect(found).toBe(mockUser);

      const updatedUser = { ...mockUser, ...mockUpdateUserDto };
      mockUsersService.update.mockReturnValue(updatedUser);
      const updated = controller.update(1, mockUpdateUserDto);
      expect(updated).toEqual(updatedUser);

      mockUsersService.remove.mockReturnValue(undefined);
      controller.remove(1);

      expect(mockUsersService.create).toHaveBeenCalled();
      expect(mockUsersService.findAll).toHaveBeenCalled();
      expect(mockUsersService.findOne).toHaveBeenCalled();
      expect(mockUsersService.update).toHaveBeenCalled();
      expect(mockUsersService.remove).toHaveBeenCalled();
    });
  });
});
