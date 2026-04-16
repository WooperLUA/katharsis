import {Element_Rule} from "./types.js";
import {strip_binding, tag, void_tag} from "./utils.js";

export const RULES: Element_Rule[] = [
    {
        tag:     "p\\:inputText",
        replace: ($el) => void_tag("input", {
            type:        "text",
            id:          $el.attr("id") ?? "",
            class:       $el.attr("styleClass") ?? "",
            "data-bind": strip_binding($el.attr("value") ?? ""),
        }),
    },
    {
        tag:     "p\\:commandButton",
        replace: ($el) => tag("button", {
            id:            $el.attr("id") ?? "",
            "data-action": strip_binding($el.attr("action") ?? ""),
        }, $el.attr("value") ?? "Submit"),
    },
    {
        tag:     "h\\:form",
        replace: ($el, $) => tag("form", {id: $el.attr("id") ?? ""}, $.xml($el.contents())),
    },
    {
        tag:     "h\\:head",
        replace: ($el, $) => tag("head", {}, $.xml($el.contents())),
    },
    {
        tag:     "h\\:body",
        replace: ($el, $) => tag("body", {}, $.xml($el.contents())),
    },
    {
        tag:     "p\\:outputLabel",
        replace: ($el) => tag("label", {
            id:  $el.attr("id") ?? "",
            for: $el.attr("for") ?? "",
        }, $el.attr("value") ?? ""),
    },
    {
        tag:     "p\\:selectOneMenu",
        replace: ($el, $) =>
                 {
                     const options = $el.find("f\\:selectItem").map((_, opt) =>
                     {
                         const $opt = $(opt);
                         return tag("option", {value: $opt.attr("itemValue") ?? ""}, $opt.attr("itemLabel") ?? "");
                     }).get().join("\n");

                     return tag("select", {
                         id:          $el.attr("id") ?? "",
                         "data-bind": strip_binding($el.attr("value") ?? ""),
                     }, options);
                 },
    },
    {
        tag:     "ui\\:composition",
        replace: ($el, $) => $.xml($el.contents()),
    },
];
