import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
import {createAvatar} from '../dist/avatar.js';
import {createAvatar as createFromSource} from '../src/index.js';
import {gestureFor} from '../src/gestures.js';

const gestures = [
  ['help', '', ['wave']], ['idea', '', ['point']], ['thinking', '', ['brace', 'chin']],
  ['celebrate', '', ['fist', 'tuck']], ['working', '', ['type', 'type']],
  ['resting', 'coffee', ['coffee']],
];
const handsIn = svg => [...svg.matchAll(/data-hand="(\w+)"/g)].map(match => match[1]);

// Independent forward projection of a point in the gripping hand.
function palmPoint(arm, [, collar, shoulder, elbow, wrist, reach = arm.fore], x, y) {
  const [a, b, c, d] = [collar, shoulder, elbow, wrist].map(v => v * Math.PI / 180);
  const px = 111 - 27 * Math.cos(a) - 11 * Math.sin(a) + arm.upper * Math.sin(b) + reach * Math.sin(c);
  const py = 192 - 27 * Math.sin(a) + 11 * Math.cos(a) - arm.upper * Math.cos(b) - reach * Math.cos(c);
  const u = px + x * Math.cos(d) - y * Math.sin(d);
  return [arm.side === 'right' ? 256 - u : u, py + x * Math.sin(d) + y * Math.cos(d)];
}

test('the mug rises from one side and tips around the lips while the elbow stays near the ribs', () => {
  const [grip] = gestureFor('resting', 'coffee').arms;
  const contact = [131,154];
  const peak = grip.poses.find(pose => pose[0] === 56);
  assert.ok(peak[4] >= 12 && grip.poses[0][4] === 0, 'tip only at the lips');
  assert.ok(peak[5] > grip.poses[0][5] * 2, 'forearm projects towards the viewer when lowered');
  const start = palmPoint(grip, grip.poses[0], 30, -23);
  assert.ok(start[0] > contact[0] + 15 && start[1] > contact[1] + 30);
  assert.deepEqual(grip.poses.at(-1).slice(1), grip.poses[0].slice(1));
  for (let i = 0; i < grip.poses.length - 1; i++) {
    for (const fraction of [0, .25, .5, .75, 1]) {
      const pose = grip.poses[i].map((v,j) => v + (grip.poses[i+1][j] - v)*fraction);
      const [rimX,rimY] = palmPoint(grip, pose, 30, -23);
      const elbowPose = [...pose.slice(0,5),0];
      const [elbowX,elbowY] = palmPoint(grip, elbowPose, 0, 0);
      assert.ok(elbowX >= 180 && elbowX <= 195 && elbowY > 221, 'the elbow stays low');
      assert.ok(palmPoint(grip, pose, 7, -25)[1] > 143, 'the raised rim clears the nose');
      if (pose[0] >= 47 && pose[0] <= 65) assert.ok(Math.hypot(rimX-contact[0],rimY-contact[1]) < .65, 'sip contact');
    }
  }
});

