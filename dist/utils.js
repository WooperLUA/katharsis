const process_binding = (val) => val;
const attrs = (map) => Object.entries(map)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}="${v}"`)
    .join(" ");
const tag = (name, attrMap, inner = "") => `<${name} ${attrs(attrMap)}>${inner}</${name}>`;
const void_tag = (name, attrMap) => `<${name} ${attrs(attrMap)} />`;
export { process_binding, attrs, tag, void_tag };
