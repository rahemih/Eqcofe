import test from "node:test";
import assert from "node:assert/strict";
import { connect } from "node:net";
import { setTimeout as sleep } from "node:timers/promises";
import { temporaryLoopbackPort, spawnIsolated, stopIsolated, awaitPortReleased } from "../../apps/storefront/scripts/test-server-process.mjs";

const source = `require("node:net").createServer((socket) => socket.end()).listen(Number(process.env.TEST_PORT), "127.0.0.1")`;
async function serving(port) {
  return await new Promise((resolve) => {
    const socket = connect({ host: "127.0.0.1", port });
    socket.once("connect", () => { socket.destroy(); resolve(true); });
    socket.once("error", () => { socket.destroy(); resolve(false); });
  });
}
async function ready(port) {
  for (let i = 0; i < 80; i++) {
    if (await serving(port)) return;
    await sleep(50);
  }
  throw new Error(`STEP62_TEST_SERVER_DID_NOT_BIND:${port}`);
}
function start(port) {
  return spawnIsolated(process.execPath, ["-e", source], {
    env: { ...process.env, TEST_PORT: String(port) }, stdio: "ignore",
  });
}
test("Step62 test server relinquishes the same port twice", { timeout: 30000 }, async () => {
  const port = await temporaryLoopbackPort();
  for (let i = 0; i < 2; i++) {
    const child = start(port);
    try { await ready(port); }
    finally { await stopIsolated(child, port); }
    await awaitPortReleased(port);
    assert.equal(await serving(port), false);
  }
});
test("Step62 teardown does not terminate an unrelated listener", { timeout: 30000 }, async () => {
  const ownPort = await temporaryLoopbackPort();
  const otherPort = await temporaryLoopbackPort();
  assert.notEqual(ownPort, otherPort);
  const own = start(ownPort), other = start(otherPort);
  let ownStopped = false;
  try {
    await ready(ownPort);
    await ready(otherPort);
    await stopIsolated(own, ownPort);
    ownStopped = true;
    assert.equal(await serving(otherPort), true);
  } finally {
    if (!ownStopped) await stopIsolated(own, ownPort);
    await stopIsolated(other, otherPort);
  }
});
