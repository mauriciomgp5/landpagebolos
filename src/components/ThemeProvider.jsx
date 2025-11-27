import { useEffect } from 'react';
import { useData } from '../context/DataContext';

function hexToHSL(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return { h: h * 360, s: s * 100, l: l * 100 };
}

function generateColorShades(hex) {
  const { h, s } = hexToHSL(hex);
  return {
    50: `hsl(${h}, ${s}%, 97%)`,
    100: `hsl(${h}, ${s}%, 94%)`,
    200: `hsl(${h}, ${s}%, 86%)`,
    300: `hsl(${h}, ${s}%, 74%)`,
    400: `hsl(${h}, ${s}%, 60%)`,
    500: `hsl(${h}, ${s}%, 50%)`,
    600: `hsl(${h}, ${s}%, 42%)`,
    700: `hsl(${h}, ${s}%, 35%)`,
    800: `hsl(${h}, ${s}%, 28%)`,
    900: `hsl(${h}, ${s}%, 22%)`,
  };
}

export default function ThemeProvider({ children }) {
  const { data } = useData();

  useEffect(() => {
    const root = document.documentElement;

    if (data.theme) {
      ['primary', 'secondary', 'accent'].forEach((colorName) => {
        const colorKey = `${colorName}Color`;
        if (data.theme[colorKey]) {
          const shades = generateColorShades(data.theme[colorKey]);
          Object.entries(shades).forEach(([shade, value]) => {
            root.style.setProperty(`--${colorName}-${shade}`, value);
          });
        }
      });
    }
  }, [data.theme]);

  return children;
}
