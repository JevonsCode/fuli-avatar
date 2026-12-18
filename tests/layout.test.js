import test from 'node:test';
import assert from 'node:assert/strict';
import {execFile} from 'node:child_process';
import {existsSync} from 'node:fs';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {createServer} from 'node:http';
import {tmpdir} from 'node:os';
import {dirname, join, resolve} from 'node:path';
import {promisify} from 'node:util';

const chromium = [
  process.env.CHROME_BIN,
  ...[process.env.ProgramFiles, process.env['ProgramFiles(x86)']].filter(Boolean)
    .flatMap(dir => [join(dir,'Google/Chrome/Application/chrome.exe'), join(dir,'Microsoft/Edge/Application/msedge.exe')]),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser',
].find(path => path && existsSync(path));

// Each iframe lays out the actual Studio in an independent viewport. In
// particular, a wide desktop can still have a narrow preview card.
function measureFrames() {
  return Array.from(document.querySelectorAll('iframe'), frame => {
    const doc = frame.contentDocument;
    const rect = selector => doc.querySelector(selector).getBoundingClientRect();
    const buttons = [...doc.querySelectorAll('#activity-row button')].map(el => el.getBoundingClientRect());
    doc.querySelector('#filter-trigger').click();
    const menu = rect('#filter-menu');
    return {
      width:doc.documentElement.clientWidth, scroll:doc.documentElement.scrollWidth,
      gap:rect('#appearance').top - rect('#stage-card').bottom,
      exportGap:rect('#export').top - rect('#appearance').bottom,
      statusAbovePortrait:rect('.status-dock').top < rect('.stage-canvas').bottom,
      buttonCount:buttons.length, hitHeight:Math.min(...buttons.map(b => b.height)),
      buttonGap:buttons[1].left - buttons[0].right,
      menuLeft:menu.left, menuRight:menu.right,
    };
  });
}

test('Studio cards, action buttons and the gallery menu fit their viewports', {
  skip: chromium ? false : 'Set CHROME_BIN to run the browser layout test.',
}, async t => {
  const widths = [320,390,681,768,1280];
  const frames = widths.map(width => `<iframe width="${width}" height="740" src="/?region=east-asia&act=resting&rest=coffee"></iframe>`).join('');
  const fixture = `<!doctype html><meta charset="utf-8">${frames}<output id="metrics"></output>
    <script>window.onload=()=>{document.querySelector('#metrics').textContent=JSON.stringify((${measureFrames})())}</script>`;
  const files = {'/':'text/html','/app.js':'text/javascript','/avatar.js':'text/javascript','/style.css':'text/css','/logo.svg':'image/svg+xml'};
  const server = createServer(async (req,res) => {
    const path = new URL(req.url,'http://localhost').pathname;
    if (path === '/layout') return res.writeHead(200,{'Content-Type':'text/html'}).end(fixture);
    if (!Object.hasOwn(files,path)) return res.writeHead(404).end();
    const file = new URL('../dist/' + (path === '/' ? 'index.html' : path.slice(1)),import.meta.url);
    res.writeHead(200,{'Content-Type':files[path], 'Content-Security-Policy':"connect-src 'self'; script-src 'self' 'unsafe-inline'"});
    res.end(await readFile(file));
  });
  await new Promise(resolveListen => server.listen(0,'127.0.0.1',resolveListen));
  t.after(() => new Promise(done => server.close(done)));
  const profile = await mkdtemp(join(tmpdir(),'fuli-avatar-layout-'));
  t.after(async () => {
    assert.equal(dirname(resolve(profile)),resolve(tmpdir()));
    await rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:120});
  });
  const {stdout} = await promisify(execFile)(chromium,[
    '--headless','--disable-gpu','--hide-scrollbars','--disable-background-networking','--no-first-run',
    ...(process.platform === 'linux' || process.env.CI ? ['--no-sandbox'] : []),
    '--user-data-dir='+profile,'--dump-dom',`http://127.0.0.1:${server.address().port}/layout`,
  ],{windowsHide:true,timeout:30000,maxBuffer:2*1024*1024});
  const result = stdout.match(/<output id="metrics">([^<]+)<\/output>/);
  assert.ok(result,'the browser measured the rendered Studio');
  const layouts = JSON.parse(result[1]);
  assert.deepEqual(layouts.map(v => v.width), widths);
  for (const v of layouts) {
    const label = v.width+'px';
    assert.equal(v.scroll,v.width,label);
    assert.equal(v.buttonCount,7,label);
    assert.ok(v.hitHeight>=44 && v.buttonGap>=7.9,label);
    assert.ok(v.menuLeft>=0 && v.menuRight<=v.width,label);
    if (v.width<=480) assert.ok(!v.statusAbovePortrait && v.gap>=20 && v.exportGap>=20,label);
  }
});
