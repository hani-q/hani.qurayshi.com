// The HQ mark's SVG, for drawing it more than once on a page (hero, top bar, contact). Each copy
// gets its own ids, so its gradients and filters resolve inside that copy and take its colours.
import hqLogo from "./hq-logo.json";

const prefix = hqLogo.logo.match(/id="([^"]+?)-blur"/)?.[1];

export const hqMark = (key: string) => (prefix ? hqLogo.logo.replaceAll(`${prefix}-`, `${prefix}${key}-`) : hqLogo.logo);
