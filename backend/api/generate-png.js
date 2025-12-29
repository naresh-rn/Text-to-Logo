import { createCanvas, registerFont } from 'canvas';
import path from 'path';

export const generatePNG = (req, res) => {
  const { text, mode, color1, color2, fontColor, size, radius, angle } = req.body;

  const SIZE = 1024;
  const canvas = createCanvas(SIZE, SIZE);
  const ctx = canvas.getContext('2d');

  // ✅ Register Bold Poppins font
  const FONT_PATH = path.join(__dirname, 'fonts/Poppins-Bold.ttf');
  registerFont(FONT_PATH, { family: 'Poppins', weight: 'bold' });

  // Gradient background
  if (mode === 'gradient') {
    const rad = ((angle - 90) * Math.PI) / 180;
    const x1 = SIZE / 2 + Math.cos(rad) * SIZE;
    const y1 = SIZE / 2 + Math.sin(rad) * SIZE;
    const x2 = SIZE / 2 - Math.cos(rad) * SIZE;
    const y2 = SIZE / 2 - Math.sin(rad) * SIZE;

    const gradient = ctx.createLinearGradient(x1, y1, x2, y2);
    gradient.addColorStop(0, color1);
    gradient.addColorStop(1, color2);

    ctx.fillStyle = gradient;
  } else {
    ctx.fillStyle = color1;
  }

  // Rounded rectangle
  const r = radius * 2;
  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.lineTo(SIZE - r, 0);
  ctx.quadraticCurveTo(SIZE, 0, SIZE, r);
  ctx.lineTo(SIZE, SIZE - r);
  ctx.quadraticCurveTo(SIZE, SIZE, SIZE - r, SIZE);
  ctx.lineTo(r, SIZE);
  ctx.quadraticCurveTo(0, SIZE, 0, SIZE - r);
  ctx.lineTo(0, r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.closePath();
  ctx.fill();

  // Text
  ctx.fillStyle = fontColor;
  ctx.font = `${weight} ${size}px Poppins`; // size in px
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, SIZE / 2, SIZE / 2);

  // Send image
  res.setHeader('Content-Type', 'image/png');
  res.send(canvas.toBuffer('image/png'));
};
