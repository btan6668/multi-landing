const links = window.CARIDUIT_LINKS || {};

for (const button of document.querySelectorAll('[data-link]')) {
  const address = links[button.dataset.link];
  if (typeof address !== 'string' || !address.trim()) continue;

  try {
    const url = new URL(address);
    if (url.protocol === 'https:' || url.protocol === 'http:') {
      button.href = url.href;
    }
  } catch {
    // Keep the existing placeholder for incomplete addresses.
  }
}

const heading = document.querySelector('[data-folder-name]');
if (heading) {
  const parts = location.pathname.split('/').filter(Boolean);
  if (parts.at(-1)?.toLowerCase() === 'index.html') parts.pop();
  const folder = parts.at(-1);
  if (folder && folder !== '_template') {
    let label = folder;
    try { label = decodeURIComponent(folder); } catch { /* Use the URL segment as given. */ }
    heading.textContent = label.replace(/[-_]+/g, ' ').toUpperCase();
    document.title = heading.textContent + ' | CARIDUIT8';
  }
}

const registration = document.querySelector('[data-link="website"]');
if (registration && registration.getAttribute('href') !== '#link-notice') {
  const guide = document.createElement('dialog');
  guide.className = 'browser-guide';
  guide.setAttribute('aria-labelledby', 'guide-title');
  guide.innerHTML = `
    <div class="guide-header">
      <h2 id="guide-title">Buka dalam pelayar</h2>
      <form method="dialog"><button class="guide-close" aria-label="Tutup" autofocus>×</button></form>
    </div>
    <p>Jika TikTok tak dapat buka pautan, ikut dua langkah ini.</p>
    <ol class="guide-steps">
      <li>
        <div class="guide-demo guide-bar" aria-hidden="true"><span>‹</span><strong>Web Browser</strong><b>⋯</b></div>
        <span>Tekan <strong>⋯</strong> di penjuru kanan atas.</span>
      </li>
      <li>
        <div class="guide-demo guide-menu" aria-hidden="true"><span>↗</span> Open in browser</div>
        <span>Pilih <strong>Open in browser</strong>.</span>
      </li>
    </ol>
    <div class="guide-actions">
      <a class="guide-continue">Teruskan</a>
      <button type="button" class="guide-copy">Salin pautan</button>
    </div>
    <p class="guide-status" role="status"></p>
    <input class="guide-address" aria-label="Pautan pendaftaran" readonly hidden>
  `;
  document.body.append(guide);

  const next = guide.querySelector('.guide-continue');
  const copy = guide.querySelector('.guide-copy');
  const status = guide.querySelector('.guide-status');
  const address = guide.querySelector('.guide-address');
  next.href = registration.href;
  address.value = registration.href;

  registration.addEventListener('click', event => {
    if (typeof guide.showModal !== 'function') return;
    event.preventDefault();
    address.hidden = true;
    status.textContent = '';
    guide.showModal();
  });

  next.addEventListener('click', () => guide.close());
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address.value);
      address.hidden = true;
      status.textContent = 'Pautan disalin. Tampal dalam Chrome atau Safari.';
    } catch {
      address.hidden = false;
      address.select();
      status.textContent = 'Salin pautan ini dan tampal dalam Chrome atau Safari.';
    }
  });
}

