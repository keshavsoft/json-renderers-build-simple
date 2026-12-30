import MonacoEditor from '../monaco/MonacoEditor.js';
import defaultColumns from '../data/columns.json' with { type: 'json' };
import defaultData from '../data/data.json' with { type: 'json' };
import addListeners from './addListeners/index.js';

const initEditors = async () => {
    const columnsEditor = new MonacoEditor({
        elementId: 'columnsEditor',
        language: 'json',
        value: JSON.stringify(defaultColumns, null, 4)
    });

    const dataEditor = new MonacoEditor({
        elementId: 'dataEditor',
        language: 'json',
        value: JSON.stringify(defaultData, null, 4)
    });

    await Promise.all([
        columnsEditor.initialize(),
        dataEditor.initialize()
    ]);

    return { columns: columnsEditor, data: dataEditor };
};

const start = async () => {
    const statusEl = document.getElementById('status');
    try {
        const definitions = window.ks?.declarative?.definitions?.data;
        if (!definitions) {
            throw new Error('window.ks.declarative.definitions.data is not available.');
        }
        if (!window.ks?.domPrimitive?.bindings?.bindEvents) {
            throw new Error('dom-primitive-bindings (v17 event binder) failed to load.');
        }

        const editors = await initEditors();
        const actions = addListeners(definitions, editors, {
            columns: defaultColumns,
            data: defaultData
        });
        actions.initDefault();
    } catch (err) {
        if (statusEl) {
            statusEl.textContent = `Unable to initialize Raka V3: ${err.message}`;
            statusEl.className = 'small text-danger fw-semibold';
        }
        console.error(err);
    }
};

start();
