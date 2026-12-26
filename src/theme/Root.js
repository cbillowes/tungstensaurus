import { CookieBanner } from '@site/src/components/CookieConsent';

// Root stays mounted between pages, so the banner does too.
export default function Root({ children }) {
  return (
    <>
      <CookieBanner />
      {children}
    </>
  );
}
