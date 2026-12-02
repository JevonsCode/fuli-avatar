import {fill, mix, stroke} from './util.js';

// Screen-left hand, with the wrist at the origin and the thumb toward the face.
// Each gesture has one continuous silhouette, including the wrist inside the cuff.
const HAND_DRAWINGS = {
  wave: {
    edge: 'M-4.8 4C-5.2-.3-7.6-1.8-10-5.8C-11.5-8.4-12.8-13-14.7-19.6C-15.5-22.6-12.7-23.6-11.5-20.8L-8.4-13.9L-10.6-25.3C-11.2-28.7-7.8-29.6-6.9-26.4L-4.3-16.8L-5.1-29.7C-5.3-33.2-1.5-33.6-1.1-30.1L.1-17.4' +
      'L1.6-27.8C2.1-31 5.6-30.5 5.4-27.2L4.7-15.7C4.5-12.6 5.7-12.1 7.5-14.8L9.3-17.4C11.4-20.3 14.3-18.3 12.9-15.4L8.6-6.5C7.2-3.4 4.7-1.8 4.6 1.4L4.5 4Z',
    folds: ['M7.3-12.6C3.8-11 2.5-8.4 2.8-6', 'M-7.4-12.8Q-5.2-11.1-2.7-11.3'],
  },
  point: {
    edge: 'M-4.8 4C-4.7.1-7.5-1.2-9.6-4.5C-11.4-7.3-12-12.3-11.4-15.3C-11-17.6-8.8-18.4-7.2-16.8C-7.4-20.2-4.3-21.2-2.2-18.9C-2.5-22 .7-22.8 2.4-20.4L2.3-29.8C2.1-34.2 5.9-35.6 6.7-31.1C7.4-26.9 7.5-20.8 7.2-15.7C10-16.2 11.5-14.6 11-12L9.8-6.9C9-3.3 5.4-1.6 5.1 1.3L5 4Z',
    folds: ['M8.6-15.1C5.1-14.1 3.6-11.2.8-10.2C-1-9.6-2.6-10.6-2.1-12.3', 'M-7.6-15.7L-6.6-12M-2.6-18L-1.5-14.2'],
  },
  fist: {
    edge: 'M-5.6 4.5C-5.6.8-7.8-.9-9.9-4C-12.4-7.7-13.2-13.8-11.9-16.1Q-10.4-18.9-7.8-17.9C-7.8-21-5.2-22.4-2.5-20.8C-2-24 1-25 3.3-22.9C4.7-26.1 8-25.9 9.3-22.7L10.2-19C12.3-18.7 13.2-16.3 12.4-13.7L9.9-7.7C8.4-4.1 5.8-2.1 5.3 1.4L5.3 4.5Z',
    folds: ['M9.8-18.9C7.1-19 3.8-16.5 1.9-14.2C.3-12.1 2.1-10.3 4.3-11.5L7.3-13.2', 'M-7.7-16.9L-6.4-13.5M-2.8-19.5L-1.4-16'],
  },
  tuck: {
    edge: 'M-5.4 4C-5.4.5-8.3-1.2-9.5-4.7C-10.7-8.3-10.3-13.7-7.9-16.7C-6.1-18.9-3.8-19.4-1.9-18.5C.1-21.4 3.4-21.1 5.1-18.9C8.4-20 10.4-17.5 9.5-15C11.6-13.9 12-11.4 10.4-9.4L7.9-6.3C5.8-4.1 4.9-.4 4.8 3.7Z',
    folds: ['M8.6-15.8Q4.7-16.3 1.6-13.8Q.4-12.4 2.3-11.2L6.2-11.8', 'M-6.2-15.2Q-5-13.9-3.5-13.6'],
  },
  chin: {
    // The finger pads lie together along the outside of the cheek. The heel of
    // the palm takes the weight and the thumb turns under the jaw.
    edge: 'M-5.4 4.6C-5.2.4-7.9-2.8-9.3-6.9C-10.9-11.7-11-17.7-10.1-22.9L-9.4-27.3C-9-29.8-6.5-30.1-5.9-27.7L-5.9-26.7L-5.3-31.3C-4.8-34.6-1.8-34.3-1.7-31.3L-1.9-29.2C-.8-32 2-31.5 2.2-28.8L2.5-18.9C2.7-16 3.8-15.2 5.7-16L10.3-18C13-19.2 14.7-16.7 12-14.6L7.8-10.8C5.6-8.7 4.8-5.8 4.6-2.3L4.4 4.5Z',
    folds: ['M-5.9-26.7L-6.4-20.1M-1.9-29.2L-2.2-21.7', 'M8.2-14.2Q4.7-12.5 3.8-9.5'],
  },
  brace: {
    edge: 'M-4.8 4C-4.5.6-6-1.6-8-4.3L-12.4-10.8C-13.7-13.2-11.6-15.1-9.5-13.4L-5.2-9.9Q-4.8-13.2-6-20.4C-6.6-23.7-3.5-24.5-2.6-21.8L-1.9-25.1C-1.4-28 1.5-27.9 1.9-24.8C3.3-26.9 5.7-26.1 5.6-23.4L5.2-18.4C7.4-20.9 9.2-19.9 8.5-17.1L6.6-8.7C5.7-5.1 4.3-1.5 4.8 3.8Z',
    folds: ['M1.5-23.3L1-19.9', 'M-5.7-9.8Q-2.8-8.3-1.5-6'],
  },
  type: {
    edge: 'M-4.5 4C-4.4.6-6.6-2.6-7.1-6.8C-7.7-10.6-6.4-14.1-4.5-17L-1.9-20.9C-.6-22.7 1.9-22.1 1.9-19.8C3.1-22.4 5.8-21.9 6.2-19.5L7.7-13.2C8.1-11.6 6-10.8 5.1-12.3L3.5-15.3L3.2-10.7C5.6-12.6 8.1-11.6 7.3-9.3C6.1-5.3 3.8-3.1 4.4.4L4.9 4Z',
    folds: ['M1.9-19.6L.3-16.7', 'M3.4-10.6Q1.9-9.3 1.5-7.5'],
  },
};

