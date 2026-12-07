import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export const MATERIAL_PRESETS = {
    karton: {
        key: 'karton',
        label: 'Karton Coklat',
        sub: 'Kraft / Corrugated',
        outer: 0xc49a6c,
        inner: 0xb08455,
        edge: 0x6f4e2e,
        roughness: 0.88,
        thickness: 0.032,
        specLabel: 'Corrugated E-Flute / Kraft',
        desc: 'Karton bergelombang kokoh untuk pengiriman & beban sedang-berat.'
    },
    ivory: {
        key: 'ivory',
        label: 'Ivory',
        sub: 'Karton Putih Halus',
        outer: 0xf8f8f6,
        inner: 0xe8e5de,
        edge: 0x94a3b8,
        roughness: 0.58,
        thickness: 0.020,
        specLabel: 'Karton Ivory 300–350 gsm',
        desc: 'Putih bersih higienis, cocok untuk makanan, kosmetik, & produk retail.'
    },
    hardbox: {
        key: 'hardbox',
        label: 'Hardbox Putih',
        sub: 'Rigid Board Tebal',
        outer: 0xffffff,
        inner: 0xe6ebf2,
        edge: 0x64748b,
        roughness: 0.45,
        thickness: 0.052,
        specLabel: 'Rigid Greyboard 2 mm Lapis Putih',
        desc: 'Kotak keras & tebal seperti kotak piala, penghargaan, dan hampers mewah.'
    },
    paper_kraft: {
        key: 'paper_kraft',
        label: 'Paper Kraft',
        sub: 'Kertas Kraft (Coklat/Putih)',
        outer: 0xd4b08c,
        inner: 0xc49a6c,
        edge: 0x8b5a2b,
        roughness: 0.75,
        thickness: 0.015,
        specLabel: 'Kraft Paper 120–150 gsm',
        desc: 'Kertas kraft fleksibel dengan pilihan warna coklat natural atau putih.'
    }
};

