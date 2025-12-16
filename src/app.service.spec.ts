import { Test, TestingModule } from '@nestjs/testing';
import { AppService } from './app.service';
import { mockWelcomeMessage } from './__mocks__/app.mock';

describe('AppService', () => {
  let service: AppService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AppService],
    }).compile();

    service = module.get<AppService>(AppService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getHello', () => {
    it('should return welcome message', () => {
      const result = service.getHello();

      expect(result).toBe(mockWelcomeMessage);
      expect(result).toBe('Welcome to NestJS Backend API!');
    });

    it('should return a string', () => {
      const result = service.getHello();

      expect(typeof result).toBe('string');
    });

    it('should always return the same message', () => {
      const result1 = service.getHello();
      const result2 = service.getHello();

      expect(result1).toBe(result2);
    });
  });

  describe('getHealth', () => {
    it('should return health object with status and timestamp', () => {
      const result = service.getHealth();

      expect(result).toHaveProperty('status', 'ok');
      expect(result).toHaveProperty('timestamp');
      expect(result.status).toBe('ok');
    });

    it('should return valid ISO timestamp', () => {
      const result = service.getHealth();
      const date = new Date(result.timestamp);

      expect(date.toISOString()).toBe(result.timestamp);
      expect(result.timestamp).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
    });

    it('should return current timestamp', () => {
      const before = new Date();
      const result = service.getHealth();
      const after = new Date();

      const timestamp = new Date(result.timestamp);
      expect(timestamp.getTime()).toBeGreaterThanOrEqual(before.getTime());
      expect(timestamp.getTime()).toBeLessThanOrEqual(after.getTime());
    });

    it('should return different timestamps on successive calls', (done) => {
      const result1 = service.getHealth();

      setTimeout(() => {
        const result2 = service.getHealth();
        expect(result2.timestamp).not.toBe(result1.timestamp);
        done();
      }, 10);
    });

    it('should have correct object structure', () => {
      const result = service.getHealth();

      expect(Object.keys(result)).toEqual(['status', 'timestamp']);
      expect(Object.keys(result).length).toBe(2);
    });

    it('should return object with ok status', () => {
      const result = service.getHealth();

      expect(result.status).toBe('ok');
      expect(result.status).not.toBe('error');
      expect(result.status).not.toBe('degraded');
    });
  });
});
