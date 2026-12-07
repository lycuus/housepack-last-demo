import { BOX_MODELS, MATERIAL_PRESETS, createPackagingViewport } from './box-engine.js';

const state = {
    modelId: 'mailer-box',
    dims: { l: 25, w: 20, h: 8 },
    materialKey: 'karton',
    fold: 0.40,
    autoFold: false,
    autoDirection: 1,
    showCreaseLines: true,
    flatW: 0,
    flatH: 0
};

const container = document.getElementById('canvas3dContainer');
const loaderOverlay = document.getElementById('loaderOverlay');
const modelGrid = document.getElementById('modelGrid');
const foldSlider = document.getElementById('foldSlider');
const foldPercentBadge = document.getElementById('foldPercentBadge');
const autoFoldBtn = document.getElementById('autoFoldBtn');

const viewport = createPackagingViewport(container);

function rebuildSceneModel() {
    const model = BOX_MODELS.find((m) => m.id === state.modelId);
    if (!model) return;

    const assembly = viewport.buildBox(state);
    state.flatW = assembly.flatW;
    state.flatH = assembly.flatH;

    document.getElementById('flatAreaValue').textContent = `${assembly.flatW} × ${assembly.flatH} cm`;
    document.getElementById('activeDimensionsTag').textContent = `${state.dims.l} × ${state.dims.w} × ${state.dims.h} cm`;
}

// Tampilkan SEMUA model tanpa terkecuali
function renderModelCards() {
    modelGrid.innerHTML = '';
    
    BOX_MODELS.forEach((model) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `model-card ${model.id === state.modelId ? 'active' : ''}`;
        btn.dataset.id = model.id;
        btn.innerHTML = `
            <div class="model-dieline-icon">${model.svg}</div>
            <div>
                <div class="model-card-name">${model.name}</div>
                <div class="model-card-sub">${model.tag}</div>
            </div>
        `;
        btn.addEventListener('click', () => selectModel(model.id));
        modelGrid.appendChild(btn);
    });

    // Update info model aktif
    const activeModel = BOX_MODELS.find(m => m.id === state.modelId);
    if (activeModel) {
        document.getElementById('activeModelTitle').textContent = activeModel.name;
        document.getElementById('activeModelDesc').textContent = activeModel.desc;
        document.getElementById('activeModelTag').textContent = activeModel.tag;
    }
}

// Ketika model dipilih, otomatis ganti material ke default model tersebut
function selectModel(modelId) {
    const model = BOX_MODELS.find((m) => m.id === modelId);
    if (!model) return;

    state.modelId = modelId;
    state.dims = { ...model.defaultDims };
    state.materialKey = model.defaultMaterial;

    // Sinkronkan input ukuran
    document.getElementById('inputLength').value = state.dims.l;
    document.getElementById('inputWidth').value = state.dims.w;
    document.getElementById('inputHeight').value = state.dims.h;

    // Update tampilan card model
    document.querySelectorAll('.model-card').forEach((card) => {
        card.classList.toggle('active', card.dataset.id === modelId);
    });

    // Update tombol material
    document.querySelectorAll('.material-option').forEach((b) => {
        b.classList.toggle('active', b.dataset.mat === state.materialKey);
    });

    // Update info teks
    document.getElementById('activeModelTitle').textContent = model.name;
    document.getElementById('activeModelDesc').textContent = model.desc;
    document.getElementById('activeModelTag').textContent = model.tag;

    const matPreset = MATERIAL_PRESETS[state.materialKey];
    const hintEl = document.getElementById('materialFitHint');
    if (hintEl && matPreset) {
        hintEl.textContent = `${matPreset.label}: ${matPreset.desc}`;
    }
    document.getElementById('activeMaterialTag').textContent = matPreset.label;
    document.getElementById('recommendedFlute').textContent = matPreset.specLabel;

    rebuildSceneModel();
}

// === LOGIKA TAB ===
document.querySelectorAll('.tab-btn').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
        const target = tabBtn.dataset.tab;
        document.querySelectorAll('.tab-btn').forEach((b) => {
            b.classList.toggle('active', b === tabBtn);
            b.setAttribute('aria-selected', b === tabBtn ? 'true' : 'false');
        });
        document.querySelectorAll('.tab-content').forEach((panel) => {
            panel.classList.toggle('active', panel.id === `tab-${target}`);
        });
    });
});

// Slider Lipatan
foldSlider.addEventListener('input', (e) => {
    state.autoFold = false;
    autoFoldBtn.classList.remove('playing');
    const val = Number(e.target.value);
    state.fold = val / 100;
    foldPercentBadge.textContent = `${val}%`;
    viewport.setFold(state.fold);
});

autoFoldBtn.addEventListener('click', () => {
    state.autoFold = !state.autoFold;
    autoFoldBtn.classList.toggle('playing', state.autoFold);
    if (state.autoFold && state.fold >= 0.99) state.autoDirection = -1;
    if (state.autoFold && state.fold <= 0.01) state.autoDirection = 1;
});

document.getElementById('resetCamBtn').addEventListener('click', () => viewport.resetCamera());

const toggleWireBtn = document.getElementById('toggleWireBtn');
toggleWireBtn.classList.add('active-toggle');
toggleWireBtn.addEventListener('click', () => {
    state.showCreaseLines = !state.showCreaseLines;
    toggleWireBtn.classList.toggle('active-toggle', state.showCreaseLines);
    viewport.setCreaseVisible(state.showCreaseLines);
});

