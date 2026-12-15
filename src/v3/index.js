import runInstructions from "json-renderers-run-instructions";
import appendToDom from "@keshavsoft/json-to-dom";

const render = ({
    mainKey,
    subKey,
    data,
    columns,
    targetHtmlId,
    appendPosition,
    showLog
}) => {
    const spec = runInstructions({
        instructionMainKey: mainKey,
        instructionSubKey: subKey,
        data: { columns, data }
    });

    appendToDom({
        jsonSpec: spec,
        targetHtmlId, appendPosition, showLog
    });
};

export default render;