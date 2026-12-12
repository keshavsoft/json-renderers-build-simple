import columns from "./columns.json" with { type: "json" };
import render from "../../docs/dist/v2/min.js";

render({
    type: "selectOptionsOnly", raka: columns,
    targetHtmlId: "selectId"
});
