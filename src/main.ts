import QRCode from 'qrcode';

const githubUrl = 'https://github.com/Danilo3190';
const qrcodeEl = document.getElementById('qrcode');
const form = document.getElementById('form') as HTMLFormElement | null;
const input = document.getElementById('url') as HTMLInputElement | null;

function renderQr(text: string) {
  if (!qrcodeEl) return;
  qrcodeEl.innerHTML = '';
  QRCode.toCanvas(text, { width: 256, margin: 2 })
    .then((canvas) => {
      qrcodeEl.appendChild(canvas);
    })
    .catch((error) => {
      qrcodeEl.textContent = 'Erro ao gerar QR Code';
      console.error(error);
    });
}

renderQr(githubUrl);

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = input?.value.trim();
  if (value) renderQr(value);
});
