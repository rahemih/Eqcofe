import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { setTimeout as sleep } from "node:timers/promises";

// Allocate a fresh loopback port per test run, not a shared fixed port.
export async function temporaryLoopbackPort() {
  const listener = createServer();
  await new Promise((resolve, reject) => {
    listener.once("error", reject);
    listener.listen(0, "127.0.0.1", resolve);
  });
  const port = listener.address().port;
  await new Promise((resolve, reject) => listener.close((error) => error ? reject(error) : resolve()));
  return port;
}

export function spawnIsolated(command, args, options = {}) {
  // On POSIX, the launcher and its descendants form one isolated process group.
  return spawn(command, args, { ...options, detached: process.platform !== "win32" });
}

function signalGroup(pid, signal) {
  try { process.kill(-pid, signal); }
  catch (error) { if (error?.code !== "ESRCH") throw error; }
}

async function stopWindowsTree(pid) {
  const killer = spawn("taskkill", ["/PID", String(pid), "/T", "/F"], {
    stdio: "ignore", windowsHide: true,
  });
  await new Promise((resolve) => {
    killer.once("close", resolve);
    killer.once("error", resolve);
  });
}

async function waitForChild(child, ms) {
  if (child.exitCode !== null || child.signalCode !== null) return;
  await new Promise((resolve) => {
    const timeout = setTimeout(() => { child.off("close", done); resolve(); }, ms);
    function done() { clearTimeout(timeout); resolve(); }
    child.once("close", done);
  });
}

async function canBind(port) {
  const probe = createServer();
  return await new Promise((resolve, reject) => {
    probe.once("error", (error) => {
      if (error?.code === "EADDRINUSE") resolve(false);
      else reject(error);
    });
    probe.listen(port, "127.0.0.1", () => {
      probe.close((error) => error ? reject(error) : resolve(true));
    });
  });
}

export async function awaitPortReleased(port, attempts = 50) {
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    if (await canBind(port)) return;
    await sleep(100);
  }
  throw new Error(`STEP62_H_PORT_NOT_RELEASED:${port}`);
}

export async function stopIsolated(child, port) {
  const pid = child?.pid;
  if (!Number.isSafeInteger(pid) || pid <= 0) throw new Error("STEP62_H_SERVER_PID_MISSING");
  if (process.platform === "win32") await stopWindowsTree(pid);
  else signalGroup(pid, "SIGTERM");
  await waitForChild(child, 3000);
  try {
    await awaitPortReleased(port, 30);
  } catch {
    // Escalate only against this spawned process group, never arbitrary listeners.
    if (process.platform === "win32") await stopWindowsTree(pid);
    else signalGroup(pid, "SIGKILL");
    await awaitPortReleased(port, 30);
  }
}
