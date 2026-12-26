import { discover } from './discovered';

export function onRouteDidUpdate({ location }) {
  if (/^\/docs\/(?!category\/)/.test(location.pathname)) {
    discover(location.pathname);
  }
}
