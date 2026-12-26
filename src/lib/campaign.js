const SITE = 'up.curiousprogrammer.dev';

/**
 * Tags an external link so the destination's analytics credits Tungstensaurus.
 * Internal links, mailto: links and links that are already tagged are untouched.
 *
 * @param {string} url
 * @param {string} campaign where on the site the link is, such as "footer"
 * @param {string} [content] the page the link is on
 */
export function withCampaign(url, campaign, content) {
  if (!/^https?:\/\//i.test(url) || /[?&]utm_/.test(url)) return url;
  if (new URL(url).hostname === SITE) return url;

  const tags = ['utm_source=tungstensaurus', 'utm_medium=referral', `utm_campaign=${campaign}`];
  if (content) tags.push(`utm_content=${encodeURIComponent(content)}`);

  // Edit the text instead of using URL, which could re-encode the original.
  const [, base, hash] = url.match(/^([^#]*)(.*)$/s);
  const joiner = !base.includes('?') ? '?' : /[?&]$/.test(base) ? '' : '&';
  return base + joiner + tags.join('&') + hash;
}
