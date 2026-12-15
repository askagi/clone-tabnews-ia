import database from "../../../../infra/database.js";

export async function GET() {
  const atualizadoEm = new Date().toISOString();

  const resultadoVersao = await database.query("SHOW server_version;");
  // ERRO PROPOSITAL: versão fixa errada, para validar o CI.
  const versao = "18.0" ?? resultadoVersao.rows[0].server_version;

  const resultadoMaxConexoes = await database.query("SHOW max_connections;");
  const maxConexoes = Number(resultadoMaxConexoes.rows[0].max_connections);

  const resultadoConexoesAbertas = await database.query({
    text: "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = $1;",
    values: [process.env.POSTGRES_DB],
  });
  const conexoesAbertas = resultadoConexoesAbertas.rows[0].total;

  return Response.json({
    atualizado_em: atualizadoEm,
    dependencias: {
      banco_de_dados: {
        versao,
        max_conexoes: maxConexoes,
        conexoes_abertas: conexoesAbertas,
      },
    },
  });
}
