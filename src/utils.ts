import {attr_map} from "./types.js";

const strip_binding = (val: string) => val.replace(/#\{|\}/g, "");

const attrs = (map: attr_map): string =>
    Object.entries(map)
        .filter(([, v]) => v)
        .map(([k, v]) => `${k}="${v}"`)
        .join(" ");

const tag = (name: string, attrMap: attr_map, inner = "") =>
    `<${name} ${attrs(attrMap)}>${inner}</${name}>`;

const void_tag = (name: string, attrMap: attr_map) =>
    `<${name} ${attrs(attrMap)} />`;

export {strip_binding, attrs, tag, void_tag};