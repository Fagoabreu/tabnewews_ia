import { Suspense } from "react";
import Confetti from "./confetti";

async function buscarTotal() {
  try {
    const resposta = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      { cache: "no-store", signal: AbortSignal.timeout(5000) },
    );
    return Number(resposta.headers.get("x-pagination-total-rows"));
  } catch {
    return 0;
  }
}

async function Total() {
  const total = await buscarTotal();

  return total > 0
    ? `${total.toLocaleString("pt-BR")} conteúdos publicados no Tabnews`
    : "Total de conteúdos indisponível no momento";
}

export default function Page() {
  return (
    <main>
      <Confetti recycle={false} style={{ position: "fixed" }} />
      <h1>Em Construção</h1>
      <p>
        Estamos neste exato momento construindo o Tabnews, um lugar na internet
        para quem trabalha com tecnologia e precisa consumir conteúdo com valor
        concreto.
      </p>
      <p>
        <Suspense fallback="Carregando o total de conteúdos do Tabnews">
          <Total />
        </Suspense>
      </p>
      <a href="https://www.tabnews.com.br">Visite o site oficial</a>
    </main>
  );
}
