import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = relative => readFile(new URL(relative, import.meta.url), 'utf8');

test('Sentry integration uses v10 API, disables PII, and stays opt-in', async () => {
    const [sentry, errorHandler, server, validateEnv, renderYaml] = await Promise.all([
        read('../../src/config/sentry.js'),
        read('../../src/middleware/errorHandler.js'),
        read('../../src/runtime/server.js'),
        read('../../src/utils/validateEnv.js'),
        read('../../../render.yaml')
    ]);

    assert.doesNotMatch(sentry, /Sentry\.Handlers|ProfilingIntegration/);
    assert.match(sentry, /sendDefaultPii:\s*false/);
    assert.match(sentry, /if \(initialized \|\| !dsn\) return false;/);
    assert.match(sentry, /Sentry\.captureException\(/);
    assert.match(errorHandler, /if \(error\.statusCode >= 500\)[\s\S]*captureServerException\(/);
    assert.doesNotMatch(errorHandler, /captureServerException\([\s\S]*req\.body/);
    assert.match(server, /initSentry\(\)/);
    assert.match(validateEnv, /SENTRY_DSN/);
    assert.match(renderYaml, /key:\s*SENTRY_DSN/);
});