export const BOX_MODELS = [
    // ===== KARTON COKLAT (CORRUGATED) =====
    {
        id: 'rsc-box',
        name: 'Karton Reguler (RSC 0201)',
        tag: 'Ekspedisi / Standar',
        desc: 'Kardus standar dengan 4 penutup atas dan bawah. Paling umum digunakan untuk pengiriman ekspedisi barang.',
        defaultDims: { l: 30, w: 20, h: 15 },
        defaultMaterial: 'karton',
        allowedMaterials: ['karton', 'ivory'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="18" y="22" width="28" height="20" fill="#e2e8f0"/><rect x="18" y="10" width="14" height="12" fill="#f8fafc"/><rect x="32" y="10" width="14" height="12" fill="#f8fafc"/><rect x="18" y="42" width="14" height="12" fill="#f8fafc"/><rect x="32" y="42" width="14" height="12" fill="#f8fafc"/><rect x="10" y="22" width="8" height="20" fill="#f8fafc"/><rect x="46" y="22" width="8" height="20" fill="#f8fafc"/></svg>`
    },
    {
        id: 'tote-bag-karton',
        name: 'Tote Bag Kardus',
        tag: 'Box Jinjing / Handle',
        desc: 'Kotak kardus dengan pegangan (handle) di bagian atas, sangat praktis untuk packaging hampers atau produk retail.',
        defaultDims: { l: 20, w: 15, h: 20 },
        defaultMaterial: 'karton',
        allowedMaterials: ['karton', 'ivory'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="16" y="24" width="32" height="24" fill="#e2e8f0"/><path d="M24 24v-8a8 8 0 0 1 16 0v8" stroke="#cbd5e1" stroke-width="3" fill="none"/><rect x="16" y="14" width="32" height="10" fill="#f8fafc"/><rect x="8" y="24" width="8" height="24" fill="#f8fafc"/><rect x="48" y="24" width="8" height="24" fill="#f8fafc"/></svg>`
    },
    {
        id: 'shoe-box',
        name: 'Box Sepatu (Corrugated)',
        tag: 'Corrugated / Shoe',
        desc: 'Model badan bawah & tutup atas terpisah yang tebal dan kokoh. Standar untuk box sepatu dan apparel.',
        defaultDims: { l: 24, w: 18, h: 9 },
        defaultMaterial: 'karton',
        allowedMaterials: ['karton', 'ivory'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="8" y="22" width="20" height="20" fill="#e2e8f0"/><rect x="8" y="14" width="20" height="8" fill="#f8fafc"/><rect x="8" y="42" width="20" height="8" fill="#f8fafc"/><rect x="36" y="20" width="22" height="24" fill="#cbd5e1"/><rect x="36" y="14" width="22" height="6" fill="#f8fafc"/><rect x="36" y="44" width="22" height="6" fill="#f8fafc"/></svg>`
    },
    {
        id: 'mailer-box',
        name: 'Mailer Box',
        tag: 'E-commerce',
        desc: 'Kardus pengiriman e-commerce dengan dinding depan ganda dan penutup telinga pengunci yang kokoh.',
        defaultDims: { l: 25, w: 20, h: 8 },
        defaultMaterial: 'karton',
        allowedMaterials: ['karton', 'ivory'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="20" y="24" width="24" height="16" fill="#e2e8f0"/><rect x="20" y="8" width="24" height="16" fill="#f8fafc"/><path d="M22 4h20l-2 4H24l-2-4z" fill="#cbd5e1"/><rect x="10" y="24" width="10" height="16" fill="#f8fafc"/><rect x="44" y="24" width="10" height="16" fill="#f8fafc"/><rect x="20" y="40" width="24" height="10" fill="#f8fafc"/><rect x="20" y="50" width="24" height="8" stroke-dasharray="2 1.5"/></svg>`
    },
    {
        id: 'snap-lock',
        name: 'Snap Lock Bottom',
        tag: 'Auto Bottom',
        desc: 'Bagian bawah saling mengunci (1-2-3 bottom) otomatis saat dirakit. Aman menahan produk botol/kosmetik.',
        defaultDims: { l: 12, w: 10, h: 18 },
        defaultMaterial: 'karton',
        allowedMaterials: ['karton', 'ivory'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="10" y="18" width="10" height="22" fill="#f8fafc"/><rect x="20" y="18" width="14" height="22" fill="#e2e8f0"/><rect x="34" y="18" width="10" height="22" fill="#f8fafc"/><rect x="44" y="18" width="14" height="22" fill="#f1f5f9"/><rect x="20" y="8" width="14" height="10" fill="#f8fafc"/><path d="M10 40h10l2 9h-10zM20 40h14l-2 12H22zM34 40h10l-2 9h-6zM44 40h14l-3 11H47z" fill="#cbd5e1"/></svg>`
    },

    // ===== IVORY (PUTIH) =====
    {
        id: 'ampoule-box',
        name: 'Buttonhole Ampoule Box',
        tag: 'Kosmetik / Skincare',
        desc: 'Kotak ramping dengan lubang kancing untuk display produk ampoule, serum, atau kosmetik.',
        defaultDims: { l: 4.5, w: 4.5, h: 6 },
        defaultMaterial: 'ivory',
        allowedMaterials: ['ivory', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="20" y="22" width="24" height="26" fill="#e2e8f0"/><rect x="20" y="12" width="24" height="10" fill="#f8fafc"/><circle cx="32" cy="16" r="3" fill="#cbd5e1"/><rect x="16" y="26" width="4" height="18" fill="#f8fafc"/><rect x="44" y="26" width="4" height="18" fill="#f8fafc"/></svg>`
    },
    {
        id: 'square-cake-box',
        name: 'Square Cake Box',
        tag: 'Bakery / Kue',
        desc: 'Kotak kue persegi dengan penutup atas transparan atau jendela, cocok untuk kue ulang tahun atau pastry.',
        defaultDims: { l: 9.56, w: 10.36, h: 6.56 },
        defaultMaterial: 'ivory',
        allowedMaterials: ['ivory', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="14" y="22" width="36" height="26" fill="#e2e8f0"/><rect x="14" y="14" width="36" height="8" fill="#f8fafc"/><rect x="20" y="26" width="24" height="18" fill="#f1f5f9" stroke-dasharray="2 1.5"/></svg>`
    },
    {
        id: 'window-bread-box',
        name: 'Window Bread Box',
        tag: 'Bakery / Roti',
        desc: 'Kotak roti dengan jendela plastik transparan di bagian depan untuk menampilkan produk.',
        defaultDims: { l: 30, w: 15, h: 18 },
        defaultMaterial: 'ivory',
        allowedMaterials: ['ivory', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="10" y="18" width="44" height="28" fill="#e2e8f0"/><rect x="10" y="10" width="44" height="8" fill="#f8fafc"/><rect x="18" y="22" width="28" height="16" fill="#f1f5f9" stroke-dasharray="2 1.5"/></svg>`
    },
    {
        id: 'flat-adhesive-box',
        name: 'Flat Adhesive Bottom Box',
        tag: 'Retail / Serbaguna',
        desc: 'Kotak dengan alas lem datar yang kuat, sering digunakan untuk produk retail atau makanan ringan.',
        defaultDims: { l: 15, w: 10, h: 5 },
        defaultMaterial: 'ivory',
        allowedMaterials: ['ivory', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="12" y="24" width="40" height="20" fill="#e2e8f0"/><rect x="12" y="16" width="40" height="8" fill="#f8fafc"/><path d="M16 44h32v8H16z" fill="#cbd5e1"/></svg>`
    },
    {
        id: 'paper-food-tray',
        name: 'Paper Food Tray',
        tag: 'Food / Takeaway',
        desc: 'Nampan makanan dari kertas lipat, cocok untuk makanan cepat saji atau jajanan.',
        defaultDims: { l: 18, w: 12, h: 5 },
        defaultMaterial: 'ivory',
        allowedMaterials: ['ivory', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><path d="M12 22h40l-4 24H16z" fill="#e2e8f0"/><path d="M16 22l4-8h24l4 8" fill="#f8fafc"/></svg>`
    },
    {
        id: 'burger-box',
        name: 'Burger Box',
        tag: 'Food / Takeaway',
        desc: 'Kotak burger dengan penutup atas yang melengkung dan kuncian samping.',
        defaultDims: { l: 13, w: 13, h: 8.5 },
        defaultMaterial: 'ivory',
        allowedMaterials: ['ivory', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="14" y="26" width="36" height="22" fill="#e2e8f0"/><path d="M14 26 Q32 10 50 26" fill="#f8fafc"/><rect x="14" y="48" width="36" height="6" fill="#cbd5e1"/></svg>`
    },
    {
        id: 'cake-gift-box',
        name: 'Cake Gift Box',
        tag: 'Gift / Kue',
        desc: 'Kotak kue dengan desain elegan dan penutup atas, cocok untuk hadiah atau kue premium.',
        defaultDims: { l: 20, w: 20, h: 10 },
        defaultMaterial: 'ivory',
        allowedMaterials: ['ivory', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="12" y="24" width="40" height="24" fill="#e2e8f0"/><rect x="12" y="16" width="40" height="8" fill="#f8fafc"/><path d="M24 24v-8h16v8" fill="#cbd5e1"/></svg>`
    },

    // ===== HARDBOX (RIGID) =====
    {
        id: 'perfume-box',
        name: 'Perfume Box with Lid',
        tag: 'Luxury / Parfum',
        desc: 'Kotak parfum rigid dengan tutup atas terpisah, memberikan kesan mewah dan elegan.',
        defaultDims: { l: 10, w: 6, h: 15 },
        defaultMaterial: 'hardbox',
        allowedMaterials: ['hardbox', 'ivory', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="18" y="18" width="28" height="30" fill="#e2e8f0"/><rect x="16" y="12" width="32" height="6" fill="#cbd5e1"/><rect x="20" y="24" width="24" height="18" fill="#f8fafc"/></svg>`
    },
    {
        id: 'square-gift-box',
        name: 'Square Gift Box',
        tag: 'Rigid / Gift',
        desc: 'Kotak hadiah persegi rigid dengan desain laci atau tutup, sangat cocok untuk hampers mewah.',
        defaultDims: { l: 21, w: 21, h: 6 },
        defaultMaterial: 'hardbox',
        allowedMaterials: ['hardbox', 'ivory', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="12" y="22" width="40" height="26" fill="#e2e8f0"/><rect x="12" y="14" width="40" height="8" fill="#cbd5e1"/><rect x="20" y="22" width="24" height="26" fill="#f1f5f9" stroke-dasharray="2 1.5"/></svg>`
    },
    {
        id: 'luxury-gift-box',
        name: 'Luxury Gift Box',
        tag: 'Premium / Hadiah',
        desc: 'Kotak hadiah mewah dengan konstruksi rigid tebal, ideal untuk produk premium dan korporat.',
        defaultDims: { l: 12, w: 11, h: 11 },
        defaultMaterial: 'hardbox',
        allowedMaterials: ['hardbox', 'ivory', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="14" y="22" width="36" height="26" fill="#e2e8f0"/><rect x="14" y="14" width="36" height="8" fill="#cbd5e1"/><path d="M28 14v-4h8v4" fill="#f8fafc"/></svg>`
    },

    // ===== PAPER KRAFT (COKLAT & PUTIH) =====
    {
        id: 'craft-tote-bag',
        name: 'Craft Paper Tote Bag',
        tag: 'Paper Bag',
        desc: 'Tas jinjing kertas kraft dengan pegangan tali, tersedia dalam warna coklat natural atau putih.',
        defaultDims: { l: 20, w: 10, h: 25 },
        defaultMaterial: 'paper_kraft',
        allowedMaterials: ['paper_kraft', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="16" y="20" width="32" height="32" fill="#e2e8f0"/><path d="M24 20v-8a8 8 0 0 1 16 0v8" stroke="#cbd5e1" stroke-width="2" fill="none"/><rect x="16" y="12" width="32" height="8" fill="#f8fafc"/></svg>`
    },
    {
        id: 'arc-holes-tote-bag',
        name: 'Arc Holes Tote Bag',
        tag: 'Paper Bag',
        desc: 'Tas kertas dengan lubang pegangan melengkung (arc holes) yang praktis dan modern.',
        defaultDims: { l: 18, w: 8, h: 22 },
        defaultMaterial: 'paper_kraft',
        allowedMaterials: ['paper_kraft', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="14" y="20" width="36" height="32" fill="#e2e8f0"/><path d="M22 20 Q32 12 42 20" stroke="#cbd5e1" stroke-width="3" fill="none"/><rect x="14" y="14" width="36" height="6" fill="#f8fafc"/></svg>`
    },
    {
        id: 'rectangle-gift-bag',
        name: 'Rectangle Gift Bag',
        tag: 'Paper Bag',
        desc: 'Tas kertas persegi panjang dengan pegangan, cocok untuk gift set atau produk fashion.',
        defaultDims: { l: 22, w: 8, h: 25 },
        defaultMaterial: 'paper_kraft',
        allowedMaterials: ['paper_kraft', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="16" y="22" width="32" height="30" fill="#e2e8f0"/><path d="M24 22v-6a8 8 0 0 1 16 0v6" stroke="#cbd5e1" stroke-width="2" fill="none"/><rect x="16" y="14" width="32" height="8" fill="#f8fafc"/></svg>`
    },
    {
        id: 'side-buckle-box',
        name: 'Tuck End Box (Side Buckles)',
        tag: 'Kraft / Retail',
        desc: 'Kotak tuck end dengan pengunci samping (side buckles), memberikan keamanan ekstra pada produk.',
        defaultDims: { l: 15, w: 10, h: 8 },
        defaultMaterial: 'paper_kraft',
        allowedMaterials: ['paper_kraft', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="14" y="22" width="36" height="24" fill="#e2e8f0"/><rect x="14" y="12" width="36" height="10" fill="#f8fafc"/><path d="M14 22l8 6v-6" fill="#cbd5e1"/><path d="M50 22l-8 6v-6" fill="#cbd5e1"/></svg>`
    },

    // ===== MODEL LAMA (TETAP DIPERTAHANKAN) =====
    {
        id: 'tutup-dasar',
        name: 'Kotak Tutup-Dasar (Hardbox)',
        tag: 'Rigid / Piala',
        desc: 'Model badan bawah & tutup atas terpisah yang tebal dan kokoh — cocok untuk kotak piala, penghargaan, hampers, dan box sepatu.',
        defaultDims: { l: 24, w: 18, h: 9 },
        defaultMaterial: 'hardbox',
        allowedMaterials: ['hardbox', 'karton', 'ivory'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="8" y="22" width="20" height="20" fill="#e2e8f0"/><rect x="8" y="14" width="20" height="8" fill="#f8fafc"/><rect x="8" y="42" width="20" height="8" fill="#f8fafc"/><rect x="36" y="20" width="22" height="24" fill="#cbd5e1"/><rect x="36" y="14" width="22" height="6" fill="#f8fafc"/><rect x="36" y="44" width="22" height="6" fill="#f8fafc"/></svg>`
    },
    {
        id: 'dus-nasi',
        name: 'Dus Nasi Kuncian',
        tag: 'Tanpa lem',
        desc: 'Karton lipat dengan kuncian sudut dan lidah pengunci depan, ideal untuk kemasan makanan & catering.',
        defaultDims: { l: 20, w: 20, h: 7 },
        defaultMaterial: 'ivory',
        allowedMaterials: ['ivory', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="20" y="22" width="24" height="18" fill="#e2e8f0"/><rect x="20" y="10" width="24" height="12" fill="#f8fafc"/><rect x="22" y="4" width="20" height="6" rx="1.5" fill="#cbd5e1"/><rect x="20" y="40" width="24" height="10" fill="#f8fafc"/><rect x="10" y="22" width="10" height="18" fill="#f8fafc"/><rect x="44" y="22" width="10" height="18" fill="#f8fafc"/><rect x="12" y="16" width="8" height="6" stroke-dasharray="2 1.5"/><rect x="44" y="16" width="8" height="6" stroke-dasharray="2 1.5"/></svg>`
    },
    {
        id: 'sleeve-tray',
        name: 'Sleeve + Tray',
        tag: 'Premium / Gift',
        desc: 'Kombinasi laci dalam (tray) dan selongsong luar (sleeve) yang digeser, cocok untuk gift set, penghargaan, & kue.',
        defaultDims: { l: 22, w: 14, h: 6 },
        defaultMaterial: 'hardbox',
        allowedMaterials: ['hardbox', 'ivory', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="6" y="20" width="24" height="22" fill="#e2e8f0"/><rect x="10" y="13" width="16" height="7" fill="#f8fafc"/><rect x="10" y="42" width="16" height="7" fill="#f8fafc"/><rect x="36" y="18" width="22" height="26" fill="#cbd5e1"/><line x1="36" y1="26" x2="58" y2="26" stroke-dasharray="2 1.5"/><line x1="36" y1="36" x2="58" y2="36" stroke-dasharray="2 1.5"/></svg>`
    },
    {
        id: 'straight-tuck',
        name: 'Straight Tuck End',
        tag: 'Folding Carton',
        desc: 'Tutup atas dan bawah melipat ke arah yang sama, memberi tampilan depan yang bersih untuk produk retail.',
        defaultDims: { l: 12, w: 8, h: 20 },
        defaultMaterial: 'ivory',
        allowedMaterials: ['ivory', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="12" y="20" width="12" height="24" fill="#f8fafc"/><rect x="24" y="20" width="14" height="24" fill="#e2e8f0"/><rect x="38" y="20" width="12" height="24" fill="#f8fafc"/><rect x="50" y="20" width="8" height="24" stroke-dasharray="2 1.5"/><rect x="24" y="10" width="14" height="10" fill="#f8fafc"/><path d="M26 5h10v5H26z" fill="#cbd5e1"/><rect x="24" y="44" width="14" height="10" fill="#f8fafc"/><path d="M26 54h10v5H26z" fill="#cbd5e1"/></svg>`
    },
    {
        id: 'reverse-tuck',
        name: 'Reverse Tuck End',
        tag: 'Hemat Bahan',
        desc: 'Tutup atas dan tutup bawah berada di sisi berlawanan agar tata letak cetak lebih efisien.',
        defaultDims: { l: 12, w: 8, h: 20 },
        defaultMaterial: 'ivory',
        allowedMaterials: ['ivory', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="10" y="20" width="12" height="24" fill="#f8fafc"/><rect x="22" y="20" width="14" height="24" fill="#e2e8f0"/><rect x="36" y="20" width="12" height="24" fill="#f8fafc"/><rect x="48" y="20" width="10" height="24" fill="#f1f5f9"/><rect x="22" y="10" width="14" height="10" fill="#f8fafc"/><path d="M24 5h10v5H24z" fill="#cbd5e1"/><rect x="48" y="44" width="10" height="10" fill="#f8fafc"/><path d="M49 54h8v5h-8z" fill="#cbd5e1"/></svg>`
    },
    {
        id: 'lunch-box',
        name: 'Lunch Box',
        tag: 'Food Grade',
        desc: 'Box makanan dengan dinding miring (tapered) dan penutup kuncian praktis anti-tumpah.',
        defaultDims: { l: 18, w: 13, h: 7 },
        defaultMaterial: 'ivory',
        allowedMaterials: ['ivory', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="20" y="24" width="24" height="16" fill="#e2e8f0"/><path d="M20 24l-8-2v20l8-2z" fill="#f8fafc"/><path d="M44 24l8-2v20l-8-2z" fill="#f8fafc"/><path d="M18 12h28l-2 12H20z" fill="#f8fafc"/><rect x="20" y="40" width="24" height="10" fill="#f8fafc"/></svg>`
    }
];

function smoothRange(t, start, end) {
    if (t <= start) return 0;
    if (t >= end) return 1;
    const x = (t - start) / (end - start);
    return x * x * (3 - 2 * x);
}

export function createPackagingViewport(container, opts = {}) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        42,
        Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
        0.1,
        100
    );
    const defaultCam = opts.cameraPos || [3.8, 3.4, 4.6];
    camera.position.set(defaultCam[0], defaultCam[1], defaultCam[2]);

    const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 1.6;
    controls.maxDistance = 12;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.target.set(0, 0.2, 0);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xd6cbb8, 1.05);
    scene.add(hemiLight);

    const mainLight = new THREE.DirectionalLight(0xfffaf0, 1.35);
    mainLight.position.set(4, 7, 5);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.set(1024, 1024);
    mainLight.shadow.camera.near = 1;
    mainLight.shadow.camera.far = 20;
    mainLight.shadow.camera.left = -4;
    mainLight.shadow.camera.right = 4;
    mainLight.shadow.camera.top = 4;
    mainLight.shadow.camera.bottom = -4;
    mainLight.shadow.bias = -0.0005;
    scene.add(mainLight);

    const fillLight = new THREE.DirectionalLight(0xeef5ff, 0.45);
    fillLight.position.set(-5, 3, -4);
    scene.add(fillLight);

    const floorMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(30, 30),
        new THREE.ShadowMaterial({ opacity: 0.12 })
    );
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -0.04;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    let activeAssembly = null;
    const disposableResources = [];
    const trackResource = (res) => {
        disposableResources.push(res);
        return res;
    };

    function clearAssembly() {
        if (activeAssembly) {
            scene.remove(activeAssembly.root);
            activeAssembly = null;
        }
        while (disposableResources.length > 0) {
            const res = disposableResources.pop();
            if (res && typeof res.dispose === 'function') res.dispose();
        }
    }

    function createMaterials(materialKey) {
        const preset = MATERIAL_PRESETS[materialKey] || MATERIAL_PRESETS.karton;
        const outerMat = trackResource(new THREE.MeshStandardMaterial({
            color: preset.outer,
            roughness: preset.roughness,
            metalness: 0.03
        }));
        const innerMat = trackResource(new THREE.MeshStandardMaterial({
            color: preset.inner,
            roughness: Math.min(preset.roughness + 0.08, 1),
            metalness: 0.02
        }));
        const edgeMat = trackResource(new THREE.LineBasicMaterial({
            color: preset.edge,
            transparent: true,
            opacity: 0.65
        }));
        return { outerMat, innerMat, edgeMat, preset };
    }

    function makeCardboardPanel(width, depth, thickness, mats, showCreaseLines) {
        const geo = trackResource(new THREE.BoxGeometry(width, thickness, depth));
        const mesh = new THREE.Mesh(geo, [
            mats.innerMat, mats.innerMat, mats.outerMat, mats.innerMat, mats.innerMat, mats.innerMat
        ]);
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const edgesGeo = trackResource(new THREE.EdgesGeometry(geo));
        const lines = new THREE.LineSegments(edgesGeo, mats.edgeMat);
        lines.name = 'panel-edge';
        lines.visible = showCreaseLines;
        mesh.add(lines);
        return mesh;
    }

    function attachFlap(parentNode, parentW, parentD, childW, childD, edge, thickness, mats, showCreaseLines) {
        const pivot = new THREE.Group();
        const mesh = makeCardboardPanel(childW, childD, thickness, mats, showCreaseLines);

        if (edge === 'front') {
            pivot.position.set(0, 0, parentD / 2);
            mesh.position.set(0, 0, childD / 2);
        } else if (edge === 'back') {
            pivot.position.set(0, 0, -parentD / 2);
            mesh.position.set(0, 0, -childD / 2);
        } else if (edge === 'right') {
            pivot.position.set(parentW / 2, 0, 0);
            mesh.position.set(childW / 2, 0, 0);
        } else if (edge === 'left') {
            pivot.position.set(-parentW / 2, 0, 0);
            mesh.position.set(-childW / 2, 0, 0);
        }

        pivot.add(mesh);
        parentNode.add(pivot);

        return {
            pivot,
            mesh,
            setFoldAngle(rad) {
                if (edge === 'front') pivot.rotation.x = -rad;
                else if (edge === 'back') pivot.rotation.x = rad;
                else if (edge === 'right') pivot.rotation.z = rad;
                else if (edge === 'left') pivot.rotation.z = -rad;
            }
        };
    }

    function buildBox({ modelId, dims, materialKey = 'karton', showCreaseLines = true, fold = 0.35 }) {
        clearAssembly();

        const scale = 0.1;
        const L = dims.l * scale;
        const W = dims.w * scale;
        const H = dims.h * scale;

        const mats = createMaterials(materialKey);
        const t = mats.preset.thickness;
        const root = new THREE.Group();
        let updateFn = () => {};
        let flatW = dims.l + dims.h * 2;
        let flatH = dims.w * 2 + dims.h * 2;

        const addF = (p, pw, pd, cw, cd, edge) =>
            attachFlap(p, pw, pd, cw, cd, edge, t, mats, showCreaseLines);

        if (modelId === 'rsc-box') {
            root.add(makeCardboardPanel(L, W, t, mats, showCreaseLines));
            const frontWall = addF(root, L, W, L, H, 'front');
            const backWall = addF(root, L, W, L, H, 'back');
            const leftWall = addF(root, L, W, H, W, 'left');
            const rightWall = addF(root, L, W, H, W, 'right');
            const topF_Long = addF(frontWall.mesh, L, H, L, W * 0.5, 'back');
            const topB_Long = addF(backWall.mesh, L, H, L, W * 0.5, 'back');
            const topL_Short = addF(leftWall.mesh, H, W, W * 0.5, H, 'back');
            const topR_Short = addF(rightWall.mesh, H, W, W * 0.5, H, 'back');
            const botF_Long = addF(frontWall.mesh, L, H, L, W * 0.5, 'front');
            const botB_Long = addF(backWall.mesh, L, H, L, W * 0.5, 'front');
            const botL_Short = addF(leftWall.mesh, H, W, W * 0.5, H, 'front');
            const botR_Short = addF(rightWall.mesh, H, W, W * 0.5, H, 'front');
            flatW = (dims.l + dims.w) * 2 + 4;
            flatH = dims.h * 2 + dims.w * 2 + 4;
            updateFn = (p) => {
                const pWalls = smoothRange(p, 0.0, 0.5);
                const pFlaps = smoothRange(p, 0.4, 0.95);
                frontWall.setFoldAngle(pWalls * (Math.PI / 2));
                backWall.setFoldAngle(pWalls * (Math.PI / 2));
                leftWall.setFoldAngle(pWalls * (Math.PI / 2));
                rightWall.setFoldAngle(pWalls * (Math.PI / 2));
                topF_Long.setFoldAngle(pFlaps * (Math.PI / 2));
                topB_Long.setFoldAngle(pFlaps * (Math.PI / 2));
                topL_Short.setFoldAngle(pFlaps * (Math.PI / 2));
                topR_Short.setFoldAngle(pFlaps * (Math.PI / 2));
                botF_Long.setFoldAngle(pFlaps * (Math.PI / 2));
                botB_Long.setFoldAngle(pFlaps * (Math.PI / 2));
                botL_Short.setFoldAngle(pFlaps * (Math.PI / 2));
                botR_Short.setFoldAngle(pFlaps * (Math.PI / 2));
                const pStand = smoothRange(p, 0.2, 0.9);
                root.rotation.x = pStand * (Math.PI / 2);
                root.position.y = pStand * (H / 2);
            };
        } else if (modelId === 'tote-bag-karton' || modelId === 'craft-tote-bag' || modelId === 'arc-holes-tote-bag' || modelId === 'rectangle-gift-bag') {
            root.add(makeCardboardPanel(L, W, t, mats, showCreaseLines));
            const frontWall = addF(root, L, W, L, H, 'front');
            const backWall = addF(root, L, W, L, H, 'back');
            const leftWall = addF(root, L, W, H, W, 'left');
            const rightWall = addF(root, L, W, H, W, 'right');
            const lidFront = addF(frontWall.mesh, L, H, L, W * 0.45, 'back');
            const lidBack = addF(backWall.mesh, L, H, L, W * 0.45, 'back');
            const handleL = addF(leftWall.mesh, H, W, H * 0.8, W * 0.6, 'back');
            const handleR = addF(rightWall.mesh, H, W, H * 0.8, W * 0.6, 'back');
            flatW = dims.l + dims.w * 2 + dims.h * 2 + 4;
            flatH = dims.h + dims.w * 2 + 4;
            updateFn = (p) => {
                const pWalls = smoothRange(p, 0.0, 0.45);
                const pLid = smoothRange(p, 0.3, 0.75);
                const pHandle = smoothRange(p, 0.6, 1.0);
                frontWall.setFoldAngle(pWalls * (Math.PI / 2));
                backWall.setFoldAngle(pWalls * (Math.PI / 2));
                leftWall.setFoldAngle(pWalls * (Math.PI / 2));
                rightWall.setFoldAngle(pWalls * (Math.PI / 2));
                lidFront.setFoldAngle(pLid * (Math.PI / 2));
                lidBack.setFoldAngle(pLid * (Math.PI / 2));
                handleL.setFoldAngle(pHandle * (Math.PI / 2));
                handleR.setFoldAngle(pHandle * (Math.PI / 2));
            };
        } else if (modelId === 'mailer-box') {
            root.add(makeCardboardPanel(L, W, t, mats, showCreaseLines));
            const leftWall = addF(root, L, W, H, W, 'left');
            const rightWall = addF(root, L, W, H, W, 'right');
            const earDepth = Math.min(H * 0.85, W * 0.35);
            const leftEarF = addF(leftWall.mesh, H, W, H * 0.9, earDepth, 'front');
            const leftEarB = addF(leftWall.mesh, H, W, H * 0.9, earDepth, 'back');
            const rightEarF = addF(rightWall.mesh, H, W, H * 0.9, earDepth, 'front');
            const rightEarB = addF(rightWall.mesh, H, W, H * 0.9, earDepth, 'back');
            const frontOuter = addF(root, L, W, L, H, 'front');
            const frontTopStrip = addF(frontOuter.mesh, L, H, L, t * 2.1, 'front');
            const frontInner = addF(frontTopStrip.mesh, L, t * 2.1, L * 0.98, H * 0.94, 'front');
            const backWall = addF(root, L, W, L, H, 'back');
            const topLid = addF(backWall.mesh, L, H, L, W, 'back');
            const tuckFlap = addF(topLid.mesh, L, W, L * 0.95, H * 0.72, 'back');
            const lidWingL = addF(topLid.mesh, L, W, H * 0.72, W * 0.82, 'left');
            const lidWingR = addF(topLid.mesh, L, W, H * 0.72, W * 0.82, 'right');
            flatW = dims.l + dims.h * 4;
            flatH = dims.w * 2 + dims.h * 3;
            updateFn = (p) => {
                const pSide = smoothRange(p, 0.0, 0.45);
                const pEar = smoothRange(p, 0.15, 0.55);
                const pFront = smoothRange(p, 0.25, 0.65);
                const pFrontRoll = smoothRange(p, 0.45, 0.80);
                const pBack = smoothRange(p, 0.08, 0.48);
                const pLid = smoothRange(p, 0.52, 0.90);
                const pTuck = smoothRange(p, 0.72, 1.0);
                leftWall.setFoldAngle(pSide * (Math.PI / 2));
                rightWall.setFoldAngle(pSide * (Math.PI / 2));
                leftEarF.setFoldAngle(pEar * (Math.PI / 2));
                leftEarB.setFoldAngle(pEar * (Math.PI / 2));
                rightEarF.setFoldAngle(pEar * (Math.PI / 2));
                rightEarB.setFoldAngle(pEar * (Math.PI / 2));
                frontOuter.setFoldAngle(pFront * (Math.PI / 2));
                frontTopStrip.setFoldAngle(pFrontRoll * (Math.PI / 2));
                frontInner.setFoldAngle(pFrontRoll * (Math.PI / 2));
                backWall.setFoldAngle(pBack * (Math.PI / 2));
                topLid.setFoldAngle(pLid * (Math.PI / 2));
                tuckFlap.setFoldAngle(pTuck * (Math.PI / 2));
                lidWingL.setFoldAngle(pTuck * (Math.PI / 2));
                lidWingR.setFoldAngle(pTuck * (Math.PI / 2));
            };
        } else if (modelId === 'shoe-box' || modelId === 'tutup-dasar') {
            const baseGroup = new THREE.Group();
            const lidGroup = new THREE.Group();
            root.add(baseGroup, lidGroup);
            const baseH = H * 0.88;
            const lidH = H * 0.52;
            const lidL = L + t * 3.2;
            const lidW = W + t * 3.2;
            baseGroup.add(makeCardboardPanel(L, W, t, mats, showCreaseLines));
            const bF = addF(baseGroup, L, W, L, baseH, 'front');
            const bB = addF(baseGroup, L, W, L, baseH, 'back');
            const bL = addF(baseGroup, L, W, baseH, W, 'left');
            const bR = addF(baseGroup, L, W, baseH, W, 'right');
            lidGroup.add(makeCardboardPanel(lidL, lidW, t, mats, showCreaseLines));
            const lF = addF(lidGroup, lidL, lidW, lidL, lidH, 'front');
            const lB = addF(lidGroup, lidL, lidW, lidL, lidH, 'back');
            const lL = addF(lidGroup, lidL, lidW, lidH, lidW, 'left');
            const lR = addF(lidGroup, lidL, lidW, lidH, lidW, 'right');
            flatW = dims.l * 2 + dims.h * 3 + 4;
            flatH = dims.w + dims.h * 2;
            updateFn = (p) => {
                const pFold = smoothRange(p, 0.0, 0.55);
                const pFlip = smoothRange(p, 0.5, 0.8);
                const pClose = smoothRange(p, 0.75, 1.0);
                bF.setFoldAngle(pFold * (Math.PI / 2));
                bB.setFoldAngle(pFold * (Math.PI / 2));
                bL.setFoldAngle(pFold * (Math.PI / 2));
                bR.setFoldAngle(pFold * (Math.PI / 2));
                lF.setFoldAngle(pFold * (Math.PI / 2));
                lB.setFoldAngle(pFold * (Math.PI / 2));
                lL.setFoldAngle(pFold * (Math.PI / 2));
                lR.setFoldAngle(pFold * (Math.PI / 2));
                const spreadX = (L * 0.74) * (1 - pClose);
                baseGroup.position.x = -spreadX;
                lidGroup.position.x = spreadX;
                lidGroup.rotation.x = pFlip * Math.PI;
                lidGroup.position.y = pFlip * (baseH + 0.35) - pClose * 0.28;
            };
        } else if (modelId === 'snap-lock' || modelId === 'straight-tuck' || modelId === 'reverse-tuck') {
            root.add(makeCardboardPanel(L, H, t, mats, showCreaseLines));
            const panelRight = addF(root, L, H, W, H, 'right');
            const panelFront = addF(panelRight.mesh, W, H, L, H, 'right');
            const panelLeft = addF(root, L, H, W, H, 'left');
            const glueFlap = addF(panelLeft.mesh, W, H, Math.min(0.25, L * 0.2), H * 0.94, 'left');
            const dustH = Math.min(W * 0.6, H * 0.35);
            const topDustL = addF(panelLeft.mesh, W, H, W * 0.92, dustH, 'back');
            const topDustR = addF(panelRight.mesh, W, H, W * 0.92, dustH, 'back');
            const topLid = addF(root, L, H, L, W, 'back');
            const topTuck = addF(topLid.mesh, L, W, L * 0.94, Math.min(0.32, H * 0.25), 'back');
            let botElements = [];
            if (modelId === 'straight-tuck' || modelId === 'reverse-tuck') {
                const botDustL = addF(panelLeft.mesh, W, H, W * 0.92, dustH, 'front');
                const botDustR = addF(panelRight.mesh, W, H, W * 0.92, dustH, 'front');
                const lidParent = modelId === 'straight-tuck' ? root : panelFront.mesh;
                const botLid = addF(lidParent, L, H, L, W, 'front');
                const botTuck = addF(botLid.mesh, L, W, L * 0.94, Math.min(0.32, H * 0.25), 'front');
                botElements = [
                    (p) => botDustL.setFoldAngle(smoothRange(p, 0.45, 0.78) * (Math.PI / 2)),
                    (p) => botDustR.setFoldAngle(smoothRange(p, 0.45, 0.78) * (Math.PI / 2)),
                    (p) => botLid.setFoldAngle(smoothRange(p, 0.62, 0.92) * (Math.PI / 2)),
                    (p) => botTuck.setFoldAngle(smoothRange(p, 0.80, 1.0) * (Math.PI / 2))
                ];
            } else {
                const bBack = addF(root, L, H, L * 0.94, W * 0.68, 'front');
                const bLeft = addF(panelLeft.mesh, W, H, W * 0.92, W * 0.52, 'front');
                const bRight = addF(panelRight.mesh, W, H, W * 0.92, W * 0.52, 'front');
                const bFront = addF(panelFront.mesh, L, H, L * 0.94, W * 0.68, 'front');
                botElements = [
                    (p) => bBack.setFoldAngle(smoothRange(p, 0.42, 0.70) * (Math.PI / 2)),
                    (p) => bLeft.setFoldAngle(smoothRange(p, 0.52, 0.80) * (Math.PI / 2)),
                    (p) => bRight.setFoldAngle(smoothRange(p, 0.56, 0.84) * (Math.PI / 2)),
                    (p) => bFront.setFoldAngle(smoothRange(p, 0.68, 0.96) * (Math.PI / 2))
                ];
            }
            flatW = (dims.l + dims.w) * 2 + 2;
            flatH = dims.h + dims.w * 2 + 4;
            updateFn = (p) => {
                const pTube = smoothRange(p, 0.0, 0.5);
                const pGlue = smoothRange(p, 0.15, 0.55);
                const pDust = smoothRange(p, 0.45, 0.78);
                const pTop = smoothRange(p, 0.62, 0.92);
                const pTuck = smoothRange(p, 0.80, 1.0);
                panelRight.setFoldAngle(pTube * (Math.PI / 2));
                panelFront.setFoldAngle(pTube * (Math.PI / 2));
                panelLeft.setFoldAngle(pTube * (Math.PI / 2));
                glueFlap.setFoldAngle(pGlue * (Math.PI / 2));
                topDustL.setFoldAngle(pDust * (Math.PI / 2));
                topDustR.setFoldAngle(pDust * (Math.PI / 2));
                topLid.setFoldAngle(pTop * (Math.PI / 2));
                topTuck.setFoldAngle(pTuck * (Math.PI / 2));
                botElements.forEach((fn) => fn(p));
                const pStand = smoothRange(p, 0.35, 0.95);
                root.rotation.x = pStand * (Math.PI / 2);
                root.position.y = pStand * (H / 2);
            };
        } else if (modelId === 'ampoule-box' || modelId === 'side-buckle-box') {
            root.add(makeCardboardPanel(L, W, t, mats, showCreaseLines));
            const frontWall = addF(root, L, W, L, H, 'front');
            const backWall = addF(root, L, W, L, H, 'back');
            const leftWall = addF(root, L, W, H, W, 'left');
            const rightWall = addF(root, L, W, H, W, 'right');
            const topLid = addF(backWall.mesh, L, H, L, W, 'back');
            const topTuck = addF(topLid.mesh, L, W, L * 0.94, H * 0.3, 'back');
            const botLid = addF(frontWall.mesh, L, H, L, W, 'front');
            const botTuck = addF(botLid.mesh, L, W, L * 0.94, H * 0.3, 'front');
            flatW = dims.l + dims.h * 2 + 2;
            flatH = dims.w * 2 + dims.h * 2;
            updateFn = (p) => {
                const pWalls = smoothRange(p, 0.0, 0.5);
                const pLid = smoothRange(p, 0.4, 0.9);
                frontWall.setFoldAngle(pWalls * (Math.PI / 2));
                backWall.setFoldAngle(pWalls * (Math.PI / 2));
                leftWall.setFoldAngle(pWalls * (Math.PI / 2));
                rightWall.setFoldAngle(pWalls * (Math.PI / 2));
                topLid.setFoldAngle(pLid * (Math.PI / 2));
                topTuck.setFoldAngle(pLid * (Math.PI / 2));
                botLid.setFoldAngle(pLid * (Math.PI / 2));
                botTuck.setFoldAngle(pLid * (Math.PI / 2));
            };
        } else if (modelId === 'square-cake-box' || modelId === 'window-bread-box' || modelId === 'cake-gift-box' || modelId === 'dus-nasi') {
            root.add(makeCardboardPanel(L, W, t, mats, showCreaseLines));
            const frontWall = addF(root, L, W, L, H, 'front');
            const backWall = addF(root, L, W, L, H, 'back');
            const leftWall = addF(root, L, W, H, W, 'left');
            const rightWall = addF(root, L, W, H, W, 'right');
            const topLid = addF(backWall.mesh, L, H, L, W, 'back');
            const frontFlap = addF(topLid.mesh, L, W, L, H * 0.5, 'back');
            flatW = dims.l + dims.h * 2 + 4;
            flatH = dims.w + dims.h * 2 + 4;
            updateFn = (p) => {
                const pWalls = smoothRange(p, 0.0, 0.5);
                const pLid = smoothRange(p, 0.4, 0.9);
                frontWall.setFoldAngle(pWalls * (Math.PI / 2));
                backWall.setFoldAngle(pWalls * (Math.PI / 2));
                leftWall.setFoldAngle(pWalls * (Math.PI / 2));
                rightWall.setFoldAngle(pWalls * (Math.PI / 2));
                topLid.setFoldAngle(pLid * (Math.PI / 2));
                frontFlap.setFoldAngle(pLid * (Math.PI / 2));
            };
        } else if (modelId === 'flat-adhesive-box' || modelId === 'paper-food-tray' || modelId === 'burger-box' || modelId === 'lunch-box') {
            root.add(makeCardboardPanel(L, W, t, mats, showCreaseLines));
            const frontWall = addF(root, L, W, L, H, 'front');
            const backWall = addF(root, L, W, L, H, 'back');
            const leftWall = addF(root, L, W, H, W, 'left');
            const rightWall = addF(root, L, W, H, W, 'right');
            const topLid = addF(backWall.mesh, L, H, L, W, 'back');
            const lockFlap = addF(topLid.mesh, L, W, L * 0.8, H * 0.4, 'back');
            flatW = dims.l + dims.h * 2 + 4;
            flatH = dims.w + dims.h * 2 + 4;
            updateFn = (p) => {
                const pWalls = smoothRange(p, 0.0, 0.5);
                const pLid = smoothRange(p, 0.4, 0.9);
                frontWall.setFoldAngle(pWalls * (Math.PI / 2));
                backWall.setFoldAngle(pWalls * (Math.PI / 2));
                leftWall.setFoldAngle(pWalls * (Math.PI / 2));
                rightWall.setFoldAngle(pWalls * (Math.PI / 2));
                topLid.setFoldAngle(pLid * (Math.PI / 2));
                lockFlap.setFoldAngle(pLid * (Math.PI / 2));
            };
        } else if (modelId === 'perfume-box' || modelId === 'square-gift-box' || modelId === 'luxury-gift-box' || modelId === 'sleeve-tray') {
            const baseGroup = new THREE.Group();
            const lidGroup = new THREE.Group();
            root.add(baseGroup, lidGroup);
            const baseH = H * 0.85;
            const lidH = H * 0.55;
            const lidL = L + t * 2.5;
            const lidW = W + t * 2.5;
            baseGroup.add(makeCardboardPanel(L, W, t, mats, showCreaseLines));
            const bF = addF(baseGroup, L, W, L, baseH, 'front');
            const bB = addF(baseGroup, L, W, L, baseH, 'back');
            const bL = addF(baseGroup, L, W, baseH, W, 'left');
            const bR = addF(baseGroup, L, W, baseH, W, 'right');
            lidGroup.add(makeCardboardPanel(lidL, lidW, t, mats, showCreaseLines));
            const lF = addF(lidGroup, lidL, lidW, lidL, lidH, 'front');
            const lB = addF(lidGroup, lidL, lidW, lidL, lidH, 'back');
            const lL = addF(lidGroup, lidL, lidW, lidH, lidW, 'left');
            const lR = addF(lidGroup, lidL, lidW, lidH, lidW, 'right');
            flatW = dims.l * 2 + dims.h * 3 + 4;
            flatH = dims.w + dims.h * 2;
            updateFn = (p) => {
                const pFold = smoothRange(p, 0.0, 0.55);
                const pFlip = smoothRange(p, 0.5, 0.8);
                const pClose = smoothRange(p, 0.75, 1.0);
                bF.setFoldAngle(pFold * (Math.PI / 2));
                bB.setFoldAngle(pFold * (Math.PI / 2));
                bL.setFoldAngle(pFold * (Math.PI / 2));
                bR.setFoldAngle(pFold * (Math.PI / 2));
                lF.setFoldAngle(pFold * (Math.PI / 2));
                lB.setFoldAngle(pFold * (Math.PI / 2));
                lL.setFoldAngle(pFold * (Math.PI / 2));
                lR.setFoldAngle(pFold * (Math.PI / 2));
                const spreadX = (L * 0.74) * (1 - pClose);
                baseGroup.position.x = -spreadX;
                lidGroup.position.x = spreadX;
                lidGroup.rotation.x = pFlip * Math.PI;
                lidGroup.position.y = pFlip * (baseH + 0.35) - pClose * 0.28;
            };
        } else {
            root.add(makeCardboardPanel(L, W, t, mats, showCreaseLines));
            const frontWall = addF(root, L, W, L, H, 'front');
            const backWall = addF(root, L, W, L, H, 'back');
            const leftWall = addF(root, L, W, H, W, 'left');
            const rightWall = addF(root, L, W, H, W, 'right');
            updateFn = (p) => {
                const pWalls = smoothRange(p, 0.0, 0.5);
                frontWall.setFoldAngle(pWalls * (Math.PI / 2));
                backWall.setFoldAngle(pWalls * (Math.PI / 2));
                leftWall.setFoldAngle(pWalls * (Math.PI / 2));
                rightWall.setFoldAngle(pWalls * (Math.PI / 2));
            };
        }

        activeAssembly = {
            root,
            updateFold: updateFn,
            flatW: Math.round(flatW),
            flatH: Math.round(flatH),
            dims: { l: L, w: W, h: H }
        };
        scene.add(root);
        activeAssembly.updateFold(fold);

        const targetY = H / 2;
        const deltaY = targetY - controls.target.y;
        controls.target.y = targetY;
        camera.position.y += deltaY;
        controls.update();

        return activeAssembly;
    }

    function setFold(fold) {
        if (activeAssembly) activeAssembly.updateFold(fold);
    }

    function setCreaseVisible(visible) {
        if (!activeAssembly) return;
        activeAssembly.root.traverse((obj) => {
            if (obj.name === 'panel-edge') obj.visible = visible;
        });
    }

    function resetCamera() {
        if (!activeAssembly) return;
        const centerY = activeAssembly.dims.h / 2;
        camera.position.set(defaultCam[0], centerY + (defaultCam[1] - 0.2), defaultCam[2]);
        controls.target.set(0, centerY, 0);
        controls.update();
    }

    function captureSnapshot() {
        controls.update();
        renderer.render(scene, camera);
        return renderer.domElement.toDataURL('image/png');
    }

    function handleResize() {
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (w === 0 || h === 0) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    }

    window.addEventListener('resize', handleResize);

    return {
        buildBox,
        setFold,
        setCreaseVisible,
        resetCamera,
        captureSnapshot,
        renderFrame() {
            controls.update();
            renderer.render(scene, camera);
        }
    };
}