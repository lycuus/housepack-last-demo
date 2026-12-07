import { BOX_MODELS, MATERIAL_PRESETS, createPackagingViewport } from './box-engine.js';

const container = document.getElementById('landing3dCanvas');
if (container) {
    const loader = document.getElementById('landing3dLoader');
    const slider = document.getElementById('landingFoldSlider');
    const pctText = document.getElementById('landingFoldPercent');
    const autoBtn = document.getElementById('landingAutoFoldBtn');
    const matBadge = document.getElementById('landingMaterialBadge');
    const modelButtons = document.querySelectorAll('.preview-model-chip');

    const state = {
        modelId: 'mailer-box',
        dims: { l: 25, w: 20, h: 8 },
        materialKey: 'karton',
        fold: 0.58,
        showCreaseLines: true,
        autoFold: true,
        autoDirection: 1
    };

    const viewport = createPackagingViewport(container, { cameraPos: [3.6, 3.2, 4.3] });

    function loadPreviewModel(modelId) {
        const model = BOX_MODELS.find((m) => m.id === modelId);
        if (!model) return;
        state.modelId = modelId;
        state.dims = { ...model.defaultDims };
        state.materialKey = model.defaultMaterial;
        viewport.buildBox(state);

        const mat = MATERIAL_PRESETS[state.materialKey];
        if (matBadge && mat) {
            matBadge.textContent = `${mat.label} · ${mat.sub}`;
        }

        modelButtons.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.model === modelId);
        });
    }

    modelButtons.forEach((btn) => {
        btn.addEventListener('click', () => loadPreviewModel(btn.dataset.model));
    });

    slider?.addEventListener('input', (e) => {
        state.autoFold = false;
        autoBtn?.classList.remove('playing');
        const val = Number(e.target.value);
        state.fold = val / 100;
        if (pctText) pctText.textContent = `${val}%`;
        viewport.setFold(state.fold);
    });

    autoBtn?.addEventListener('click', () => {
        state.autoFold = !state.autoFold;
        autoBtn.classList.toggle('playing', state.autoFold);
        if (state.autoFold && state.fold >= 0.99) state.autoDirection = -1;
        if (state.autoFold && state.fold <= 0.01) state.autoDirection = 1;
    });

    loadPreviewModel('mailer-box');
    loader?.classList.add('hidden');

    let lastTime = performance.now();
    function animate(now) {
        requestAnimationFrame(animate);
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        if (state.autoFold) {
            state.fold += state.autoDirection * dt * 0.28;
            if (state.fold >= 1) {
                state.fold = 1;
                state.autoDirection = -1;
            } else if (state.fold <= 0) {
                state.fold = 0;
                state.autoDirection = 1;
            }
            const pct = Math.round(state.fold * 100);
            if (slider) slider.value = pct;
            if (pctText) pctText.textContent = `${pct}%`;
            viewport.setFold(state.fold);
        }

        viewport.renderFrame();
    }

    requestAnimationFrame(animate);
}
