const GOOGLE_ANALYTICS_COOKIE_PREFIX = "_ga";

function candidateDomains(hostname: string): string[] {
  const parts = hostname.split(".");
  const domains = new Set<string>(["", hostname, `.${hostname}`]);
  for (let index = 1; index < parts.length - 1; index += 1) {
    domains.add(`.${parts.slice(index).join(".")}`);
  }
  return [...domains];
}

export function removeGoogleAnalyticsCookies(): void {
  const cookieNames = document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0]?.trim() ?? "")
    .filter((name) => name.startsWith(GOOGLE_ANALYTICS_COOKIE_PREFIX));

  const domains = candidateDomains(window.location.hostname);
  for (const name of cookieNames) {
    for (const domain of domains) {
      const domainAttribute = domain ? `; domain=${domain}` : "";
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttribute}`;
    }
  }
}