function drawnHand(kind, skin, detail) {
  const {edge, folds} = HAND_DRAWINGS[kind];
  const nearFace = kind === 'chin';
  const contact = nearFace ? fill(edge, skin.shade, ' stroke-width="1.4" stroke-linejoin="round" stroke="' + skin.shade + '"') : '';
  return contact + fill(edge, nearFace ? mix(skin.base, skin.shade, .22) : skin.base) + (detail
    ? folds.map(d => stroke(d, skin.shade, 1.35)).join('')
    : '');
}

function handWithMug(skin, detail, p, cyber, prefix) {
  const cup = cyber ? '#40526D' : '#B66749';
  const glaze = cyber ? p.neon : '#ECAC86';
  const steam = mix(p.shirt, '#A9B5C3', .84);
  const wisp = (d, delay) => `<g${prefix ? ` class="${prefix}-a1" style="animation-delay:${delay}s"` : ''}>${stroke(d, steam, 2.2)}</g>`;
  const wisps = detail ? `<g opacity=".65"${prefix ? ` class="${prefix}-steam"` : ''}>${wisp('M24-30C20-35 27-38 24-43', 0)}</g>` : '';
  // Fingers curl through the handle. Its upper arch remains visible above the
  // knuckles, and the thumb overlaps the handle joint on the near wall.
  return wisps +
    fill('M-5 4C-6-1-7-5.7-5.3-10.5Q-3.8-15.3 1.9-16.1L8.8-15.6L10-6.6L4.8 3.9Z', skin.shade) +
    '<g data-prop="cup">' +
    stroke('M9-19.5C1-23.2-7.2-21.5-7.8-14.1C-8.3-7.5-1.1-3.7 8.3-4.7', cup, 4.3) +
    fill('M6.8-23H38L36.6-2.7Q36.1 3.2 30 4.1Q22.5 5.4 14.9 4.1Q9 3.3 8.6-2.3Z', cup) +
    (detail ? stroke('M32.5-13.5L32-4.6Q31.8-1.4 28.2-.8', glaze, 1.9) : '') +
    `<ellipse cx="22.4" cy="-23" rx="15.6" ry="3.6" fill="${glaze}"/><ellipse cx="22.4" cy="-22.8" rx="12.7" ry="1.9" fill="#5D3B30"/>` + '</g>' +
    fill('M-4.9 4.4C-5 .6-6.6-1.5-7.6-5.3C-8.3-8.3-8.2-12.2-6.1-14.1Q-4.6-15.4-2.6-14.8Q-1.2-17 1.4-16.5L9.1-15.1C12.3-14.3 11.7-11.6 8.9-11.5L4.4-11.7C3.3-10.1 4.7-9.3 6.2-9.5L7.2-9.6C9.3-9.5 9.7-7.6 7.8-6.5L4.6-5C4.1-2.3 5 .5 4.5 4.1Z', skin.base) +
    (detail ? stroke('M-5.4-11.4Q-4.2-10.1-2.1-10.2M-.5-6.9Q1.6-5.7 4.7-6.5', skin.shade, 1.1) : '');
}

export function handMarkup(kind, skin, detail, palette, cyber, animationPrefix) {
  if (kind === 'coffee') return handWithMug(skin, detail, palette, cyber, animationPrefix);
  return drawnHand(kind, skin, detail);
}
