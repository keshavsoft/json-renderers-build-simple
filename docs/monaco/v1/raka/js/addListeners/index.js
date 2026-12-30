import bindings from './bindings.json' with { type: 'json' };
import createActions from './actions.js';

const startFunc = (definitions, editors, defaults) => {
    const boundActions = createActions(definitions, editors, defaults);

    // Exact v17 declarative binding pattern
    bindings.forEach(({ targetId, event, action }) => {
        window.ks.domPrimitive.bindings.bindEvents(
            targetId,
            [{ event, action }],
            boundActions
        );
    });

    return boundActions;
};

export default startFunc;
