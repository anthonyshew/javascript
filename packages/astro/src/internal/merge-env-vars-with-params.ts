import { isTruthy } from '@clerk/shared/underscore';

import type { AstroClerkIntegrationParams } from '../types';

/**
 * Merges `ui` param with env vars.
 * - If param `ui` is explicitly `false`, return `false`
 * - If env `PUBLIC_CLERK_UI_DISABLED` is "true", return `false`
 * - Otherwise merge param and env values for url/version
 */
function mergeUiConfig(
  paramUi: AstroClerkIntegrationParams['ui'],
): false | { url?: string; version?: string } | undefined {
  // Explicit false from param takes precedence
  if (paramUi === false) {
    return false;
  }

  // Check env var for disabled
  if (import.meta.env.PUBLIC_CLERK_UI_DISABLED === 'true') {
    return false;
  }

  const envUrl = import.meta.env.PUBLIC_CLERK_UI_URL;
  const envVersion = import.meta.env.PUBLIC_CLERK_UI_VERSION;

  // Merge param values with env fallbacks
  const url = paramUi?.url || envUrl;
  const version = paramUi?.version || envVersion;

  // Return undefined if no values set, otherwise return config object
  if (!url && !version) {
    return undefined;
  }

  return { url, version };
}

/**
 * @internal
 */
const mergeEnvVarsWithParams = (params?: AstroClerkIntegrationParams & { publishableKey?: string }) => {
  const {
    signInUrl: paramSignIn,
    signUpUrl: paramSignUp,
    isSatellite: paramSatellite,
    proxyUrl: paramProxy,
    domain: paramDomain,
    publishableKey: paramPublishableKey,
    telemetry: paramTelemetry,
    clerkJSUrl: paramClerkJSUrl,
    clerkJSVersion: paramClerkJSVersion,
    ui: paramUi,
    ...rest
  } = params || {};

  return {
    signInUrl: paramSignIn || import.meta.env.PUBLIC_CLERK_SIGN_IN_URL,
    signUpUrl: paramSignUp || import.meta.env.PUBLIC_CLERK_SIGN_UP_URL,
    isSatellite: paramSatellite || import.meta.env.PUBLIC_CLERK_IS_SATELLITE,
    proxyUrl: paramProxy || import.meta.env.PUBLIC_CLERK_PROXY_URL,
    domain: paramDomain || import.meta.env.PUBLIC_CLERK_DOMAIN,
    publishableKey: paramPublishableKey || import.meta.env.PUBLIC_CLERK_PUBLISHABLE_KEY || '',
    clerkJSUrl: paramClerkJSUrl || import.meta.env.PUBLIC_CLERK_JS_URL,
    clerkJSVersion: paramClerkJSVersion || import.meta.env.PUBLIC_CLERK_JS_VERSION,
    ui: mergeUiConfig(paramUi),
    telemetry: paramTelemetry || {
      disabled: isTruthy(import.meta.env.PUBLIC_CLERK_TELEMETRY_DISABLED),
      debug: isTruthy(import.meta.env.PUBLIC_CLERK_TELEMETRY_DEBUG),
    },
    ...rest,
  };
};

export { mergeEnvVarsWithParams };
