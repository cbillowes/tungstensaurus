import { createStored } from './stored';

// Whether this reader agreed to analytics cookies. Null until they answer.
export const ACCEPTED = 'accepted';
export const DECLINED = 'declined';

const stored = createStored(
  'tungstensaurus.analyticsConsent',
  null,
  (value) => value === ACCEPTED || value === DECLINED,
);

export const readConsent = stored.read;
export const setConsent = stored.write;
export const onConsentChange = stored.subscribe;
export const useConsent = stored.useStored;
