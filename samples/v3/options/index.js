import columns from "./columns.json" with { type: "json" };
import render from "https://keshavsoft.github.io/json-renderers-build-simple/dist/v2/min.js";

render({
    type: "selectOptionsOnly", raka: columns,
    targetHtmlId: "selectId"
});
