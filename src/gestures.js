import {fill, mix, stroke} from './util.js';
import {handMarkup} from './hands.js';

// Poses are authored in the screen-left profile and mirrored for the other side.
// [cycle %, clavicle lift, upper arm, forearm, hand, optional projected reach].
// The three limb headings turn clockwise from vertical up. Child rotations are
// relative to the parent. Projected reach is the elbow-to-wrist distance in SVG units.
const WAVE = [
  [0, 7, -130, -7, -12], [15, 3, -140, -10, -15],
  [34, 17, -105, 6, 11], [45, 17, -103, -5, -21],
  [57, 16, -107, 12, 19], [69, 15, -108, -4, -14],
  [80, 12, -116, 1, 5], [94, 7, -130, -7, -12], [100, 7, -130, -7, -12],
];
const POINT = [
  [0, 7, -137, -4, -3], [21, 7, -137, -4, -3], [31, 4, -145, -8, -7],
  [43, 18, -106, 2, 4], [49, 17, -103, 8, 13], [59, 15, -111, 6, 9],
  [73, 15, -111, 6, 9], [94, 7, -137, -4, -3], [100, 7, -137, -4, -3],
];
const CHEER = [
  [0, 5, -142, 11, 12], [17, 2, -151, 12, 15], [35, 23, -78, 2, -4],
  [43, 21, -77, -3, -7], [54, 19, -83, 1, -1], [65, 19, -83, 1, -1],
  [85, 6, -136, 11, 12], [100, 5, -142, 11, 12],
];
const TUCK = [
  [0, 3, -148, 64, 46], [18, 6, -151, 54, 38], [39, -3, -159, 77, 59],
  [53, -1, -156, 74, 57], [68, -1, -156, 74, 57], [92, 3, -148, 64, 46], [100, 3, -148, 64, 46],
];
const THINK = [
  [0, 5, -172, 15, -7], [29, 5, -172, 15, -7],
  [57, 8, -170, 16, -10], [75, 8, -170, 16, -10], [100, 5, -172, 15, -7],
];
const BRACE = [
  [0, -2, 164, 95, 100], [29, -2, 164, 95, 100],
  [57, -1, 166, 96, 103], [75, -1, 166, 96, 103], [100, -2, 164, 95, 100],
];
const TYPE = [
  [0, 1, -136, 77, 84], [13, 2, -138, 67, 69], [23, 1, -136, 82, 91],
  [35, 1, -136, 76, 79], [48, 2, -138, 70, 72], [59, 1, -136, 81, 89],
  [75, 1, -136, 77, 84], [100, 1, -136, 77, 84],
];
// Lengths are projected onto the bust. The typing forearm points into the screen.
const arm = (side, hand, upper, fore, poses, phase = 0) => ({side, hand, upper, fore, poses, phase});
const radians = degrees => degrees * Math.PI / 180;
const heading = (dx, dy) => Math.atan2(dx, -dy) * 180 / Math.PI;
const twoDecimals = value => Math.round(value * 100) / 100;

// The elbow stays by the ribs. At chest height the forearm points towards the
// viewer, so its projection is shorter. Tip the mug only after its rim meets
// the lips. In hand coordinates that point is (30, -23).
function coffeeArm() {
  const upper = 34, fore = 54;
  const beats = [
    // time, clavicle, upper arm, near edge of rim (portrait x/y), mug tilt
    [0,   1, -158, 150, 190,  0], [22, 1, -158, 150, 190,  0],
    [47,  6, -150, 131, 154,  2], [56, 7, -150, 131, 154, 14],
    [65,  7, -150, 131, 154, 14], [73, 6, -151, 132, 155,  2],
    [92,  1, -158, 150, 190,  0], [100, 1, -158, 150, 190, 0],
  ];
  const poses = beats.map(([time, clavicle, shoulder, rimX, rimY, roll]) => {
    const a = radians(clavicle), b = radians(shoulder), d = radians(roll);
    const elbowX = 111 - 27 * Math.cos(a) - 11 * Math.sin(a) + upper * Math.sin(b);
    const elbowY = 192 - 27 * Math.sin(a) + 11 * Math.cos(a) - upper * Math.cos(b);
    const dx = 256 - rimX - 30 * Math.cos(d) - 23 * Math.sin(d) - elbowX;
    const dy = rimY - 30 * Math.sin(d) + 23 * Math.cos(d) - elbowY;
    return [time, clavicle, shoulder, heading(dx, dy), roll, Math.hypot(dx, dy)].map(twoDecimals);
  });
  return arm('right', 'coffee', upper, fore, poses);
}

