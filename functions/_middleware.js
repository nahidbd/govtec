// Moves visitors from the other addresses (govtec.pages.dev, www.govtec.org and the old digivern.pages.dev and cgtk-sc.pages.dev) to the main one (govtec.org).
// Only GET/HEAD requests on those exact hosts are redirected; preview deployments (<hash>.govtec.pages.dev) and everything else pass through unchanged.
const OLD_HOSTS = ['govtec.pages.dev', 'www.govtec.org', 'digivern.pages.dev', 'cgtk-sc.pages.dev'];
const NEW_ORIGIN = 'https://govtec.org';
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const m = context.request.method;
  if (OLD_HOSTS.includes(url.hostname) && (m === 'GET' || m === 'HEAD') && !url.pathname.startsWith('/api/')) {
    return Response.redirect(NEW_ORIGIN + url.pathname + url.search, 301);
  }
  return context.next();
}
