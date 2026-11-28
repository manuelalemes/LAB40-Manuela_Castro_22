const { spawn } = require('node:child_process');
const assert = require('node:assert/strict');

const base = 'http://localhost:3000';
const server = spawn(process.execPath, ['src/server.js'], { stdio: 'inherit' });

async function waitHealth() {
  for (let i = 0; i < 30; i++) {
    try {
      const r = await fetch(`${base}/health`);
      if (r.ok) return;
    } catch { /* servidor ainda subindo */ }
    await new Promise((res) => setTimeout(res, 500));
  }
  throw new Error('Servidor não respondeu em /health');
}

function extrairLista(corpo) {
  if (Array.isArray(corpo)) return corpo;
  const lista = Object.values(corpo).find(Array.isArray);
  assert.ok(lista, '/api/features não retornou uma lista de funcionalidades');
  return lista;
}

async function main() {
  await waitHealth();

  const health = await (await fetch(`${base}/health`)).json();
  assert.equal(health.status, 'ok');

  const corpo = await (await fetch(`${base}/api/features`)).json();
  const feature = extrairLista(corpo).find((f) => f.id === 22);
  assert.ok(feature && feature.implemented === true, 'feature 22 deve estar implemented');

  const resp = await fetch(`${base}/api/features/22`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ valores: [1, 2, 3, 4] })
  });
  assert.equal(resp.status, 200);
  assert.deepEqual((await resp.json()).result.pares, [2, 4]);
}

server.on('exit', () => {
  process.exit(process.exitCode || 0);
});

main()
  .then(() => console.log('Smoke test OK'))
  .catch((err) => {
    console.error('Smoke test falhou:', err.message);
    process.exitCode = 1;
  })
  .finally(() => server.kill());