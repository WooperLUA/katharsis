import * as cheerio from "cheerio";
import type { AnyNode } from "domhandler";

type attr_map = Record<string, string>;

interface Element_Rule
{
    tag: string;
    replace: ($el: cheerio.Cheerio<AnyNode>, $: cheerio.CheerioAPI) => string;
}

export {attr_map, Element_Rule}