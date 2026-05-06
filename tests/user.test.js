const request = require('supertest');
const app = require('../src/app');
const User = require('../src/models/User');

// This runs before every single test to clear the database
beforeEach(async () => {
    await User.deleteMany();
});

test('Should signup a new user', async () => {
    const response = await request(app).post('/users').send({
        email: 'test@example.com',
        password: 'Password123!'
    }).expect(201);

    // Assert: Check if the user was actually saved to the DB
    const user = await User.findById(response.body.user._id);
    expect(user).not.toBeNull();

    // Assert: Check if the password is NOT stored as plain text
    expect(user.password).not.toBe('Password123!');
});