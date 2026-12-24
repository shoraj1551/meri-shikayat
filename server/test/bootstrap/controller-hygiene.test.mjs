import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';

const controllersDir = new URL('../../src/controllers/', import.meta.url);
const readController = name => readFile(new URL(name, controllersDir), 'utf8');

test('controllers use structured logger and avoid synchronous filesystem calls', async () => {
    const entries = (await readdir(controllersDir)).filter(name => name.endsWith('.js')).sort();
    for (const name of entries) {
        const source = await readController(name);
        assert.doesNotMatch(source, /\bconsole\.(log|error)\(/, `${name} must use logger instead of console.log/error`);
        assert.doesNotMatch(source, /\b(existsSync|unlinkSync|readFileSync|writeFileSync|mkdirSync|readdirSync)\b/, `${name} must not block the event loop with sync fs calls`);
    }
});

test('read and search controllers apply escaping, lean reads, bounds, and parallel queries', async () => {
    const [social, adminComplaints, departments, stories, admin, profile] = await Promise.all([
        readController('social.controller.js'),
        readController('complaint-admin.controller.js'),
        readController('departmentsController.js'),
        readController('stories.controller.js'),
        readController('admin.controller.js'),
        readController('profile.controller.js')
    ]);

    assert.match(social, /escapeRegex/);
    assert.match(social, /Message\.aggregate\(/);
    assert.match(social, /\.limit\(25\)/);
    assert.match(social, /\.limit\(200\)/);
    assert.doesNotMatch(social, /\.select\(['"][^'"]*\bemail\b[^'"]*['"]\)/, 'social search must not expose citizen email addresses');
    assert.match(adminComplaints, /escapeRegex/);
    assert.match(adminComplaints, /Promise\.all\(/);
    assert.match(adminComplaints, /Math\.min\(100/);
    assert.match(adminComplaints, /\.lean\(\)/);
    assert.match(departments, /Promise\.all\(/);
    assert.ok((departments.match(/\.lean\(\)/g) || []).length >= 6);
    assert.match(stories, /Math\.min\(50/);
    assert.match(stories, /if \(!complaint\) return res\.status\(404\)/);
    assert.match(stories, /Cache-Control.*max-age=60/);
    assert.match(admin, /\.limit\(100\)/);
    assert.match(admin, /logger\.audit\('Admin application approved'/);
    assert.match(admin, /logger\.audit\('Admin application rejected'/);
    assert.match(admin, /logger\.audit\('Admin permission request approved'/);
    assert.match(admin, /logger\.audit\('Admin permission request rejected'/);
    assert.match(profile, /user\.profileCompletion !== completion/);
    assert.match(profile, /node:fs\/promises/);
});
