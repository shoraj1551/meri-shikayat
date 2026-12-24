import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const readPage = name => readFile(fileURLToPath(new URL(`../src/js/pages/${name}`, import.meta.url)), 'utf8');

test('admin-complaints exports safe CSV escaping and escapes modal detail records', async () => {
    const source = await readPage('admin-complaints.js');
    assert.match(source, /export function escapeCsvCell\(/);
    assert.match(source, /export function buildComplaintsCsv\(/);
    assert.match(source, /exportComplaintsCsvBtn/);
    assert.match(source, /URL\.revokeObjectURL\(/);
    assert.match(source, /const raw = response\.data \|\| \{\};\s*const c = escapeHtmlDeep\(raw\);/);
    assert.match(source, /const mediaUrl = safeUrl\(raw\.mediaUrl\);/);
});

test('login page directs admin roles to two-step OTP Admin Portal and localizes role form copy', async () => {
    const source = await readPage('login.js');
    assert.match(source, /href="\/admin\/login"/);
    assert.match(source, /login\.adminPortalNotice/);
    assert.match(source, /login\.adminPortalLink/);
    assert.match(source, /login\.roleForm\.citizenTitle/);
});

test('follow-us unconfigured state exposes all five official profile links with noopener', async () => {
    const source = await readPage('follow-us.js');
    for (const url of [
        'https://facebook.com/merishikayat',
        'https://instagram.com/merishikayat',
        'https://twitter.com/merishikayat',
        'https://reddit.com/user/merishikayat',
        'https://youtube.com/@merishikayat'
    ]) {
        const occurrences = source.split(url).length - 1;
        assert.ok(occurrences >= 2, `${url} should appear in both unconfigured fallback and connected views`);
    }
    assert.doesNotMatch(source, /target="_blank"(?!\s+rel="noopener noreferrer")/);
});

test('public pages reflect honest beta scope and actual 20 MB upload limits', async () => {
    const [about, features, howItWorks, faq] = await Promise.all([
        readPage('about.js'),
        readPage('features.js'),
        readPage('how-it-works.js'),
        readPage('faq.js')
    ]);
    assert.doesNotMatch(about, /50,000\+|1,00,000\+|25,000\+|15,000\+/);
    assert.match(about, /\/success-stories/);
    assert.match(features, /renderLanguageSwitcher/);
    assert.match(features, /beta/i);
    assert.match(howItWorks, /during beta/i);
    assert.match(faq, /max 20 MB/i);
    assert.doesNotMatch(faq, /max 50MB/i);
});

test('admin subpages, contractor dashboard, and success stories expose language switcher', async () => {
    const pages = [
        'admin-complaints.js',
        'admin-permissions.js',
        'admin-pending.js',
        'admin-permission-requests.js',
        'contractor-dashboard.js',
        'success-stories.js',
        'follow-us.js',
        'features.js'
    ];
    for (const page of pages) {
        const source = await readPage(page);
        assert.match(source, /renderLanguageSwitcher/, `${page} should render language switcher`);
        assert.match(source, /bindLanguageSwitcher/, `${page} should bind language switcher`);
    }
});
