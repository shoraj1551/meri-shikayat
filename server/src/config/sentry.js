/**
 * Sentry v10 Error Tracking Configuration
 * Opt-in: stays completely disabled when SENTRY_DSN is not configured.
 */

import * as Sentry from '@sentry/node';
import logger from '../utils/logger.js';

let initialized = false;

export function parseSampleRate(raw = process.env.SENTRY_TRACES_SAMPLE_RATE) {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return 0.1;
    return Math.min(1, Math.max(0, parsed));
}

export function initSentry({ dsn = process.env.SENTRY_DSN } = {}) {
    if (initialized || !dsn) return false;

    try {
        new URL(dsn);
    } catch {
        logger.warn('Sentry disabled: SENTRY_DSN is not a valid URL');
        return false;
    }

    Sentry.init({
        dsn,
        environment: process.env.NODE_ENV || 'development',
        tracesSampleRate: parseSampleRate(),
        sendDefaultPii: false
    });

    initialized = true;
    logger.info('Sentry error tracking initialized', {
        environment: process.env.NODE_ENV || 'development',
        tracesSampleRate: parseSampleRate()
    });
    return true;
}

export function isSentryInitialized() {
    return initialized;
}

export function captureServerException(error, context = {}) {
    if (!initialized || !error) return;
    Sentry.captureException(error, {
        tags: {
            errorId: context.errorId,
            statusCode: context.statusCode,
            method: context.method
        },
        extra: {
            path: context.path
        }
    });
}
