// The full-screen tools hold unsaved work, so nothing floats over them: neither the version pill nor the feedback button.
export const toolRoute = (route: string) => /^\/(lab\/.|directions|showcase)/.test(route);
