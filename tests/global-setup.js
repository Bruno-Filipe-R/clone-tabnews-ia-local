import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const NEXT_BIN = require.resolve("next/dist/bin/next");

const PORT = process.env.TEST_PORT ?? "3100";
const BASE_URL = `http://localhost:${PORT}`;
const STARTUP_TIMEOUT_MS = 30000;

async function waitForServer(server) {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`O servidor encerrou com código ${server.exitCode}`);
    }

    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${STARTUP_TIMEOUT_MS} ms`);
}

export default async function setup({ provide }) {
  // O `next start` só carrega `.env.production`; os testes usam o banco local.
  process.loadEnvFile(".env.development");

  const server = spawn(process.execPath, [NEXT_BIN, "start", "-p", PORT], {
    stdio: ["ignore", "inherit", "inherit"],
  });

  try {
    await waitForServer(server);
  } catch (error) {
    server.kill();
    throw error;
  }

  provide("baseUrl", BASE_URL);

  return async function teardown() {
    if (server.exitCode !== null) return;

    const exited = new Promise((resolve) => server.once("exit", resolve));
    server.kill();
    await exited;
  };
}
