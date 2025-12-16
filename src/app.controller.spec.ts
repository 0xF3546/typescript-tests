import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { mockHealthResponse, mockWelcomeMessage } from './__mocks__/app.mock';

describe('AppController', () => {
  let appController: AppController;
  let appService: AppService;

  const mockAppService = {
    getHello: jest.fn(),
    getHealth: jest.fn(),
  };

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        {
          provide: AppService,
          useValue: mockAppService,
        },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
    appService = app.get<AppService>(AppService);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(appController).toBeDefined();
  });

  it('should have service injected', () => {
    expect(appService).toBeDefined();
  });

  describe('root', () => {
    it('should return welcome message with mock data', () => {
      mockAppService.getHello.mockReturnValue(mockWelcomeMessage);

      const result = appController.getHello();

      expect(result).toBe(mockWelcomeMessage);
      expect(mockAppService.getHello).toHaveBeenCalledTimes(1);
    });

    it('should call appService.getHello', () => {
      mockAppService.getHello.mockReturnValue(mockWelcomeMessage);

      appController.getHello();

      expect(mockAppService.getHello).toHaveBeenCalled();
    });

    it('should return string type', () => {
      mockAppService.getHello.mockReturnValue(mockWelcomeMessage);

      const result = appController.getHello();

      expect(typeof result).toBe('string');
    });
  });

  describe('health', () => {
    it('should return health status with mock data', () => {
      mockAppService.getHealth.mockReturnValue(mockHealthResponse);

      const result = appController.getHealth();

      expect(result).toEqual(mockHealthResponse);
      expect(result).toHaveProperty('status', 'ok');
      expect(result).toHaveProperty('timestamp');
      expect(mockAppService.getHealth).toHaveBeenCalledTimes(1);
    });

    it('should call appService.getHealth', () => {
      mockAppService.getHealth.mockReturnValue(mockHealthResponse);

      appController.getHealth();

      expect(mockAppService.getHealth).toHaveBeenCalled();
      expect(mockAppService.getHealth).toHaveBeenCalledTimes(1);
    });

    it('should return object with correct structure', () => {
      mockAppService.getHealth.mockReturnValue(mockHealthResponse);

      const result = appController.getHealth();

      expect(typeof result).toBe('object');
      expect(typeof result.status).toBe('string');
      expect(typeof result.timestamp).toBe('string');
    });

    it('should return status ok', () => {
      mockAppService.getHealth.mockReturnValue(mockHealthResponse);

      const result = appController.getHealth();

      expect(result.status).toBe('ok');
    });

    it('should return valid timestamp format', () => {
      mockAppService.getHealth.mockReturnValue(mockHealthResponse);

      const result = appController.getHealth();

      expect(result.timestamp).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
    });
  });

  describe('integration with service mock', () => {
    it('should use mocked service for all endpoints', () => {
      mockAppService.getHello.mockReturnValue(mockWelcomeMessage);
      mockAppService.getHealth.mockReturnValue(mockHealthResponse);

      const helloResult = appController.getHello();
      const healthResult = appController.getHealth();

      expect(helloResult).toBe(mockWelcomeMessage);
      expect(healthResult).toEqual(mockHealthResponse);
      expect(mockAppService.getHello).toHaveBeenCalled();
      expect(mockAppService.getHealth).toHaveBeenCalled();
    });
  });
});
