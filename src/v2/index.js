import registerGlobal from "./register/index.js";
import jsonToDom from "@keshavsoft/json-to-dom";

import renderSelectOptions from "./selectOptionsOnly/index.js";

const RENDERER_MAP = {
    selectOptionsOnly: renderSelectOptions
};

// Main build renderer: Public API accepting clean single options object (no targetHtmlId)
const render = ({ type, raka,
    targetHtmlId,
    classToApply = "",
    appendPosition = "replace", showLog }) => {
        
    const localShowLog = showLog;

    console.log("localShowLog : ", localShowLog);

    const localType = type;

    let localMainType = localType;
    let localSubType = localType;

    if (localType.includes(".")) {
        const localArray = localType.split(".");
        localMainType = localArray[0];
        localSubType = localArray[1];
    };

    if (localShowLog) console.log("localMainType : ", localMainType, localSubType);

    // 2. Select the renderer
    const renderer = RENDERER_MAP[localMainType];
    if (!renderer) {
        throw new Error(`Renderer for type "${localMainType}" not found.`);
    }

    // 3. Build and return the component spec
    const spec = renderer({
        inType: localSubType,
        raka,
        inShowLog: localShowLog
    });

    if (localShowLog) console.log("spec :", spec);

    const dom = jsonToDom({
        jsonSpec: spec,
        targetHtmlId,
        appendPosition,
        classToApply,
        showLog
    });

    return dom;
};

registerGlobal(render);

export default render;