const GESTURES = {
  help: {seconds: 3.5, arms: [arm('left', 'wave', 41, 49, WAVE)]},
  idea: {seconds: 3.6, arms: [arm('right', 'point', 42, 51, POINT)]},
  celebrate: {seconds: 2.65, arms: [arm('left', 'fist', 42, 49, CHEER), arm('right', 'tuck', 39, 41, TUCK)]},
  thinking: {seconds: 4.8, arms: [arm('left', 'brace', 32, 59, BRACE), arm('right', 'chin', 38, 61, THINK)]},
  working: {seconds: 1.65, arms: [arm('left', 'type', 40, 26, TYPE), arm('right', 'type', 38, 28, TYPE, .42)]},
  coffee: {seconds: 6.7, arms: [coffeeArm()]},
};

export function gestureFor(activity, rest) {
  return GESTURES[activity === 'resting' ? rest : activity];
}

const JOINTS = ['clavicle', 'shoulder', 'elbow', 'wrist'];
const jointAngles = ([, clavicle, upper, fore, hand]) => [clavicle, upper - clavicle, fore - upper, hand - fore].map(twoDecimals);

export function gestureStyle(gesture, uid, duration, delay) {
  let css = '';
  for (const {side, poses, phase, fore} of gesture.arms) {
    const angles = poses.map(jointAngles);
    const track = (part, transform) => {
      const name = `fa-${uid}-${side}-${part}`;
      const keys = poses.map((pose, i) => `${pose[0]}%{transform:${transform(pose, i)}}`).join('');
      const start = Math.round((delay + phase * duration) * 1000) / 1000;
      return `@keyframes ${name}{${keys}}.${name}{transform-origin:0 0;animation:${name} ${duration}s ease-in-out ${start}s infinite}`;
    };
    for (const [j, joint] of JOINTS.entries()) css += track(joint, (_, i) => `rotate(${angles[i][j]}deg)`);
    if (poses[0][5] !== undefined) {
      css += track('sleeve', pose => `scaleY(${pose[5] / fore})`);
      css += track('reach', pose => `translateY(${-pose[5]}px)`);
    }
  }
  return css;
}

function upperSleeve(length, p, detail, outfit, crossesChest) {
  const end = -length;
  const edge = `M-19 10C-18 1-14-3-12-11C-10-19-11 ${end + 10}-9.5 ${end + 3}Q-8 ${end - 8} .5 ${end - 8}Q9 ${end - 7} 9.5 ${end + 1}C11 ${end + 12} 15-14 13.5-4C13 4 9 10 2 14Q-7 18-19 10Z`;
  let art = fill(edge, crossesChest ? mix(p.shirt, '#4C4854', .055) : p.shirt);
  if (outfit === 9) art += stroke(`M-10 ${end + 12}Q0 ${end + 9} 10 ${end + 12}`, p.accent, 4.5);
  if (outfit === 10 && detail) art += stroke('M-9-6Q-8-13-7-17', p.neon, 2);
  return art;
}

