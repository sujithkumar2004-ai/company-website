import * as THREE from 'three';

export type ShowcaseMode = 'websites' | 'apps' | 'automation';

function makeCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  return { canvas, ctx };
}

function finalizeTexture(canvas: HTMLCanvasElement) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

export function createHeaderBannerTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(1024, 128);

  const grad = ctx.createLinearGradient(0, 0, 1024, 0);
  grad.addColorStop(0, '#1e40af');
  grad.addColorStop(0.42, '#2563eb');
  grad.addColorStop(0.75, '#38bdf8');
  grad.addColorStop(0.82, '#ffffff');
  grad.addColorStop(1, '#f8fafc');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 128);

  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.font = '700 68px "Space Grotesk", sans-serif';
  ctx.fillText('NEXOVA 3D', 24, 86);

  ctx.fillStyle = '#ffffff';
  ctx.font = '600 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Websites  •  Mobile Apps  •  Automation', 220, 74);

  // Right emblem badge
  ctx.fillStyle = '#1d4ed8';
  ctx.beginPath();
  ctx.roundRect(852, 26, 54, 54, 14);
  ctx.fill();

  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(866, 66);
  ctx.lineTo(866, 40);
  ctx.lineTo(892, 66);
  ctx.lineTo(892, 40);
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.font = '700 24px "Space Grotesk", sans-serif';
  ctx.fillText('NEXOVA', 918, 56);
  ctx.fillStyle = '#2563eb';
  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillText('CHENNAI', 918, 78);

  return finalizeTexture(canvas);
}

export function createMainBackdropTexture(mode: ShowcaseMode): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(1024, 512);

  // Clean bright futuristic studio wall inspired by the reference image
  const bg = ctx.createLinearGradient(0, 0, 1024, 512);
  bg.addColorStop(0, '#f8fafc');
  bg.addColorStop(0.55, '#e0f2fe');
  bg.addColorStop(1, '#bae6fd');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 512);

  // Sweeping cobalt ribbon graphic in the background wall
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(520, 0);
  ctx.bezierCurveTo(640, 180, 760, 40, 1024, 160);
  ctx.lineTo(1024, 512);
  ctx.lineTo(660, 512);
  ctx.bezierCurveTo(690, 320, 500, 220, 520, 0);
  ctx.closePath();
  const rib = ctx.createLinearGradient(520, 0, 1024, 512);
  rib.addColorStop(0, '#2563eb');
  rib.addColorStop(0.6, '#1d4ed8');
  rib.addColorStop(1, '#06b6d4');
  ctx.fillStyle = rib;
  ctx.fill();
  ctx.restore();

  // Subtle architectural grid
  ctx.strokeStyle = 'rgba(37, 99, 235, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 1024; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 0; y < 512; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Left card: visual UI preview
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.roundRect(44, 62, 260, 380, 20);
  ctx.fill();
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#38bdf8';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.fillText(
    mode === 'websites' ? 'WEB STUDIO' : mode === 'apps' ? 'MOBILE APPS' : 'AUTOMATION',
    68,
    108
  );

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 28px "Space Grotesk", sans-serif';
  if (mode === 'websites') {
    ctx.fillText('₹19,999', 68, 152);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 17px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('5-Page Responsive', 68, 184);
    ctx.fillText('WhatsApp + SEO', 68, 210);
  } else if (mode === 'apps') {
    ctx.fillText('iOS & Android', 68, 152);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 17px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('React Native / Flutter', 68, 184);
    ctx.fillText('Realtime Cloud API', 68, 210);
  } else {
    ctx.fillText('24/7 AI Flows', 68, 152);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 17px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('WhatsApp CRM Bots', 68, 184);
    ctx.fillText('Auto Lead Pipelines', 68, 210);
  }

  // Mini bars inside left card
  const barHeights = mode === 'websites' ? [52, 86, 68, 112, 96] : mode === 'apps' ? [70, 95, 115, 84, 124] : [45, 78, 108, 128, 134];
  barHeights.forEach((h, i) => {
    const bx = 68 + i * 42;
    const by = 404 - h;
    const bGrad = ctx.createLinearGradient(bx, by, bx, 404);
    bGrad.addColorStop(0, '#38bdf8');
    bGrad.addColorStop(1, '#2563eb');
    ctx.fillStyle = bGrad;
    ctx.beginPath();
    ctx.roundRect(bx, by, 26, h, 6);
    ctx.fill();
  });

  // Center main framed screen
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(340, 106, 360, 232, 18);
  ctx.fill();
  ctx.strokeStyle = '#1e3a8a';
  ctx.lineWidth = 6;
  ctx.stroke();

  // Play / Interactive circle in center screen (nod to reference image)
  const playGrad = ctx.createLinearGradient(470, 172, 570, 272);
  playGrad.addColorStop(0, '#2563eb');
  playGrad.addColorStop(1, '#06b6d4');
  ctx.strokeStyle = playGrad;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(520, 210, 46, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#2563eb';
  ctx.beginPath();
  ctx.moveTo(508, 188);
  ctx.lineTo(544, 210);
  ctx.lineTo(508, 232);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.font = '700 22px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    mode === 'websites'
      ? 'Interactive 3D Websites'
      : mode === 'apps'
      ? 'Scalable Mobile & Web Apps'
      : 'Smart Business Automation',
    520,
    296
  );
  ctx.fillStyle = '#2563eb';
  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillText('CHENNAI • INDIA', 520, 322);
  ctx.textAlign = 'left';

  // Right status panel on backdrop
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.beginPath();
  ctx.roundRect(744, 96, 236, 316, 18);
  ctx.fill();

  ctx.fillStyle = '#1d4ed8';
  ctx.font = '700 20px "Space Grotesk", sans-serif';
  ctx.fillText('LIVE METRICS', 770, 142);

  const metrics =
    mode === 'websites'
      ? [
          ['Uptime', '99.98%'],
          ['SEO Score', '98 / 100'],
          ['Launch', '7 Days'],
        ]
      : mode === 'apps'
      ? [
          ['Platforms', 'iOS + Web'],
          ['API Latency', '42 ms'],
          ['Crash-Free', '99.9%'],
        ]
      : [
          ['Response', '< 2 sec'],
          ['Leads Auto', '24 / 7'],
          ['Time Saved', '18 hrs/wk'],
        ];

  metrics.forEach(([label, val], idx) => {
    const y = 178 + idx * 72;
    ctx.fillStyle = '#eff6ff';
    ctx.beginPath();
    ctx.roundRect(768, y, 188, 56, 10);
    ctx.fill();
    ctx.fillStyle = '#64748b';
    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(label, 782, y + 22);
    ctx.fillStyle = '#0f172a';
    ctx.font = '700 20px "JetBrains Mono", monospace';
    ctx.fillText(val, 782, y + 46);
  });

  return finalizeTexture(canvas);
}

