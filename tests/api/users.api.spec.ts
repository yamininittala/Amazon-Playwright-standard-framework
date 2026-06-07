import { expect, test } from '@playwright/test';
import { usersApi } from '../fixtures/testData';

test.describe('Users API – contract and integration checks', () => {
  test('should return a user by id', async ({ request }) => {
    const response = await request.get(`/users/${usersApi.validUserId}`);
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body).toMatchObject({
      id: usersApi.validUserId,
      email: expect.stringContaining('@')
    });
  });

  test('should return 404 for a missing user', async ({ request }) => {
    const response = await request.get(`/users/${usersApi.missingUserId}`);

    expect(response.status()).toBe(404);
  });

  test('should create a user and echo back all submitted fields', async ({ request }) => {
    const response = await request.post('/users', {
      data: usersApi.createUserPayload
    });
    const body = await response.json();

    expect(response.status()).toBe(201);
    expect(body.name).toBe(usersApi.createUserPayload.name);
    expect(body.username).toBe(usersApi.createUserPayload.username);
    expect(body.email).toBe(usersApi.createUserPayload.email);
    expect(body.id).toBeTruthy();
  });

  test('should chain: retrieve a user then verify their posts exist', async ({ request }) => {
    // Step 1: fetch user
    const userResponse = await request.get(`/users/${usersApi.validUserId}`);
    expect(userResponse.status()).toBe(200);
    const user = await userResponse.json();

    // Step 2: use the resolved user id to fetch related posts
    const postsResponse = await request.get(`/posts?userId=${user.id}`);
    expect(postsResponse.status()).toBe(200);
    const posts = await postsResponse.json();

    // Step 3: assert cross-resource relationship integrity
    expect(posts.length).toBeGreaterThan(0);
    posts.forEach((post: { userId: number }) => {
      expect(post.userId).toBe(user.id);
    });
  });

  test('GET /users/1 should respond within 2000 ms', async ({ request }) => {
    const start = Date.now();
    const response = await request.get('/users/1');
    const elapsed = Date.now() - start;

    expect(response.status()).toBe(200);
    expect(elapsed).toBeLessThan(2000);
  });
});
