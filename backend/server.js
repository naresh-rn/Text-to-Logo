const express = require('express');
const cors = require('cors');
const sharp = require('sharp');

const app = express();
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

app.post('/api/generate-png', async (req, res) => {
  try {
    const {
      text = 'Type',
      mode = 'gradient',
      color1 = '#3B82F6',
      color2 = '#1E40AF',
      fontColor = '#FFFFFF',
      radius = 12,
      fontSize = 160
    } = req.body;

    let svgContent;
    if (mode === 'solid') {
      svgContent = `
        <svg width="1024" height="1024" xmlns="http://www.w3.org/2000/svg">
          <rect width="1024" height="1024" rx="${radius * 8}" fill="${color1}"/>
          <text x="512" y="580" font-family="Arial Black, sans-serif" font-size="${fontSize}" 
                font-weight="700" fill="${fontColor}" text-anchor="middle" dominant-baseline="middle">
            ${text}
          </text>
        </svg>`;
    } else {
      svgContent = `
        <svg width="1024" height="1024" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${color1}"/>
              <stop offset="100%" stop-color="${color2}"/>
            </linearGradient>
          </defs>
          <rect width="1024" height="1024" rx="${radius * 8}" fill="url(#grad)"/>
          <text x="512" y="580" font-family="Arial Black, sans-serif" font-size="${fontSize}" 
                font-weight="700" fill="${fontColor}" text-anchor="middle" dominant-baseline="middle">
            ${text}
          </text>
        </svg>`;
    }

    const svg = Buffer.from(svgContent);
    const png = await sharp(svg).png().toBuffer();

    res.set({
      'Content-Type': 'image/png',
      'Content-Disposition': `attachment; filename="${text.toLowerCase()}-logo.png"`
    });
    res.send(png);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/test', (req, res) => res.json({ message: 'Backend OK' }));
app.listen(5000, () => console.log('🚀 Backend: http://localhost:5000'));