export function createRightKioskTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(384, 640);

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 384, 640);

  // Bright cobalt header matching the "Resource Library" kiosk in reference image
  const head = ctx.createLinearGradient(0, 0, 384, 96);
  head.addColorStop(0, '#1d4ed8');
  head.addColorStop(1, '#2563eb');
  ctx.fillStyle = head;
  ctx.fillRect(0, 0, 384, 106);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 26px "Space Grotesk", sans-serif';
  ctx.fillText('Starter Package', 26, 52);
  ctx.fillStyle = '#bae6fd';
  ctx.font = '600 17px "JetBrains Mono", monospace';
  ctx.fillText('₹19,999 + ₹2,499/mo', 26, 84);

  const items = [
    { title: '5-Page Responsive Site', sub: 'Mobile-first & fast' },
    { title: 'WhatsApp Integration', sub: 'Instant enquiry flow' },
    { title: 'SEO & Monitoring', sub: '1 hr monthly updates' },
  ];

  items.forEach((item, idx) => {
    const y = 136 + idx * 156;
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(37, 99, 235, 0.14)';
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.roundRect(24, y, 336, 132, 16);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.strokeStyle = '#bfdbfe';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Blue document/module icon
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.roundRect(44, y + 26, 62, 78, 10);
    ctx.fill();

    ctx.fillStyle = '#7dd3fc';
    ctx.fillRect(56, y + 46, 38, 6);
    ctx.fillRect(56, y + 60, 28, 6);
    ctx.fillRect(56, y + 74, 34, 6);

    ctx.fillStyle = '#0f172a';
    ctx.font = '700 20px "Space Grotesk", sans-serif';
    ctx.fillText(item.title, 124, y + 60);
    ctx.fillStyle = '#475569';
    ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(item.sub, 124, y + 90);
  });

  return finalizeTexture(canvas);
}

export function createLeftKioskTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(280, 560);

  const bg = ctx.createLinearGradient(0, 0, 280, 560);
  bg.addColorStop(0, '#ffffff');
  bg.addColorStop(1, '#e0f2fe');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 280, 560);

  // Cyan holographic butterfly / orb accent
  const glow = ctx.createRadialGradient(140, 210, 12, 140, 210, 105);
  glow.addColorStop(0, '#38bdf8');
  glow.addColorStop(0.5, '#2563eb');
  glow.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(140, 210, 105, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(140, 210, 48, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.font = '700 26px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('CHENNAI', 140, 380);
  ctx.fillStyle = '#2563eb';
  ctx.font = '700 20px "JetBrains Mono", monospace';
  ctx.fillText('3D • WEB • AI', 140, 418);

  ctx.fillStyle = '#1e293b';
  ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Built for growth', 140, 466);
  ctx.fillText('Fast local support', 140, 494);

  return finalizeTexture(canvas);
}

export function createFrontMonitorTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(512, 320);

  const bg = ctx.createLinearGradient(0, 0, 512, 320);
  bg.addColorStop(0, '#0f172a');
  bg.addColorStop(0.6, '#1e3a8a');
  bg.addColorStop(1, '#0284c7');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 320);

  // Diagonal white/cyan flare
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(290, 0);
  ctx.lineTo(190, 320);
  ctx.lineTo(0, 320);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.font = '800 32px "Space Grotesk", sans-serif';
  ctx.fillText('LAUNCH', 28, 128);
  ctx.fillStyle = '#2563eb';
  ctx.fillText('IN 7 DAYS', 28, 170);
  ctx.fillStyle = '#475569';
  ctx.font = '600 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('WhatsApp Ready', 28, 214);

  // Glowing play ring on right
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(384, 160, 46, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(372, 138);
  ctx.lineTo(408, 160);
  ctx.lineTo(372, 182);
  ctx.closePath();
  ctx.fill();

  return finalizeTexture(canvas);
}