// Input Ukuran
['inputLength', 'inputWidth', 'inputHeight'].forEach((id) => {
    document.getElementById(id).addEventListener('input', () => {
        const l = Math.max(3, Math.min(80, Number(document.getElementById('inputLength').value) || 20));
        const w = Math.max(3, Math.min(80, Number(document.getElementById('inputWidth').value) || 15));
        const h = Math.max(3, Math.min(50, Number(document.getElementById('inputHeight').value) || 8));
        state.dims = { l, w, h };
        rebuildSceneModel();
    });
});

// Ketika material diklik, ganti material saja tanpa mengganti model yang sedang aktif
document.querySelectorAll('.material-option').forEach((btn) => {
    btn.addEventListener('click', () => {
        state.materialKey = btn.dataset.mat;
        
        document.querySelectorAll('.material-option').forEach((b) => {
            b.classList.toggle('active', b.dataset.mat === state.materialKey);
        });

        rebuildSceneModel();

        const matPreset = MATERIAL_PRESETS[state.materialKey];
        const hintEl = document.getElementById('materialFitHint');
        if (hintEl && matPreset) {
            hintEl.textContent = `${matPreset.label}: ${matPreset.desc}`;
        }
        document.getElementById('activeMaterialTag').textContent = matPreset.label;
        document.getElementById('recommendedFlute').textContent = matPreset.specLabel;
    });
});

// =========================================================
// MODAL ORDER WHATSAPP + SNAPSHOT HASIL 3D
// =========================================================
const orderModal = document.getElementById('orderModal');
const floatingOrderBtn = document.getElementById('floatingOrderBtn');
const closeOrderModalBtn = document.getElementById('closeOrderModalBtn');
const orderModalBackdrop = document.getElementById('orderModalBackdrop');
const orderQtyInput = document.getElementById('orderQtyInput');
const orderNoteInput = document.getElementById('orderNoteInput');
const sendWaOrderBtn = document.getElementById('sendWaOrderBtn');

function refreshWaOrderHref() {
    const model = BOX_MODELS.find((m) => m.id === state.modelId);
    const mat = MATERIAL_PRESETS[state.materialKey];
    const qty = orderQtyInput.value || '300';
    const note = orderNoteInput.value.trim();

    const lines = [
        'Halo HousePack.Id, saya ingin order box custom berdasarkan referensi 3D berikut:',
        `- Model Box: *${model.name}*`,
        `- Material: *${mat.label}* (${mat.specLabel})`,
        `- Ukuran (P x L x T): *${state.dims.l} x ${state.dims.w} x ${state.dims.h} cm*`,
        `- Estimasi Bentangan: ${state.flatW} x ${state.flatH} cm`,
        `- Perkiraan Jumlah: ${qty} pcs`
    ];
    if (note) lines.push(`- Catatan: ${note}`);
    lines.push('', 'Berikut saya lampirkan gambar referensi 3D box dari Studio 3D HousePack.Id.');

    sendWaOrderBtn.href = `https://wa.me/628131839916?text=${encodeURIComponent(lines.join('\n'))}`;
}

function openOrderModal() {
    const model = BOX_MODELS.find((m) => m.id === state.modelId);
    const mat = MATERIAL_PRESETS[state.materialKey];

    const dataUrl = viewport.captureSnapshot();
    const imgEl = document.getElementById('orderSnapshotImg');
    const dlEl = document.getElementById('downloadSnapshotBtn');
    imgEl.src = dataUrl;
    dlEl.href = dataUrl;
    dlEl.download = `housepack-${state.modelId}-${state.materialKey}-${state.dims.l}x${state.dims.w}x${state.dims.h}cm.png`;

    document.getElementById('orderModelVal').textContent = model.name;
    document.getElementById('orderMaterialVal').textContent = mat.label;
    document.getElementById('orderSizeVal').textContent = `${state.dims.l} × ${state.dims.w} × ${state.dims.h} cm`;
    document.getElementById('orderFlatVal').textContent = `${state.flatW} × ${state.flatH} cm`;

    refreshWaOrderHref();
    orderModal.classList.add('open');
    orderModal.setAttribute('aria-hidden', 'false');
}

function closeOrderModal() {
    orderModal.classList.remove('open');
    orderModal.setAttribute('aria-hidden', 'true');
}

floatingOrderBtn.addEventListener('click', openOrderModal);
closeOrderModalBtn.addEventListener('click', closeOrderModal);
orderModalBackdrop.addEventListener('click', closeOrderModal);
orderQtyInput.addEventListener('input', refreshWaOrderHref);
orderNoteInput.addEventListener('input', refreshWaOrderHref);

let lastTime = performance.now();
function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (state.autoFold) {
        state.fold += state.autoDirection * dt * 0.38;
        if (state.fold >= 1) {
            state.fold = 1;
            state.autoDirection = -1;
        } else if (state.fold <= 0) {
            state.fold = 0;
            state.autoDirection = 1;
        }
        const pct = Math.round(state.fold * 100);
        foldSlider.value = pct;
        foldPercentBadge.textContent = `${pct}%`;
        viewport.setFold(state.fold);
    }

    viewport.renderFrame();
}

// === INISIALISASI AWAL ===
state.materialKey = 'karton';
state.modelId = 'mailer-box';
state.dims = { ...BOX_MODELS.find(m => m.id === 'mailer-box').defaultDims };

renderModelCards();
rebuildSceneModel();
loaderOverlay.classList.add('hidden');
requestAnimationFrame(animate);