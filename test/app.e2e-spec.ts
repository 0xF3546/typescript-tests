import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
    let app: INestApplication;

    beforeEach(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        app = moduleFixture.createNestApplication();
        app.setGlobalPrefix('api');
        await app.init();
    });

    afterEach(async () => {
        await app.close();
    });

    it('/ (GET)', () => {
        return request(app.getHttpServer())
            .get('/api')
            .expect(200)
            .expect('Welcome to NestJS Backend API!');
    });

    it('/health (GET)', () => {
        return request(app.getHttpServer())
            .get('/api/health')
            .expect(200)
            .expect((res) => {
                expect(res.body).toHaveProperty('status', 'ok');
                expect(res.body).toHaveProperty('timestamp');
            });
    });
});

describe('UsersController (e2e)', () => {
    let app: INestApplication;

    beforeEach(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        app = moduleFixture.createNestApplication();
        app.setGlobalPrefix('api');
        await app.init();
    });

    afterEach(async () => {
        await app.close();
    });

    describe('/users (POST)', () => {
        it('should create a new user', () => {
            const createUserDto = {
                email: 'test@example.com',
                name: 'Test User',
            };

            return request(app.getHttpServer())
                .post('/api/users')
                .send(createUserDto)
                .expect(201)
                .expect((res) => {
                    expect(res.body).toHaveProperty('id');
                    expect(res.body.email).toBe(createUserDto.email);
                    expect(res.body.name).toBe(createUserDto.name);
                    expect(res.body).toHaveProperty('createdAt');
                    expect(res.body).toHaveProperty('updatedAt');
                });
        });
    });

    describe('/users (GET)', () => {
        it('should return an empty array initially', () => {
            return request(app.getHttpServer())
                .get('/api/users')
                .expect(200)
                .expect([]);
        });

        it('should return all users', async () => {
            const createUserDto1 = {
                email: 'test1@example.com',
                name: 'Test User 1',
            };
            const createUserDto2 = {
                email: 'test2@example.com',
                name: 'Test User 2',
            };

            await request(app.getHttpServer()).post('/api/users').send(createUserDto1);
            await request(app.getHttpServer()).post('/api/users').send(createUserDto2);

            return request(app.getHttpServer())
                .get('/api/users')
                .expect(200)
                .expect((res) => {
                    expect(res.body).toHaveLength(2);
                    expect(res.body[0].email).toBe(createUserDto1.email);
                    expect(res.body[1].email).toBe(createUserDto2.email);
                });
        });
    });

    describe('/users/:id (GET)', () => {
        it('should return a single user', async () => {
            const createUserDto = {
                email: 'test@example.com',
                name: 'Test User',
            };

            const createRes = await request(app.getHttpServer())
                .post('/api/users')
                .send(createUserDto);

            const userId = createRes.body.id;

            return request(app.getHttpServer())
                .get(`/api/users/${userId}`)
                .expect(200)
                .expect((res) => {
                    expect(res.body.id).toBe(userId);
                    expect(res.body.email).toBe(createUserDto.email);
                    expect(res.body.name).toBe(createUserDto.name);
                });
        });

        it('should return 404 for non-existent user', () => {
            return request(app.getHttpServer()).get('/api/users/999').expect(404);
        });
    });

    describe('/users/:id (PUT)', () => {
        it('should update a user', async () => {
            const createUserDto = {
                email: 'test@example.com',
                name: 'Test User',
            };

            const createRes = await request(app.getHttpServer())
                .post('/api/users')
                .send(createUserDto);

            const userId = createRes.body.id;

            const updateUserDto = {
                name: 'Updated Name',
            };

            return request(app.getHttpServer())
                .put(`/api/users/${userId}`)
                .send(updateUserDto)
                .expect(200)
                .expect((res) => {
                    expect(res.body.id).toBe(userId);
                    expect(res.body.name).toBe(updateUserDto.name);
                    expect(res.body.email).toBe(createUserDto.email);
                });
        });

        it('should return 404 for non-existent user', () => {
            const updateUserDto = {
                name: 'Updated Name',
            };

            return request(app.getHttpServer())
                .put('/api/users/999')
                .send(updateUserDto)
                .expect(404);
        });
    });

    describe('/users/:id (DELETE)', () => {
        it('should delete a user', async () => {
            const createUserDto = {
                email: 'test@example.com',
                name: 'Test User',
            };

            const createRes = await request(app.getHttpServer())
                .post('/api/users')
                .send(createUserDto);

            const userId = createRes.body.id;

            await request(app.getHttpServer()).delete(`/api/users/${userId}`).expect(204);

            return request(app.getHttpServer()).get(`/api/users/${userId}`).expect(404);
        });

        it('should return 404 for non-existent user', () => {
            return request(app.getHttpServer()).delete('/api/users/999').expect(404);
        });
    });
});
