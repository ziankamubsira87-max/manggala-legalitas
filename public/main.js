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