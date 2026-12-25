import { AsyncLocalStorage } from "node:async_hooks";

const sesioni = new AsyncLocalStorage();

export function meSesioni(githubId, veprimi) {
  return sesioni.run(githubId, veprimi);
}

export async function idNgaSesioni() {
  return sesioni.getStore() ?? null;
}
