const request = require('supertest');
const app = require('../server');
const db = require('../db');
const { loginAs } = require('./helpers/session');

const TEST_TIMEOUT = 15000;

describe('Campus Lost & Found routes', () => {
    afterAll(async () => {
        await db.end();
    });

    it('rejects unauthenticated access to protected routes', async () => {
        const res = await request(app).get('/dashboard');
        expect(res.status).toBe(302);
        expect(res.headers.location).toContain('/login');
    }, TEST_TIMEOUT);

    it('rejects invalid login credentials with 401', async () => {
        const res = await request(app)
            .post('/login')
            .type('form')
            .send({
                email: 's1@my.cspc.edu.ph',
                password: 'wrong-password'
            });

        expect(res.status).toBe(401);
    }, TEST_TIMEOUT);

    it('logs in a student and loads /browse', async () => {
        const agent = await loginAs('s1@my.cspc.edu.ph');
        const res = await agent.get('/browse');

        expect(res.status).toBe(200);
        expect(res.text).toContain('Blue Tumbler');
    }, TEST_TIMEOUT);

    it('submits a valid lost item report via POST /report', async () => {
        const agent = await loginAs('s1@my.cspc.edu.ph');

        const res = await agent
            .post('/report')
            .type('form')
            .send({
                report_type: 'lost',
                item_name: 'Silver Watch',
                category: 'Accessories',
                description: 'Left near the campus gate after afternoon class.',
                color: 'Silver',
                brand: 'Seiko',
                location: 'Main Gate',
                event_date: '2026-12-14'
            });

        expect(res.status).toBe(302);
        expect(res.headers.location).toBe('/my-reports');
    }, TEST_TIMEOUT);

    it('blocks a student from accessing /admin with 403', async () => {
        const agent = await loginAs('s2@my.cspc.edu.ph');
        const res = await agent.get('/admin');

        expect(res.status).toBe(403);
    }, TEST_TIMEOUT);

    it('allows an admin to load /admin', async () => {
        const agent = await loginAs('admin1@cspc.edu.ph');
        const res = await agent.get('/admin');

        expect(res.status).toBe(200);
    }, TEST_TIMEOUT);

    it('prevents item owner from claiming their own item (self-claim 403)', async () => {
        const agent = await loginAs('s1@my.cspc.edu.ph');
        const res = await agent
            .post('/item/7/claim')
            .type('form')
            .send({
                verification_answer: 'Blue Hydro tumbler with sticker',
                contact_info: '09171234567'
            });

        expect(res.status).toBe(403);
    }, TEST_TIMEOUT);

    it('allows another student to submit a claim on approved item 7', async () => {
        const agent = await loginAs('s2@my.cspc.edu.ph');
        const res = await agent
            .post('/item/7/claim')
            .type('form')
            .send({
                verification_answer: 'Saw it near the main library desk',
                contact_info: '09181234567'
            });

        expect(res.status).toBe(302);
        expect(res.headers.location).toBe('/my-claims');
    }, TEST_TIMEOUT);
});