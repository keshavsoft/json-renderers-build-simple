import columns from "./columns.json" with { type: "json" };
// import render from "https://keshavsoft.github.io/json-renderers-build-simple/dist/v3/min.js";
import render from "../../../docs/dist/v3/min.js";

render({
    mainKey: "select",
    subKey: "optionsOnly",
    data: columns,
    columns,
    targetHtmlId: "selectId",
    appendPosition: "replace",
    showLog: false
});