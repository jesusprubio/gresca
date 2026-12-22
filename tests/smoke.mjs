// Prueba de humo: el juego arranca, se juega una partida completa y la revancha empieza de cero, sin errores de consola.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
const errors = [];
page.on('pageerror', e => errors.push(e.stack));
page.on('console', m => m.type() === 'error' && errors.push(m.text()));
const click = sel => page.evaluate(s => document.querySelector(s).click(), sel); // los botones laten: clic directo
const state = s => page.waitForFunction(s => window.__gresca.app.state === s, s, { timeout: 60000 });
const kickoff = async () => { await page.evaluate(() => { __gresca.app.t = 5.2; }); await state('play'); };

try {
  await page.goto(new URL('../index.html?debug', import.meta.url).href);
  await page.waitForFunction(() => window.__ready && window.__gresca, null, { timeout: 60000 });

  // Partidas completas entre bots: terminan, nadie se queda dentro de un muro ni con valores inválidos.
  const sim = await page.evaluate(() => {
    const { G, IDS, arena } = __gresca, out = { ended: 0, bad: 0, kills: 0, gems: 0 };
    for (let n = 0; n < 5; n++) {
      G.start({ attract: true, ids: [0, 1, 2, 3, 4, 5].map(i => IDS[(i + n) % 5]), names: [...'abcdef'] });
      for (let i = 0; i < 60 * 200 && G.phase === 'play'; i++) {
        G.step(1 / 60);
        for (const b of G.b) if (!Number.isFinite(b.x + b.z + b.hp) || (b.alive && !b.air && arena.solid(b.x, b.z))) out.bad++;
      }
      if (G.phase === 'over') out.ended++;
      for (const b of G.b) { out.kills += b.kills; out.gems += b.gemsGot; }
    }
    return out;
  });
  console.log('Simulación:', sim);
  assert.equal(sim.ended, 5); assert.equal(sim.bad, 0); assert.ok(sim.kills > 10 && sim.gems > 20);

  await click('#btnPlay'); await state('select');
  await click('#btnGo'); await state('intro'); await kickoff();
  await page.evaluate(() => { const { G } = __gresca; for (let i = 0; i < 600; i++) G.step(1 / 60); if (G.phase === 'play') G.finish(0); });
  await page.evaluate(() => { __gresca.app.t = 3; }); await state('end');
  await click('#btnAgain');
  const fresh = await page.evaluate(() => { const { G } = __gresca; return { left: G.left, team: [...G.team], dirty: G.b.some(b => b.kills || b.dmg || b.gems || b.super) }; });
  assert.deepEqual(fresh, { left: 150, team: [0, 0], dirty: false });
  await kickoff(); await page.waitForTimeout(1000);

  // Mandos táctiles: lo que se guarda en el editor se aplica en partida y sobrevive a una recarga.
  await page.evaluate(() => { const { input, ui, layout } = __gresca; input.setTouch(true); ui.pause(true); document.querySelector('#pCtl').click(); layout.put('atk', 400, 150, 1.4); document.querySelector('#eOk').click(); ui.pause(false); });
  const near = p => assert.ok(Math.abs(p.x - 400) < 1 && Math.abs(p.y - 150) < 1, JSON.stringify(p));
  near(await page.evaluate(() => { const r = document.querySelector('#jA').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }));
  await page.reload(); await page.waitForFunction(() => window.__ready && window.__gresca, null, { timeout: 60000 });
  near(await page.evaluate(() => __gresca.layout.home('atk')));
  assert.deepEqual(errors, []);
  console.log('Todo correcto');
} finally { await browser.close(); }
