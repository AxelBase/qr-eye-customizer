// src/lib/qrGenerator.js  ← FIXED: Clone for download to avoid visible resize
import QRCodeStyling from 'qr-code-styling';

// Session-based counter (starts at 1)
function getNextCounter() {
  let count = parseInt(sessionStorage.getItem('axelQrCounter') || '0', 10);
  count += 1;
  sessionStorage.setItem('axelQrCounter', count.toString());
  return count;
}

export function createQR(text, size = 600, fgColor = '#000000', bgColor = '#ffffff') {
  return new QRCodeStyling({
    data: text,
    width: size,
    height: size,
    type: 'canvas',
    dotsOptions: { type: 'dots', color: fgColor },
    cornersSquareOptions: { type: 'dot', color: fgColor },
    cornersDotOptions: { type: 'dot', color: fgColor },
    backgroundOptions: { color: bgColor },
    qrOptions: { errorCorrectionLevel: 'H' },
    imageOptions: {
      hideBackgroundDots: true,
      imageSize: 0.4,
      margin: 20  // Prevents any corner cutoff
    }
  });
}

export function appendQR(qrCode, containerId) {
  const el = document.getElementById(containerId);
  if (!el) throw new Error(`#${containerId} not found`);
  qrCode.append(el);
}

export function downloadQR(qrCode, res = 1080) {
  if (!qrCode) return;

  // Clone the QR instance to avoid resizing the visible one
  const clone = new QRCodeStyling(qrCode._options);
  clone.update({ width: res, height: res });

  const counter = getNextCounter();
  const filename = `AxelBase – Eye-Style QR Code ${counter}`;

  clone.download({ name: filename, extension: 'png' });
}

export function checkContrast(fg, bg) {
  const lum = hex => {
    const [r, g, b] = [1,3,5].map(i => parseInt(hex.slice(i, i+2), 16));
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  };
  return Math.abs(lum(fg) - lum(bg)) < 0.5;
}