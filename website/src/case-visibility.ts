import { pulseRoute } from './pulse-case';
// Production keeps the case library hidden (maintainer, 2026-11-15). Pulse is the only proposed public example;
// previews retain the full case library. scripts/prerender.mjs shares this rule.
declare const __SHOW_CASES__: boolean | undefined;
export const showCases = typeof __SHOW_CASES__ === 'undefined' || __SHOW_CASES__;
export const isCaseRoute = (route: string) => /^(?:\/zh)?\/(?:cases$|c\/|d\/)/.test(route);
export const isPublicCase = (route: string) => route.replace(/^\/zh(?=\/)/, '') === pulseRoute;
export const linkShown = (href: string) => {
  const route = href.split(/[?#]/, 1)[0];
  return showCases || !isCaseRoute(route) || isPublicCase(route);
};
