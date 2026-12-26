import siteConfig from '@generated/docusaurus.config';

// Google Analytics, on the live site only. Docusaurus's own gtag option runs in
// every production build, which includes `pnpm serve` and deploy previews.
const { analyticsId } = siteConfig.customFields;
const enabled =
  typeof window !== 'undefined' &&
  window.location.hostname === new URL(siteConfig.url).hostname;

if (enabled) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js needs the arguments object itself, not an array.
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', analyticsId, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${analyticsId}`;
  document.head.append(script);
}

export function onRouteDidUpdate({ location, previousLocation }) {
  // The first page view is sent by the config call above.
  if (!enabled || !previousLocation) return;
  const pathOf = ({ pathname, search, hash }) => pathname + search + hash;
  if (pathOf(location) === pathOf(previousLocation)) return;
  // Wait a tick so the new page's title is set.
  setTimeout(() => {
    window.gtag('set', 'page_path', pathOf(location));
    window.gtag('event', 'page_view');
  });
}
