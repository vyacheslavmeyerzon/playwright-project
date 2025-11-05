import { test, expect } from '../../fixtures/api.fixture';
import { createTestUser } from '../../test-data/users.data';
import { samplePayloads } from '../../test-data/api-endpoints';
import { HTTP_STATUS, TEST_TAGS } from '../../config/constants';

/**
 * API Tests for User Management
 */
test.describe('API - User Management', () => {
  let createdUserId: string;

  test(`${TEST_TAGS.API} ${TEST_TAGS.SMOKE} - GET /api/users - Get all users`, async ({ authenticatedApi }) => {
    await test.step('Send GET request to fetch all users', async () => {
      const response = await authenticatedApi.getUsers();

      await test.step('Verify response status', async () => {
        await authenticatedApi.assertStatus(response, HTTP_STATUS.OK);
      });

      await test.step('Verify response body contains users array', async () => {
        const body = await response.json();
        expect(body).toHaveProperty('users');
        expect(Array.isArray(body.users)).toBeTruthy();
      });
    });
  });

  test(`${TEST_TAGS.API} ${TEST_TAGS.CRITICAL} - POST /api/users - Create new user`, async ({ authenticatedApi }) => {
    const newUser = createTestUser();

    const response = await test.step('Send POST request to create user', async () => {
      return await authenticatedApi.createUser({
        email: newUser.email,
        password: newUser.password,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        role: newUser.role,
      });
    });

    await test.step('Verify user is created successfully', async () => {
      await authenticatedApi.assertStatus(response, HTTP_STATUS.CREATED);

      const body = await response.json();
      expect(body).toHaveProperty('id');
      expect(body.email).toBe(newUser.email);
      expect(body.firstName).toBe(newUser.firstName);
      expect(body.lastName).toBe(newUser.lastName);

      // Store created user ID for cleanup
      createdUserId = body.id;
    });
  });

  test(`${TEST_TAGS.API} - GET /api/users/:id - Get user by ID`, async ({ authenticatedApi }) => {
    // First create a user
    const newUser = createTestUser();
    const createResponse = await authenticatedApi.createUser(samplePayloads.createUser);
    const createdUser = await createResponse.json();

    await test.step('Send GET request to fetch user by ID', async () => {
      const response = await authenticatedApi.getUserById(createdUser.id);

      await test.step('Verify response status and data', async () => {
        await authenticatedApi.assertStatus(response, HTTP_STATUS.OK);

        const body = await response.json();
        expect(body.id).toBe(createdUser.id);
        expect(body.email).toBe(createdUser.email);
      });
    });

    // Cleanup
    await authenticatedApi.deleteUser(createdUser.id);
  });

  test(`${TEST_TAGS.API} - PUT /api/users/:id - Update user`, async ({ authenticatedApi }) => {
    // Create a user first
    const createResponse = await authenticatedApi.createUser(samplePayloads.createUser);
    const createdUser = await createResponse.json();

    await test.step('Send PUT request to update user', async () => {
      const updatedData = {
        firstName: 'Updated',
        lastName: 'Name',
      };

      const response = await authenticatedApi.updateUser(createdUser.id, updatedData);

      await test.step('Verify user is updated', async () => {
        await authenticatedApi.assertStatus(response, HTTP_STATUS.OK);

        const body = await response.json();
        expect(body.firstName).toBe(updatedData.firstName);
        expect(body.lastName).toBe(updatedData.lastName);
      });
    });

    // Cleanup
    await authenticatedApi.deleteUser(createdUser.id);
  });

  test(`${TEST_TAGS.API} - DELETE /api/users/:id - Delete user`, async ({ authenticatedApi }) => {
    // Create a user first
    const createResponse = await authenticatedApi.createUser(samplePayloads.createUser);
    const createdUser = await createResponse.json();

    await test.step('Send DELETE request', async () => {
      const response = await authenticatedApi.deleteUser(createdUser.id);

      await test.step('Verify user is deleted', async () => {
        await authenticatedApi.assertStatus(response, HTTP_STATUS.NO_CONTENT);
      });
    });

    await test.step('Verify user no longer exists', async () => {
      const getResponse = await authenticatedApi.getUserById(createdUser.id);
      await authenticatedApi.assertStatus(getResponse, HTTP_STATUS.NOT_FOUND);
    });
  });

  test(`${TEST_TAGS.API} - GET /api/users/:id - Returns 404 for non-existent user`, async ({ authenticatedApi }) => {
    const nonExistentId = '999999';

    await test.step('Request non-existent user', async () => {
      const response = await authenticatedApi.getUserById(nonExistentId);

      await test.step('Verify 404 response', async () => {
        await authenticatedApi.assertStatus(response, HTTP_STATUS.NOT_FOUND);
      });
    });
  });

  test(`${TEST_TAGS.API} - POST /api/users - Fails with invalid email`, async ({ authenticatedApi }) => {
    const invalidUser = {
      email: 'invalid-email',
      password: 'Test123!',
      firstName: 'Test',
      lastName: 'User',
      role: 'user',
    };

    await test.step('Send POST request with invalid email', async () => {
      const response = await authenticatedApi.createUser(invalidUser);

      await test.step('Verify validation error', async () => {
        await authenticatedApi.assertStatus(response, HTTP_STATUS.BAD_REQUEST);

        const body = await response.json();
        expect(body).toHaveProperty('errors');
        expect(body.errors).toContainEqual(
          expect.objectContaining({
            field: 'email',
          }),
        );
      });
    });
  });

  test(`${TEST_TAGS.API} - POST /api/users - Fails with duplicate email`, async ({ authenticatedApi }) => {
    // Create first user
    const user = createTestUser();
    const createResponse = await authenticatedApi.createUser({
      email: user.email,
      password: user.password,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
    });
    const firstUser = await createResponse.json();

    await test.step('Attempt to create user with same email', async () => {
      const response = await authenticatedApi.createUser({
        email: user.email,
        password: 'Different123!',
        firstName: 'Different',
        lastName: 'User',
        role: 'user',
      });

      await test.step('Verify conflict error', async () => {
        await authenticatedApi.assertStatus(response, HTTP_STATUS.CONFLICT);
      });
    });

    // Cleanup
    await authenticatedApi.deleteUser(firstUser.id);
  });

  test(`${TEST_TAGS.API} ${TEST_TAGS.REGRESSION} - GET /api/users - Supports pagination`, async ({ authenticatedApi }) => {
    await test.step('Request first page', async () => {
      const response = await authenticatedApi.get('/api/users', {
        params: { page: 1, limit: 10 },
      });

      await test.step('Verify pagination response', async () => {
        await authenticatedApi.assertOk(response);

        const body = await response.json();
        expect(body).toHaveProperty('users');
        expect(body).toHaveProperty('page');
        expect(body).toHaveProperty('totalPages');
        expect(body).toHaveProperty('totalCount');
        expect(body.page).toBe(1);
      });
    });
  });

  test(`${TEST_TAGS.API} - Unauthorized request without authentication`, async ({ api }) => {
    await test.step('Send request without auth token', async () => {
      const response = await api.getUsers();

      await test.step('Verify unauthorized response', async () => {
        await api.assertStatus(response, HTTP_STATUS.UNAUTHORIZED);
      });
    });
  });

  test(`${TEST_TAGS.API} - Response time is acceptable`, async ({ authenticatedApi }) => {
    const startTime = Date.now();

    await test.step('Measure API response time', async () => {
      await authenticatedApi.getUsers();
      const endTime = Date.now();
      const responseTime = endTime - startTime;

      await test.step('Verify response time is under threshold', async () => {
        expect(responseTime).toBeLessThan(2000); // Should respond within 2 seconds
      });
    });
  });

  test(`${TEST_TAGS.API} - API returns proper content-type headers`, async ({ authenticatedApi }) => {
    await test.step('Send request and check headers', async () => {
      const response = await authenticatedApi.getUsers();

      await test.step('Verify content-type header', async () => {
        const headers = authenticatedApi.getHeaders(response);
        expect(headers['content-type']).toContain('application/json');
      });
    });
  });
});
