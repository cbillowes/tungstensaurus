import siteConfig from '@generated/docusaurus.config';
import { ACCEPTED, onConsentChange, readConsent } from './consent';

// Google Analytics, on the live site only, and only once the reader accepts its
// cookies. Docusaurus's own gtag option can't wait for that, and it runs in
// every production build, which includes `pnpm serve` and deploy previews.
const { analyticsId } = siteConfig.customFields;
const { hostname } = new URL(siteConfig.url);
const live = typeof window !== 'undefined' && window.location.hostname === hostname;

// The blog shares our parent domain and asks for consent separately. Our own
// cookie names and domain keep one site's answer from affecting the other.
const COOKIE_PREFIX = 'tungstensaurus';

let loaded = false;
let running = false;

function load() {
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js needs the arguments object itself, not an array.
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  // This also sends the first page view.
  window.gtag('config', analyticsId, {
    anonymize_ip: true,
    cookie_domain: hostname,
    cookie_prefix: COOKIE_PREFIX,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${analyticsId}`;
  document.head.append(script);
}

function deleteCookies() {
  document.cookie
    .split('; ')
    .map((cookie) => cookie.split('=')[0])
    .filter((name) => name.startsWith(`${COOKIE_PREFIX}_ga`))
    .forEach((name) => {
      document.cookie = `${name}=; path=/; domain=${hostname}; max-age=0`;
    });
}

function applyConsent() {
  const accepted = readConsent() === ACCEPTED;
  if (accepted === running) return;
  running = accepted;
  // Google's own switch, which stops a script that has already loaded.
  window[`ga-disable-${analyticsId}`] = !accepted;
  if (!accepted) deleteCookies();
  else if (!loaded) load();
}

if (live) {
  applyConsent();
  onConsentChange(applyConsent);
}

export function onRouteDidUpdate({ location, previousLocation }) {
  // The first page view is sent by the config call above.
  if (!running || !previousLocation) return;
  const pathOf = ({ pathname, search, hash }) => pathname + search + hash;
  if (pathOf(location) === pathOf(previousLocation)) return;
  // Wait a tick so the new page's title is set.
  setTimeout(() => {
    window.gtag('set', 'page_path', pathOf(location));
    window.gtag('event', 'page_view');
  });
}
