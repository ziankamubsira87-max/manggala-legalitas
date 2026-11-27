'use strict';

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (toggle && nav) {
  const closeMenu = () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Buka menu');
  };
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Tutup menu' : 'Buka menu');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
}

const form = document.querySelector('#consultForm');
if (form) {
  const params = new URLSearchParams(window.location.search);
  if (params.get('topik') && form.elements.pesan) {
    form.elements.pesan.value = `Saya ingin konsultasi mengenai ${params.get('topik')}. Mohon informasi tahapan dan persyaratan awal.`;
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = `Halo MANGGALA LEGALITAS, saya ${data.get('nama')}. Jenis usaha/konsultasi: ${data.get('usaha')}. Kebutuhan konsultasi: ${data.get('pesan')}`;
    const url = `https://wa.me/6285287835130?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

// Remove the near-white matte from the existing brand logo at runtime.
// The original logo artwork and source file remain unchanged.
(function makeBrandLogoBackgroundTransparent() {
  const processLogo = img => {
    if (img.dataset.transparentProcessed || !img.complete || !img.naturalWidth) return;
    img.dataset.transparentProcessed = '1';
    try {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0);
      const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = frame.data;
      for (let p = 0; p < pixels.length; p += 4) {
        const r = pixels[p], g = pixels[p + 1], b = pixels[p + 2];
        const min = Math.min(r, g, b);
        if (min >= 246) pixels[p + 3] = 0;
        else if (min >= 232 && Math.max(r, g, b) - min <= 18) {
          pixels[p + 3] = Math.round(pixels[p + 3] * (246 - min) / 14);
        }
      }
      ctx.putImageData(frame, 0, 0);
      img.src = canvas.toDataURL('image/png');
    } catch (error) {
      img.dataset.transparentProcessed = 'error';
      console.warn('Logo transparency could not be applied:', error);
    }
  };
  const scan = () => document.querySelectorAll('img.brand-logo, img[src*="brand-logo"]').forEach(img => {
    if (img.complete) processLogo(img);
    else img.addEventListener('load', () => processLogo(img), { once: true });
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan, { once: true });
  else scan();
})();
