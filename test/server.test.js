const path = require('node:path');
const ejs = require('ejs');
const app = require('../server');

let server;
let baseUrl;

beforeAll(async () => {
    server = app.listen(0);
    await new Promise((resolve) => server.once('listening', resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
});

afterAll(async () => {
    await new Promise((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
    });
});

describe('Server and EJS views', () => {
    it('public account pages render without a database session', async () => {
        const homeResponse = await fetch(`${baseUrl}/`);
        const homeBody = await homeResponse.text();
        expect(homeResponse.status).toBe(200);
        expect(homeBody).toMatch(/class="home-hero"/);
        expect(homeBody).toMatch(/Report Lost Item/);
        expect(homeBody).toMatch(/Report Found Item/);
        expect(homeBody).toMatch(/class="home-feature-grid"/);
        expect(homeBody).toMatch(/src="\/images\/campus-lost-found-logo\.png"/);
        expect(homeBody).toMatch(/class="app-brand-logo"/);

        const response = await fetch(`${baseUrl}/login`);
        const body = await response.text();

        expect(response.status).toBe(200);
        expect(body).toMatch(/Welcome back!/);
        expect(body).toMatch(/action="\/login"/);
        expect(body).toMatch(/<label for="email">Email Address<\/label>/);
        expect(body).toMatch(/placeholder="Enter your email address"/);
        expect(body).toMatch(/class="icon auth-monogram"[\s\S]*?<svg/);
        expect(body).not.toMatch(/>CLF<\/div>/);
        expect(body).not.toMatch(/```html/);

        const registerResponse = await fetch(`${baseUrl}/register`);
        const registerBody = await registerResponse.text();
        expect(registerResponse.status).toBe(200);
        expect(registerBody).toMatch(/Create an Account/);
        expect(registerBody).toMatch(/name="confirm_password"/);
        expect(registerBody).toMatch(/<label for="email">Email Address \*<\/label>/);
        expect(registerBody).toMatch(/placeholder="Enter your email address"/);
        expect(registerBody).toMatch(/class="icon auth-monogram"[\s\S]*?<svg/);
        expect(registerBody).not.toMatch(/>CLF<\/div>/);

        const stylesheetResponse = await fetch(`${baseUrl}/css/app.css`);
        expect(stylesheetResponse.status).toBe(200);
        const stylesheet = await stylesheetResponse.text();
        expect(stylesheet).toMatch(/\.app-nav-links/);
        expect(stylesheet).toMatch(/\.home-hero/);
        expect(stylesheet).toMatch(/\.browse-hero/);
        expect(stylesheet).toMatch(/\.report-form-card/);
        expect(stylesheet).toMatch(/\.records-summary/);

        const logoResponse = await fetch(`${baseUrl}/images/campus-lost-found-logo.png`);
        expect(logoResponse.status).toBe(200);
        expect(logoResponse.headers.get('content-type')).toMatch(/image\/png/);
        const logo = Buffer.from(await logoResponse.arrayBuffer());
        expect(logo.length).toBeGreaterThan(0);
        expect(logo[25]).toBe(6);
        expect(stylesheet).toMatch(/\.app-brand-logo\s*\{[^}]*object-fit:\s*contain/s);
        expect(stylesheet).not.toMatch(/\.app-brand-logo\s*\{[^}]*background:\s*#fff/i);
    });

    it('shared navigation links to each user and admin section', async () => {
        const navPath = path.join(__dirname, '..', 'views', 'partials', 'nav.ejs');
        const studentNav = await ejs.renderFile(navPath, {
            currentUser: { id: 7, role: 'student' },
            currentPath: '/browse'
        });
        for (const href of ['/dashboard', '/browse', '/report', '/my-reports', '/my-claims', '/logout']) {
            expect(studentNav).toMatch(new RegExp(`href="${href}"`));
        }
        expect(studentNav).toMatch(/aria-current="page">Browse items/);
        expect(studentNav).not.toMatch(/href="\/admin"/);

        const adminNav = await ejs.renderFile(navPath, {
            currentUser: { id: 1, role: 'admin' },
            currentPath: '/admin'
        });
        expect(adminNav).toMatch(/href="\/admin"/);
        expect(adminNav).toMatch(/href="\/logout"/);
    });

    it('item and admin views render claim and review forms', async () => {
        const viewsPath = path.join(__dirname, '..', 'views');
        const itemHtml = await ejs.renderFile(path.join(viewsPath, 'item.ejs'), {
            item: {
                id: 1,
                user_id: 2,
                status: 'approved',
                item_name: 'Keys',
                category: 'Personal Belongings',
                location: 'Library',
                description: 'Keyring',
                event_date: '2026-10-01',
                reporter_name: 'Alex'
            },
            currentUser: { id: 3, role: 'student' },
            currentPath: '/item/1'
        });
        expect(itemHtml).toMatch(/action="\/item\/1\/claim"/);
        expect(itemHtml).toMatch(/name="verification_answer"/);
        expect(itemHtml).toMatch(/No photo available/);
        expect(itemHtml).not.toMatch(/🎒/);

        const adminHtml = await ejs.renderFile(path.join(viewsPath, 'admin.ejs'), {
            items: [{
                id: 1,
                item_name: 'Keys',
                report_type: 'found',
                category: 'Personal Belongings',
                reporter_name: 'Alex',
                status: 'pending',
                image: '/uploads/123e4567-e89b-12d3-a456-426614174000.jpg'
            }],
            claims: [{ id: 2, item_name: 'Keys', claimant_name: 'Sam', verification_answer: 'Blue keychain', status: 'pending' }],
            totalReports: 1,
            pendingReports: 1,
            approvedItems: 0,
            totalClaims: 1,
            pendingClaimCount: 1,
            currentUser: { id: 1, role: 'admin' },
            currentPath: '/admin'
        });
        expect(adminHtml).toContain('src="/uploads/123e4567-e89b-12d3-a456-426614174000.jpg"');
        expect(adminHtml).toMatch(/action="\/admin\/items\/1\/status"/);
        expect(adminHtml).toMatch(/action="\/admin\/claims\/2\/status"/);
    });

    it('report form honors the selected lost or found action', async () => {
        const reportPath = path.join(__dirname, '..', 'views', 'report.ejs');
        for (const type of ['lost', 'found']) {
            const html = await ejs.renderFile(reportPath, {
                currentUser: { id: 7, role: 'student' },
                currentPath: '/report',
                reportType: type,
                error: null
            });
            expect(html).toMatch(new RegExp(`<option value="${type === 'lost' ? 'Lost' : 'Found'}" selected>`));
            expect(html).toMatch(/enctype="multipart\/form-data"/);
            expect(html).toMatch(/name="proof_image"/);
            expect(html).toMatch(/image\/jpeg,image\/png,image\/webp/);
            expect(html).toMatch(/Maximum file size: 5 MB/);
            expect(html).toMatch(/image-preview-content/);
            expect(html).toMatch(/class="report-hero"/);
            expect(html).toMatch(/class="report-form-card"/);
        }
    });

    it('claims page summarizes statuses and keeps item links', async () => {
        const claimsPath = path.join(__dirname, '..', 'views', 'claims.ejs');
        const claimsHtml = await ejs.renderFile(claimsPath, {
            claims: [
                {
                    id: 4,
                    item_id: 12,
                    item_name: 'Blue backpack',
                    status: 'pending',
                    verification_answer: 'A small stitched patch',
                    created_at: '2026-10-15'
                },
                {
                    id: 5,
                    item_id: 13,
                    item_name: 'Notebook',
                    status: 'approved',
                    verification_answer: 'My name is on the cover',
                    created_at: '2026-10-16'
                }
            ],
            currentUser: { id: 7, role: 'student' },
            currentPath: '/my-claims'
        });

        expect(claimsHtml).toMatch(/Awaiting review/);
        expect(claimsHtml).toMatch(/Approved claims/);
        expect(claimsHtml).toMatch(/A small stitched patch/);
        expect(claimsHtml).toMatch(/href="\/item\/12"/);
        expect(claimsHtml).toMatch(/records-summary/);

        const emptyClaimsHtml = await ejs.renderFile(claimsPath, {
            claims: [],
            currentUser: { id: 7, role: 'student' },
            currentPath: '/my-claims'
        });
        expect(emptyClaimsHtml).toMatch(/No claims yet/);
        expect(emptyClaimsHtml).toMatch(/href="\/browse"/);
    });

    it('dashboard renders the personalized overview and working quick links', async () => {
        const dashboardPath = path.join(__dirname, '..', 'views', 'dashboard.ejs');
        const html = await ejs.renderFile(dashboardPath, {
            user: { full_name: 'Alex Student' },
            availableCount: 12,
            reportCount: 3,
            claimCount: 1,
            currentUser: { id: 7, role: 'student' },
            currentPath: '/dashboard'
        });

        expect(html).toMatch(/Welcome back, Alex Student/);
        expect(html).toMatch(/Available found items/);
        expect(html).toMatch(/Report a lost item/);
        expect(html).toMatch(/href="\/report\?type=lost"/);
        expect(html).toMatch(/href="\/report\?type=found"/);
        for (const href of ['/browse', '/my-reports', '/my-claims']) {
            expect(html).toContain(`href="${href}"`);
        }
        expect(html).toMatch(/dashboard-hero/);
        expect(html).toMatch(/dashboard-stats/);
        expect(html).toMatch(/dashboard-actions/);
        expect(html).not.toMatch(/🎒|🔎|📋|🤝/);
    });

    it('item photo is rendered in the item details, browse, and report history views', async () => {
        const viewsPath = path.join(__dirname, '..', 'views');
        const image = '/uploads/123e4567-e89b-12d3-a456-426614174000.webp';
        const item = {
            id: 9,
            user_id: 2,
            status: 'approved',
            item_name: 'Blue notebook',
            category: 'School Supplies',
            location: 'Library',
            description: 'A blue notebook',
            event_date: '2026-10-01',
            reporter_name: 'Alex',
            image
        };
        const commonData = {
            currentUser: { id: 3, role: 'student' },
            currentPath: '/item/9'
        };

        const itemHtml = await ejs.renderFile(path.join(viewsPath, 'item.ejs'), {
            ...commonData,
            item
        });
        expect(itemHtml).toContain(`src="${image}"`);

        const browseHtml = await ejs.renderFile(path.join(viewsPath, 'browse.ejs'), {
            ...commonData,
            items: [item],
            categories: [],
            search: '',
            selectedCategory: ''
        });
        expect(browseHtml).toContain(`src="${image}"`);

        const reportsHtml = await ejs.renderFile(path.join(viewsPath, 'my-reports.ejs'), {
            ...commonData,
            items: [item]
        });
        expect(reportsHtml).toContain(`src="${image}"`);
    });

    it('private pages redirect unauthenticated visitors to login', async () => {
        for (const routePath of ['/dashboard', '/browse', '/report', '/my-reports', '/my-claims', '/claims', '/admin']) {
            const response = await fetch(`${baseUrl}${routePath}`, { redirect: 'manual' });
            expect(response.status).toBe(302);
            expect(response.headers.get('location')).toBe('/login');
        }
    });

    it('unknown pages return 404', async () => {
        const response = await fetch(`${baseUrl}/does-not-exist`);
        expect(response.status).toBe(404);
    });
});