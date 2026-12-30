const STORAGE_KEYS = {
    mainKey: 'ks.playground.v3.mainKey',
    subKey: 'ks.playground.v3.subKey',
    columns: 'ks.playground.v3.columns',
    data: 'ks.playground.v3.data'
};

const buildRakaPayload = (mainKey, subKey, columns, data) => {
    if (mainKey === 'select' && subKey === 'optionsOnly') {
        return { data };
    }
    if (mainKey === 'form' || (mainKey === 'table' && subKey === 'headerOnly')) {
        return { columns };
    }
    if (mainKey === 'menu' || mainKey === 'list' || mainKey === 'accordion') {
        return { items: data };
    }
    if (mainKey === 'card' || mainKey === 'searchInput') {
        return data;
    }
    return { columns, data };
};

const start = () => {
    const params = new URLSearchParams(window.location.search);
    const mainKey = params.get('mainKey')?.trim() || localStorage.getItem(STORAGE_KEYS.mainKey) || 'table';
    const subKey = params.get('subKey')?.trim() || localStorage.getItem(STORAGE_KEYS.subKey) || 'simple';

    const labelEl = document.getElementById('recipeLabelId');
    const targetEl = document.getElementById('renderTargetId');
    const statusEl = document.getElementById('statusMessageId');

    labelEl.textContent = `${mainKey}.${subKey}`;
    document.title = `Playground V3 — Poca (${mainKey}.${subKey})`;

    const columnsRaw = localStorage.getItem(STORAGE_KEYS.columns);
    const dataRaw = localStorage.getItem(STORAGE_KEYS.data);

    if (columnsRaw === null && dataRaw === null) {
        targetEl.innerHTML = `
            <div class="alert alert-warning mb-0">
                <strong>No data found in localStorage.</strong>
                Open <a href="../raka/index.html" class="alert-link">Raka</a>, edit your Columns &amp; Data, and click <strong>Render</strong>.
            </div>`;
        return;
    }

    let columns = [];
    let data = [];
    try {
        columns = JSON.parse(columnsRaw || '[]');
        data = JSON.parse(dataRaw || '[]');
    } catch (err) {
        targetEl.innerHTML = `<div class="alert alert-danger mb-0"><strong>Invalid JSON in localStorage:</strong> ${err.message}</div>`;
        return;
    }

    const raka = buildRakaPayload(mainKey, subKey, columns, data);

    try {
        let targetHtmlId = 'renderTargetId';

        if (mainKey === 'select' && subKey === 'optionsOnly') {
            targetEl.innerHTML = '<label class="form-label fw-semibold" for="pocaSelectTarget">Options:</label><select id="pocaSelectTarget" class="form-select"></select>';
            targetHtmlId = 'pocaSelectTarget';
        } else if (mainKey === 'dataList') {
            const listId = columns?.[0]?.columnName || 'city';
            targetEl.innerHTML = `<label class="form-label fw-semibold" for="pocaDataListInput">Type to search (<code>list="${listId}"</code>):</label><input id="pocaDataListInput" list="${listId}" class="form-control mb-2" placeholder="Start typing..."><div id="pocaDataListHost"></div>`;
            targetHtmlId = 'pocaDataListHost';
        } else {
            targetEl.innerHTML = '';
        }

        window.ks.jsonRenderers.build.simple.render({
            mainKey,
            subKey,
            raka,
            targetHtmlId
        });

        statusEl.textContent = `Rendered ${mainKey}.${subKey} using Columns & Data read from localStorage.`;
    } catch (err) {
        targetEl.innerHTML = `<div class="alert alert-danger mb-0"><strong>Unable to render <code>${mainKey}.${subKey}</code>:</strong> ${err.message}</div>`;
        statusEl.textContent = err.message;
        statusEl.className = 'small text-danger mt-3';
        console.error(err);
    }
};

start();
