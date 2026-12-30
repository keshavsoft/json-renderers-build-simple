export const STORAGE_KEYS = {
    mainKey: 'ks.playground.v3.mainKey',
    subKey: 'ks.playground.v3.subKey',
    columns: 'ks.playground.v3.columns',
    data: 'ks.playground.v3.data'
};

const toTitle = (key) =>
    key
        .replace(/([a-z])([A-Z])/g, '$1 $2')
        .replace(/^./, (ch) => ch.toUpperCase());

const createOption = (value, label) => {
    const opt = document.createElement('option');
    opt.value = value;
    opt.textContent = label;
    return opt;
};

export const createActions = (definitions, editors, defaults) => {
    const mainSelect = document.getElementById('mainKeySelect');
    const subSelect = document.getElementById('subKeySelect');
    const previewEl = document.getElementById('targetUrlPreviewId');
    const statusEl = document.getElementById('status');

    const readKeys = () => ({
        mainKey: mainSelect.value.trim(),
        subKey: subSelect.value.trim()
    });

    const buildTargetUrl = (mainKey, subKey) => {
        const params = new URLSearchParams({ mainKey, subKey });
        return `../poca/index.html?${params.toString()}`;
    };

    const setStatus = (text, isError = false) => {
        if (!statusEl) return;
        statusEl.textContent = text;
        statusEl.className = isError ? 'small text-danger fw-semibold' : 'small text-secondary';
    };

    const updateTargetPreview = () => {
        const { mainKey, subKey } = readKeys();
        previewEl.textContent = mainKey && subKey ? buildTargetUrl(mainKey, subKey) : '../poca/index.html';
    };

    const populateSubKeys = (mainKey, preferredSubKey = '') => {
        const subKeys = Object.keys(definitions?.[mainKey] || {});
        subSelect.replaceChildren();
        subKeys.forEach((key) => subSelect.append(createOption(key, toTitle(key))));

        if (preferredSubKey && subKeys.includes(preferredSubKey)) {
            subSelect.value = preferredSubKey;
        } else {
            subSelect.value = subKeys.includes('simple') ? 'simple' : (subKeys[0] || '');
        }
        subSelect.disabled = subKeys.length === 0;
        updateTargetPreview();
    };

    const loadDefaultsIntoEditors = () => {
        editors.columns.setValue(JSON.stringify(defaults.columns, null, 4));
        editors.data.setValue(JSON.stringify(defaults.data, null, 4));
    };

    return {
        onMainKeyChange: () => {
            const { mainKey } = readKeys();
            populateSubKeys(mainKey);
            setStatus(`Selected ${mainKey}.${subSelect.value.trim()}. Click Render to save to localStorage & open Poca.`);
        },

        onSubKeyChange: () => {
            const { mainKey, subKey } = readKeys();
            updateTargetPreview();
            setStatus(`Ready to render ${mainKey}.${subKey}.`);
        },

        resetCurrentSample: () => {
            loadDefaultsIntoEditors();
            setStatus('Reloaded Columns & Data from data/columns.json and data/data.json.');
        },

        saveAndGoToPoca: () => {
            const { mainKey, subKey } = readKeys();
            if (!mainKey || !subKey) {
                setStatus('Please select both Main Key and Sub Key.', true);
                return;
            }

            const columnsRaw = editors.columns.getValue().trim() || '[]';
            const dataRaw = editors.data.getValue().trim() || '[]';

            try {
                JSON.parse(columnsRaw);
            } catch (err) {
                setStatus(`Invalid JSON in Columns editor: ${err.message}`, true);
                editors.columns.focus();
                return;
            }

            try {
                JSON.parse(dataRaw);
            } catch (err) {
                setStatus(`Invalid JSON in Data editor: ${err.message}`, true);
                editors.data.focus();
                return;
            }

            localStorage.setItem(STORAGE_KEYS.mainKey, mainKey);
            localStorage.setItem(STORAGE_KEYS.subKey, subKey);
            localStorage.setItem(STORAGE_KEYS.columns, columnsRaw);
            localStorage.setItem(STORAGE_KEYS.data, dataRaw);

            window.location.href = buildTargetUrl(mainKey, subKey);
        },

        initDefault: () => {
            const mainKeys = Object.keys(definitions || {});
            mainSelect.replaceChildren();
            mainKeys.forEach((key) => mainSelect.append(createOption(key, toTitle(key))));

            const savedMain = localStorage.getItem(STORAGE_KEYS.mainKey);
            const savedSub = localStorage.getItem(STORAGE_KEYS.subKey);

            const initialMain = savedMain && mainKeys.includes(savedMain)
                ? savedMain
                : (mainKeys.includes('table') ? 'table' : (mainKeys[0] || ''));

            mainSelect.value = initialMain;
            populateSubKeys(initialMain, savedSub || '');

            // Always render directly from data/columns.json and data/data.json
            loadDefaultsIntoEditors();
            setStatus('Loaded Columns & Data from data/columns.json and data/data.json. Click Render to open Poca.');
        }
    };
};

export default createActions;
