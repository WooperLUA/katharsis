import * as cheerio from "cheerio";
import {RULES} from "./regex.js";
import {cleanup, convert_style_classes, fix_missing_ids, link_labels_to_ids} from "./post_process.js";

export const clean_JSF = (input: string): string =>
{
    const $ = cheerio.load(input, {xmlMode: true});

    for (const rule of RULES)
    {
        $(rule.tag).each((_, el) =>
        {
            const $el = $(el);
            $el.replaceWith(rule.replace($el, $));
        });
    }

    convert_style_classes($);
    fix_missing_ids($);
    link_labels_to_ids($);
    cleanup($);

    return $.xml();
};