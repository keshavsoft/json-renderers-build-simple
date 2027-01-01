import items from "./data/items.json" with { type: "json" };

window.ks.jsonRenderers.build.simple.render({
    mainKey: "menu",
    subKey: "bs5Responsive",
    raka: { items },
    targetHtmlId: "form-container",
    appendPosition: "replace",
    showLog: false
});