/* 用 CDP 驱动 Chrome 截图，验证真实渲染效果 */
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUT = process.argv[2] || path.join(process.env.TEMP, 'shot');
const URL = process.argv[3] || 'http://127.0.0.1:8123/';
const PORT = 9333;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });

  const chrome = spawn(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    '--remote-debugging-port=' + PORT,
    '--user-data-dir=' + path.join(process.env.TEMP, 'cdpprof'),
    '--window-size=1600,1000',
    'about:blank'
  ], { stdio: 'ignore' });

  let target = null;
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch('http://127.0.0.1:' + PORT + '/json/list');
      const list = await r.json();
      target = list.find((t) => t.type === 'page');
      if (target) break;
    } catch (e) { /* not ready */ }
    await sleep(300);
  }
  if (!target) { console.error('chrome 未就绪'); chrome.kill(); process.exit(1); }

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

  let id = 0;
  const pending = new Map();
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { res, rej } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result);
    }
  };
  const send = (method, params) => new Promise((res, rej) => {
    const mid = ++id;
    pending.set(mid, { res, rej });
    ws.send(JSON.stringify({ id: mid, method, params: params || {} }));
  });

  const logs = [];
  ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data);
    if (m.method === 'Runtime.consoleAPICalled') {
      logs.push('[console] ' + m.params.args.map((a) => a.value).join(' '));
    }
    if (m.method === 'Runtime.exceptionThrown') {
      logs.push('[error] ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
    }
  });

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1600, height: 1000, deviceScaleFactor: 1, mobile: false
  });

  await send('Page.navigate', { url: URL });
  await sleep(4500); // 等开场动画跑完

  const shots = [
    { name: '01-hero', scroll: 0 },
    { name: '02-works', sel: '#works' },
    { name: '03-workitem', sel: '.witem:nth-child(2)' },
    { name: '04-about', sel: '#about' },
    { name: '05-contact', sel: '#contact' }
  ];

  for (const s of shots) {
    if (s.sel) {
      await send('Runtime.evaluate', {
        expression: `document.querySelector('${s.sel}').scrollIntoView({block:'start'}); 1`
      });
      await sleep(1400);
    } else if (s.scroll === 0) {
      await send('Runtime.evaluate', { expression: 'window.scrollTo(0,0); 1' });
      await sleep(600);
    }
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUT, s.name + '.png'), Buffer.from(shot.data, 'base64'));
    console.log('saved', s.name);
  }

  // 打开详情浮层再截一张
  await send('Runtime.evaluate', { expression: `document.querySelectorAll('.witem__btn')[0].click(); 1` });
  await sleep(1200);
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUT, '06-sheet.png'), Buffer.from(shot.data, 'base64'));
  console.log('saved 06-sheet');

  // 移动端视口
  await send('Emulation.setDeviceMetricsOverride', {
    width: 390, height: 844, deviceScaleFactor: 2, mobile: true
  });
  await send('Runtime.evaluate', { expression: 'document.querySelector("#sheet").close(); window.scrollTo(0,0); 1' });
  await sleep(800);
  const m1 = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUT, '07-mobile.png'), Buffer.from(m1.data, 'base64'));
  console.log('saved 07-mobile');

  console.log('--- 控制台输出 ---');
  console.log(logs.length ? logs.join('\n') : '(无报错)');

  ws.close();
  chrome.kill();
  process.exit(0);
})();
