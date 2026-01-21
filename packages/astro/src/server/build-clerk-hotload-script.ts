import { clerkJsScriptUrl, clerkUiScriptUrl, shouldLoadClerkUi } from '@clerk/shared/loadClerkJsScript';
import type { APIContext } from 'astro';

import { getSafeEnv } from './get-safe-env';

function buildClerkHotloadScript(locals: APIContext['locals']) {
  const env = getSafeEnv(locals);
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  const publishableKey = env.pk!;
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  const proxyUrl = env.proxyUrl!;
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  const domain = env.domain!;

  const clerkJsScriptSrc = clerkJsScriptUrl({
    clerkJSUrl: env.clerkJsUrl,
    clerkJSVersion: env.clerkJsVersion,
    domain,
    proxyUrl,
    publishableKey,
  });

  const clerkJsScript = `
  <script src="${clerkJsScriptSrc}"
  data-clerk-js-script
  async
  crossOrigin='anonymous'
  ${publishableKey ? `data-clerk-publishable-key="${publishableKey}"` : ``}
  ${proxyUrl ? `data-clerk-proxy-url="${proxyUrl}"` : ``}
  ${domain ? `data-clerk-domain="${domain}"` : ``}
  ></script>`;

  if (!shouldLoadClerkUi(env.ui)) {
    return clerkJsScript + '\n';
  }

  const clerkUiScriptSrc = clerkUiScriptUrl({
    clerkUiUrl: typeof env.ui === 'object' ? env.ui.url : undefined,
    clerkUiVersion: typeof env.ui === 'object' ? env.ui.version : undefined,
    domain,
    proxyUrl,
    publishableKey,
  });

  const clerkUiScript = `
  <script src="${clerkUiScriptSrc}"
  data-clerk-ui-script
  async
  crossOrigin='anonymous'
  ${publishableKey ? `data-clerk-publishable-key="${publishableKey}"` : ``}
  ${proxyUrl ? `data-clerk-proxy-url="${proxyUrl}"` : ``}
  ${domain ? `data-clerk-domain="${domain}"` : ``}
  ></script>`;

  return clerkJsScript + clerkUiScript + '\n';
}

export { buildClerkHotloadScript };
