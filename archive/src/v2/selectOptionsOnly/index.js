import applyTemplate from "json-transformer-funcs-one-dimension";
import declarativeSpec from "declarative-spec";

const render = ({ raka }) => {
    const spec = declarativeSpec?.buildOption;
    console.log("raka : ", raka);

    const poka = applyTemplate(raka, spec);

    return poka;
};

export default render;