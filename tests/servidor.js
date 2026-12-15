import { spawn } from "node:child_process";

const PORTA = process.env.PORTA_TESTES ?? "3100";
const URL_BASE = `http://localhost:${PORTA}`;
const TEMPO_LIMITE_MS = 30_000;
const INTERVALO_MS = 250;

async function aguardarServidor(servidor) {
  const limite = Date.now() + TEMPO_LIMITE_MS;

  while (Date.now() < limite) {
    if (servidor.exitCode !== null) {
      throw new Error(
        `O servidor encerrou antes de ficar pronto (código ${servidor.exitCode}).`,
      );
    }

    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, INTERVALO_MS));
    }
  }

  throw new Error(`O servidor não respondeu em ${TEMPO_LIMITE_MS} ms.`);
}

function desligarServidor(servidor) {
  if (servidor.exitCode !== null) return Promise.resolve();

  return new Promise((resolver) => {
    servidor.once("exit", resolver);
    // Mata o grupo de processos inteiro (o next start pode criar filhos).
    process.kill(-servidor.pid, "SIGTERM");
  });
}

export default async function iniciarServidor({ provide }) {
  const servidor = spawn("node_modules/.bin/next", ["start", "-p", PORTA], {
    detached: true,
    stdio: "ignore",
  });

  try {
    await aguardarServidor(servidor);
  } catch (erro) {
    await desligarServidor(servidor);
    throw erro;
  }

  provide("urlBase", URL_BASE);

  return () => desligarServidor(servidor);
}
