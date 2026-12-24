import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = relative => readFile(new URL(relative, import.meta.url), 'utf8');

test('social pages read cached user synchronously instead of treating async getCurrentUser as an object', async () => {
    const [authService, community, messages, stories, adminService] = await Promise.all([
        read('../src/js/api/auth.service.js'),
        read('../src/js/pages/community-hub.js'),
        read('../src/js/pages/messages.js'),
        read('../src/js/pages/stories-feed.js'),
        read('../src/js/api/admin.service.js')
    ]);

    assert.match(authService, /getStoredUser\(\)/);
    assert.match(adminService, /try\s*\{[\s\S]*JSON\.parse\(adminStr\)/);
    for (const [name, source] of [
        ['community-hub.js', community],
        ['messages.js', messages],
        ['stories-feed.js', stories]
    ]) {
        assert.doesNotMatch(source, /authService\.getCurrentUser\(\)/, `${name} must not call async getCurrentUser() synchronously`);
        assert.match(source, /authService\.getStoredUser\(\)/, `${name} must use getStoredUser()`);
    }
});
