const { engines } = require('../package.json');

function parseVersion(version) {
    const match = /^v?(\d+)\.(\d+)\.(\d+)/.exec(String(version || '').trim());
    return match ? match.slice(1).map(Number) : null;
}

function compareVersions(a, b) {
    for (let i = 0; i < 3; i += 1) {
        if (a[i] !== b[i]) return a[i] - b[i];
    }
    return 0;
}

function satisfiesRange(version, range) {
    const parsed = parseVersion(version);
    if (!parsed) return false;
    const tokens = String(range || '').trim().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) return false;

    return tokens.every((token) => {
        const opMatch = /^(>=|<=|>|<|=)?v?(\d+)(?:\.(\d+))?(?:\.(\d+))?$/.exec(token);
        if (!opMatch) return false;
        const op = opMatch[1] || '=';
        const target = [Number(opMatch[2]), Number(opMatch[3] || 0), Number(opMatch[4] || 0)];
        const cmp = compareVersions(parsed, target);
        if (op === '>=') return cmp >= 0;
        if (op === '<=') return cmp <= 0;
        if (op === '>') return cmp > 0;
        if (op === '<') return cmp < 0;
        return cmp === 0;
    });
}

function checkToolchain(nodeVersion, userAgent = '') {
    const npmVersion = /(?:^|\s)npm\/([^\s]+)/.exec(userAgent)?.[1];
    if (!satisfiesRange(nodeVersion, engines.node)) {
        throw new Error(`Use Node ${engines.node}; found ${nodeVersion}. See .node-version.`);
    }
    if (!satisfiesRange(npmVersion, engines.npm)) {
        throw new Error(`Use npm ${engines.npm}; found ${npmVersion || 'unknown'}. Run npm run check:toolchain after selecting the toolchain.`);
    }
}

if (require.main === module) {
    try {
        checkToolchain(process.versions.node, process.env.npm_config_user_agent);
        console.log(`Toolchain verified: Node ${process.versions.node} (${engines.node}), npm ${engines.npm}`);
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}

module.exports = { checkToolchain, satisfiesRange };