function lowerSleeve(length, p, skin, detail, outfit, hand) {
  const end = -length;
  const raised = ['wave', 'point', 'fist'].includes(hand);
  const tone = mix(p.shirt, '#384050', raised ? .025 : .075);
  const seam = mix(p.shirt, '#303746', .28);
  const cuff = outfit === 10 ? mix(p.shirt, p.neon, .36) : mix(p.shirt, '#535368', .22);
  const edge = `M-10 1C-12.4-9-9.4 ${end + 14}-7.1 ${end + 5}Q0 ${end + 2} 7.1 ${end + 5}C7 ${end + 15} 11.2-13 10 0Q8.7 9 1.3 10C-4 11-9 7-10 1Z`;
  let sleeve = fill(edge, tone);
  if (detail) {
    const folds = stroke('M8.2-7.6Q5.9-5.4 3.5-5.6M8.5-3.4L6.5-2.2', seam, 1.15, ' opacity=".7"');
    sleeve += raised ? folds : `<g transform="scale(-1 1)">${folds}</g>`;
  }
  if (outfit === 9) sleeve += stroke(`M-8 ${end + 16}Q0 ${end + 14} 8 ${end + 16}`, p.accent, 4);
  return sleeve +
    fill(`M-5.6 ${end + 9}L-5 ${end - 1}Q0 ${end - 8} 5 ${end - 1}L5.6 ${end + 9}Z`, skin.base) +
    fill(`M-7.6 ${end + 9}Q-.4 ${end + 6.2} 7.6 ${end + 8.4}L7.2 ${end + 3.7}Q-1 ${end + 1.6} -7.2 ${end + 4.6}Z`, cuff);
}

export function gestureLayers(gesture, {uid, animated, lod, p, skin, outfit, cyber}) {
  let back = '', onChest = '', front = '';
  for (const {side, hand, poses, upper, fore} of gesture.arms) {
    const neutral = jointAngles(poses[0]);
    const detail = lod < 2;
    const joint = (i, art) => {
      const name = JOINTS[i];
      const cls = animated ? ` class="fa-${uid}-joint fa-${uid}-${side}-${name}"` : '';
      return `<g data-joint="${name}" transform="rotate(${neutral[i]})"${cls}>${art}</g>`;
    };
    const offset = (x, y, art) => `<g transform="translate(${x} ${y})">${art}</g>`;
    const wrap = (part, art) => `<g data-part="${part}" data-side="${side}"${side === 'right' ? ' transform="translate(256 0) scale(-1 1)"' : ''}>${offset(111, 192, art)}</g>`;
    const clavicle = fill('M3-5C-5-6-15-7-26-3C-34 0-39 7-38 14C-36 22-26 26-17 24L1 20Z', p.shirt);
    // Both paint layers use the same parent transforms. The collar can cover the
    // shoulder root while the near forearm crosses the jersey and touches the face.
    const shoulder = art => offset(-27, 11, joint(1, art));
    const crossesChest = ['brace', 'tuck', 'coffee'].includes(hand);
    const sleeve = wrap('upper-arm', joint(0, clavicle + shoulder(upperSleeve(upper, p, detail, outfit, crossesChest))));
    if (crossesChest) onChest += sleeve;
    else back += sleeve;
    const palm = handMarkup(hand, skin, detail, p, cyber, animated ? `fa-${uid}` : '');
    const projected = poses[0][5];
    const moving = part => animated ? ` class="fa-${uid}-joint fa-${uid}-${side}-${part}"` : '';
    let sleeveArt = lowerSleeve(fore, p, skin, detail, outfit, hand);
    let wrist = joint(3, `<g data-hand="${hand}">${palm}</g>`);
    if (projected !== undefined) {
      sleeveArt = `<g transform="scale(1 ${projected / fore})"${moving('sleeve')}>${sleeveArt}</g>`;
      wrist = `<g transform="translate(0 ${-projected})"${moving('reach')}>${wrist}</g>`;
    } else {
      wrist = offset(0, -fore, wrist);
    }
    const forearm = offset(0, -upper, joint(2, sleeveArt + wrist));
    front += wrap('forearm', joint(0, shoulder(forearm)));
  }
  return {back, onChest, front};
}
