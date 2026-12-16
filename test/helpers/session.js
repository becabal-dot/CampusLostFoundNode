const request = require('supertest');
const app = require('../../server');

async function loginAs(email, password = 'test-password') {
    const agent = request.agent(app);

    const res = await agent
        .post('/login')
        .type('form')
        .send({ email, password });

    if (res.status !== 302) {
        throw new Error(
            `Expected 302 redirect on login for ${email}, got ${res.status}`
        );
    }

    return agent;
}

module.exports = { loginAs };