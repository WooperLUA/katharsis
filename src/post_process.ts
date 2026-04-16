import * as cheerio from "cheerio";

const convert_style_classes = ($: cheerio.CheerioAPI) =>
{
    $("[styleClass]").each((_, el) =>
    {
        const $el = $(el);
        $el.attr("class", $el.attr("styleClass") ?? "");
        $el.removeAttr("styleClass");
    });
};

const fix_missing_ids = ($: cheerio.CheerioAPI) =>
{
    $("input[data-bind], select[data-bind]").each((_, el) =>
    {
        const $el = $(el);
        if ($el.attr("id")) return;
        $el.attr("id", $el.attr("data-bind")!.replace(/\./g, "-"));
    });
};

const link_labels_to_ids = ($: cheerio.CheerioAPI) =>
{
    $("label[for]").each((_, el) =>
    {
        const $el = $(el);
        const $target = $(`[data-bind="${$el.attr("for")}"]`);
        if ($target.length)
            $el.attr("for", $target.attr("id"));
    });
};

const cleanup = ($: cheerio.CheerioAPI) =>
{
    $("f\\:selectItem").remove();
    $("[class='']").removeAttr("class");
    $("[id='']").removeAttr("id");
};

export {convert_style_classes, fix_missing_ids, link_labels_to_ids, cleanup};