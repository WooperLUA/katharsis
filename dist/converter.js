import * as cheerio from "cheerio";
export const transformJSF = (input) => {
    const $ = cheerio.load(input, { xmlMode: true });
    $("p\\:inputText").each((_, el) => {
        const id = $(el).attr("id") || "";
        const value = $(el).attr("value")?.replace(/#\{|}/g, "") || "";
        const classes = $(el).attr("styleClass") || "";
        $(el).replaceWith(`<input type="text" id="${id}" class="${classes}" data-bind="${value}" />`);
    });
    $("p\\:commandButton").each((_, el) => {
        const id = $(el).attr("id") || "";
        const action = $(el).attr("action")?.replace(/#\{|}/g, "") || "";
        const label = $(el).attr("value") || "Submit";
        $(el).replaceWith(`<button id="${id}" data-action="${action}">${label}</button>`);
    });
    $("h\\:form").each((_, el) => {
        const id = $(el).attr("id") || "";
        $(el).replaceWith(`<form id="${id}">${$(el).html()}</form>`);
    });
    // remove wrappers like ui:composition
    $("ui\\:composition").each((_, el) => {
        $(el).replaceWith($(el).html() || "");
    });
    // convert styleClass to class
    $("[styleClass]").each((_, el) => {
        const cls = $(el).attr("styleClass");
        $(el).attr("class", cls || "");
        $(el).removeAttr("styleClass");
    });
    // Remove JSF namespaces and other unused attributes from <html>
    $("html").removeAttr("xmlns:h")
        .removeAttr("xmlns:f")
        .removeAttr("xmlns:ui")
        .removeAttr("xmlns:p");
    $("p\\:outputLabel").each((_, el) => {
        const id = $(el).attr("id") || "";
        const text = $(el).attr("value") || "";
        const forAttr = $(el).attr("for") || "";
        $(el).replaceWith(`<label id="${id}" for="${forAttr}">${text}</label>`);
    });
    $("p\\:selectOneMenu").each((_, el) => {
        const id = $(el).attr("id") || "";
        const value = $(el).attr("value")?.replace(/#\{|\}/g, "") || "";
        const options = [];
        $(el).find("f\\:selectItem").each((_, opt) => {
            const label = $(opt).attr("itemLabel") || "";
            const val = $(opt).attr("itemValue") || "";
            options.push(`<option value="${val}">${label}</option>`);
        });
        $(el).replaceWith(`<select id="${id}" data-bind="${value}">
      ${options.join("\n")}
    </select>`);
    });
    $("h\\:head").each((_, el) => {
        $(el).replaceWith(`<head>${$(el).html()}</head>`);
    });
    $("h\\:body").each((_, el) => {
        $(el).replaceWith(`<body>${$(el).html()}</body>`);
    });
    $("input[data-bind], select[data-bind]").each((_, el) => {
        const $el = $(el);
        if ($el.attr("id"))
            return;
        const dataBind = $el.attr("data-bind");
        const id = dataBind.replace(/\./g, "-");
        $el.attr("id", id);
    });
    $("label[for]").each((_, el) => {
        const $el = $(el);
        const forAttr = $el.attr("for");
        // find input/select with matching data-bind
        const $target = $(`[data-bind="${forAttr}"]`);
        if ($target.length) {
            $el.attr("for", $target.attr("id"));
        }
    });
    // cleanup
    $("f\\:selectItem").remove();
    $("[class='']").removeAttr("class");
    $("[id='']").removeAttr("id");
    // format (export to xhtml)
    return $.xml();
};
