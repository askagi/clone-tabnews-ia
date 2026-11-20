import Confete from "./confete";

const URL_TABNEWS = "https://www.tabnews.com.br";
const SEGUNDOS_PARA_REVALIDAR = 60;
const TEMPO_LIMITE_MS = 3000;

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      `${URL_TABNEWS}/api/v1/contents?page=1&per_page=1&strategy=new`,
      {
        next: { revalidate: SEGUNDOS_PARA_REVALIDAR },
        signal: AbortSignal.timeout(TEMPO_LIMITE_MS),
      },
    );

    if (!resposta.ok) return null;

    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const totalDeConteudos = await buscarTotalDeConteudos();

  return (
    <main className="em-construcao">
      <Confete />
      <span className="icone" aria-hidden="true">
        🚧
      </span>
      <h1>Estamos em obras.</h1>
      <p>
        Neste exato momento estamos reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>

      <div className="total-conteudos">
        {totalDeConteudos !== null ? (
          <>
            <strong>{totalDeConteudos.toLocaleString("pt-BR")}</strong>
            <span>conteúdos publicados no TabNews</span>
          </>
        ) : (
          <span>Não foi possível carregar o total de conteúdos agora.</span>
        )}
      </div>

      <a className="link-oficial" href={URL_TABNEWS}>
        Acesse o TabNews oficial →
      </a>
    </main>
  );
}
