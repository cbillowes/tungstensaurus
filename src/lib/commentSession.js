// After signing in, Utterances sends readers back with a session token in the
// URL. Its script would tidy that up, but only after analytics has recorded the
// address. Do the same thing first. This has to load before analytics.js.
if (typeof window !== 'undefined') {
  const url = new URL(window.location.href);
  const session = url.searchParams.get('utterances');
  if (session) {
    url.searchParams.delete('utterances');
    window.history.replaceState(window.history.state, '', url);
    try {
      // The key that the Utterances script reads.
      window.localStorage.setItem('utterances-session', session);
    } catch {
      // Storage is blocked, so the reader stays signed out.
    }
  }
}
