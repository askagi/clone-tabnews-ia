import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e os dados do banco", async () => {
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    const corpo = await resposta.json();

    expect(resposta.status).toBe(200);

    const atualizadoEm = new Date(corpo.atualizado_em).toISOString();
    expect(corpo.atualizado_em).toBe(atualizadoEm);

    const bancoDeDados = corpo.dependencias.banco_de_dados;
    expect(bancoDeDados.versao).toBe("19.0");
    expect(bancoDeDados.max_conexoes).toBe(100);
    expect(bancoDeDados.conexoes_abertas).toBe(1);
  });
});

// ERRO PROPOSITAL: teste sem expect, para validar o lint no CI.
describe("GET /api/v1/status (sem asserção)", () => {
  test("apenas faz a requisição", async () => {
    await fetch(`${urlBase}/api/v1/status`);
  });
});
