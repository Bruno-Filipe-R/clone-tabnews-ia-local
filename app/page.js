import Confetti from "./confetti";

const TABNEWS_URL = "https://www.tabnews.com.br";
const REVALIDATE_SECONDS = 60;
const FETCH_TIMEOUT_MS = 5000;

async function getTotalContents() {
  try {
    const response = await fetch(
      `${TABNEWS_URL}/api/v1/contents?strategy=new&per_page=1`,
      {
        next: { revalidate: REVALIDATE_SECONDS },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      },
    );

    if (!response.ok) return null;

    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const totalContents = await getTotalContents();

  return (
    <main>
      <Confetti />
      <h1>Em Manutenção</h1>
      <p>
        Estamos nesse exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      <p className="total">
        {totalContents !== null
          ? `${totalContents.toLocaleString("pt-BR")} conteúdos publicados no TabNews`
          : "Não foi possível carregar o total de conteúdos do TabNews"}
      </p>
      <a href={TABNEWS_URL} target="_blank" rel="noopener noreferrer">
        Visite o TabNews oficial
      </a>
    </main>
  );
}