test('coffee expression follows the sip and preserves explicit eye and mouth choices', () => {
  const options={activity:'resting',rest:'coffee',animated:true};
  const face=traits=>createAvatar('hello-fuli',{...options,traits:{form:0,...traits}}).match(/<g data-part="face">([\s\S]*?)<g data-part="/)[1];
  const closed=svg=>[...svg.matchAll(/class="fa-[\w]+-sip-closed"/g)].length;
  assert.equal(closed(face({})),2);
  assert.equal(closed(face({mouth:1})),1);
  assert.equal(closed(face({eyes:3})),1);
  assert.equal(closed(face({eyes:3,mouth:1})),0);
  assert.equal(closed(face({eyes:99,mouth:-1})),2);
});

test('human and android poses replace only the corresponding resting sleeves', () => {
  for (const form of [0, 3]) {
    for (const [activity, rest, hands] of gestures) {
      const svg = createAvatar('sleeves', {activity, rest, traits: {form}});
      if (form === 3 && rest === 'coffee') {
        assert.match(svg, /data-rest="charge"/);
        assert.deepEqual(handsIn(svg), []);
        continue;
      }
      assert.deepEqual(handsIn(svg), hands);
      const arms = [...svg.matchAll(/data-part="upper-arm" data-side="(\w+)"/g)].map(m => m[1]);
      const forearms = [...svg.matchAll(/data-part="forearm" data-side="(\w+)"/g)].map(m => m[1]);
      assert.deepEqual(forearms.sort(), arms.sort());
      assert.equal(new Set(arms).size, hands.length);
      assert.equal(svg.includes('M81 264L85 237'), !arms.includes('left'));
      assert.equal(svg.includes('M175 264L171 237'), !arms.includes('right'));
      assert.ok(svg.lastIndexOf('data-part="upper-arm"') < svg.indexOf('data-part="face"'));
      assert.ok(svg.indexOf('data-part="face"') < svg.indexOf('data-part="forearm"'));
    }
  }
  for (const form of [1, 2, 4, 5, 6, 7]) {
    for (const [activity, rest] of gestures) {
      const svg = createAvatar('chassis', {activity, rest, animated: true, traits: {form}});
      assert.deepEqual(handsIn(svg), []);
      assert.doesNotMatch(svg, /data-joint|@keyframes [^{]*-clavicle/);
    }
  }
  for (const config of [{activity: 'idle'}, {activity: 'resting', rest: 'sleep'}]) {
    assert.deepEqual(handsIn(createAvatar('sleep', {...config, traits: {form: 0}})), []);
  }
});

test('each shoulder, elbow and wrist moves, loops back to its static pose and obeys reduced motion', () => {
  for (const [activity, rest, hands] of gestures) {
    const svg = createAvatar('motion', {activity, rest, animated: true, traits: {form: 0}});
    const tracks = [...svg.matchAll(/@keyframes (fa-[\w]+-(?:left|right)-(\w+))\{((?:\d+%\{transform:rotate\(-?[\d.]+deg\)\})+)\}/g)];
    assert.equal(tracks.length, hands.length * 4);
    for (const [, name, joint, body] of tracks) {
      const angles = [...body.matchAll(/(\d+)%\{transform:rotate\((-?[\d.]+)deg\)/g)];
      assert.equal(angles[0][1], '0');
      assert.equal(angles.at(-1)[1], '100');
      assert.equal(angles[0][2], angles.at(-1)[2]);
      assert.ok(new Set(angles.map(a => a[2])).size > 1, name);
      const tag = `data-joint="${joint}" transform="rotate(${angles[0][2]})" class="${name.split('-').slice(0,2).join('-')}-joint ${name}"`;
      // Both paint layers must move about the same two upstream joints.
      assert.equal(svg.split(tag).length - 1, ['clavicle', 'shoulder'].includes(joint) ? 2 : 1, name);
    }
    assert.match(svg, /@media\(prefers-reduced-motion:reduce\)\{[^}]*-joint[^}]*\{animation:none\}/);
  }
});

test('static miniatures and exported animated gestures agree across source, ESM and browser bundle', async () => {
  const ctx = {};
  runInNewContext(await readFile(new URL('../dist/fuli-avatar.browser.js', import.meta.url), 'utf8'), ctx);
  for (const [activity, rest, hands] of gestures) {
    for (const size of [24, 40, 64, 256, 1024]) {
      for (const animated of [false, true]) {
        const config = {activity, rest, size, animated, transparent: true, traits: {form: 0, outfit: 9, skin: 5}};
        const svg = createAvatar('export', config);
        assert.equal(svg, createFromSource('export', config));
        assert.equal(svg, ctx.FuliAvatar.createAvatar('export', config));
        assert.deepEqual(handsIn(svg), hands);
        assert.equal(svg.includes('<style>'), animated);
        assert.doesNotMatch(svg, /NaN|undefined|<script/);
      }
    }
  }
});
