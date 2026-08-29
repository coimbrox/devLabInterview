import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Eyebrow } from "~/components/Badge";
import { AdSlot } from "~/components/AdSlot";

const PIX_KEY = "coimbrawebs@gmail.com";

export const Route = createFileRoute("/apoie")({
  head: () => ({
    meta: [
      { title: "Apoie o devterview — doação via Pix" },
      {
        name: "description",
        content:
          "O devterview é grátis e sem cadastro. Se ele te ajudou a passar numa entrevista, você pode retribuir com uma doação via Pix — sem tier, sem recibo, só um obrigado.",
      },
    ],
  }),
  component: SupportPage,
});

function CopyPixButton() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(PIX_KEY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-md bg-accent px-4 py-2 font-mono text-sm font-medium text-white transition-colors hover:bg-accent-strong"
      aria-live="polite"
    >
      {copied ? "chave copiada ✓" : "$ copiar chave"}
    </button>
  );
}

function SupportPage() {
  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <Eyebrow>apoie o projeto</Eyebrow>
          <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Se o devterview te ajudou numa entrevista, você pode retribuir
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            O devterview é grátis, sem cadastro obrigatório e sem paywall — e a ideia é que continue
            assim. Anúncios pagam a hospedagem; doação paga o tempo de escrever mais conteúdo e manter
            a página leve de propaganda.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-4xl gap-12 px-6 py-14 lg:grid-cols-[1fr_280px]">
        <div>
          <section>
            <h2 className="font-display text-xl font-semibold text-ink">Doação via Pix</h2>
            <p className="mt-3 text-muted">
              A chave Pix é um e-mail. Sem valor sugerido, sem tier, sem recibo automático — o que
              entrar vira mais pergunta comentada, mais stack coberta e menos slot de anúncio.
            </p>

            <div className="mt-6 rounded-lg border border-border bg-surface p-6">
              <p className="font-mono text-xs uppercase tracking-wide text-muted">chave pix (e-mail)</p>
              <p className="mt-2 break-all font-mono text-lg text-ink">{PIX_KEY}</p>
              <div className="mt-4">
                <CopyPixButton />
              </div>
              <p className="mt-4 font-mono text-xs text-muted">
                abra seu banco → Pix → pagar com chave → cole o e-mail acima
              </p>
            </div>
          </section>

          <div className="my-10">
            <AdSlot />
          </div>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink">No que a doação vira</h2>
            <ul className="mt-4 space-y-3 text-muted">
              <li className="flex gap-3">
                <span aria-hidden className="font-mono text-accent">→</span>
                Completar os 15 temas e 24 stacks do plano — mais páginas úteis, mais long tail.
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="font-mono text-accent">→</span>
                Desafios em inglês, para treinar entrevista técnica em outra língua.
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="font-mono text-accent">→</span>
                Manter a densidade de anúncios baixa — nunca entre a pergunta e a resposta.
              </li>
            </ul>
          </section>

          <section className="mt-12 rounded-lg border border-border bg-bg p-6">
            <p className="font-medium text-ink">Não quer ou não pode doar? Ainda ajuda:</p>
            <p className="mt-2 text-sm text-muted">
              Compartilhar um simulador com alguém que está se preparando, ou mandar o link num grupo
              de estudos, move o ponteiro tanto quanto uma doação — é tráfego que sustenta o modelo.
            </p>
            <Link
              to="/"
              className="mt-4 inline-block font-mono text-sm text-accent hover:text-accent-strong"
            >
              ← voltar pra home
            </Link>
          </section>
        </div>

        <aside>
          <p className="font-mono text-xs uppercase tracking-wide text-muted">Transparência</p>
          <div className="mt-3 space-y-3 text-sm text-muted">
            <p>Projeto mantido por uma pessoa. Sem CNPJ, sem captação formal.</p>
            <p>Doação é voluntária e não dá acesso a nada diferente — todo o conteúdo já é aberto.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
