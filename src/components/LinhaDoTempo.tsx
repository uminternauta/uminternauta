import Link from "next/link";
import type { Idioma } from "@/data/tipos";
import { rota } from "@/i18n/rotas";
import { ANO_FINAL, ANO_INICIAL, marcosDoPais, paises, type Marco } from "@/lib/consultas";

/** Marcas acesas a menos de 4 anos da anterior alternam de altura, para os rótulos não se sobreporem. */
function alturas(todos: Marco[]): boolean[] {
  const alto: boolean[] = [];
  let anterior = -1;
  todos.forEach((m, i) => {
    alto[i] = false;
    if (m.itens === 0) return;
    if (anterior >= 0 && m.ano - todos[anterior].ano < 4) alto[i] = !alto[anterior];
    anterior = i;
  });
  return alto;
}

/**
 * Todas as eleições de todos os países num mesmo eixo de anos.
 * Marcas acesas têm material e são links; as apagadas ainda estão sendo reunidas.
 */
export function LinhaDoTempo({ idioma, rotuloSemMaterial }: { idioma: Idioma; rotuloSemMaterial: string }) {
  const pos = (ano: number) => `${((ano - ANO_INICIAL) / (ANO_FINAL - ANO_INICIAL)) * 100}%`;
  const decadas: number[] = [];
  for (let a = Math.ceil(ANO_INICIAL / 10) * 10; a <= ANO_FINAL; a += 10) decadas.push(a);

  return (
    <div className="linha">
      <ol className="linha__paises">
        {paises.map((p) => (
          <li key={p.slug} className="linha__pais">
            <Link href={rota(idioma, "paises", p.slug)} className="linha__nome">
              {p.nome[idioma]}
            </Link>
            <ol className="linha__trilho">
              {marcosDoPais(p).map((m, i, todos) =>
                m.itens > 0 ? (
                  <li
                    key={m.slug}
                    className={
                      alturas(todos)[i] ? "linha__marco linha__marco--aceso linha__marco--alto" : "linha__marco linha__marco--aceso"
                    }
                    style={{ left: pos(m.ano) }}
                  >
                    <Link href={rota(idioma, "paises", p.slug, m.slug)} className="linha__link">
                      <span className="linha__ano">{m.rotulo}</span>
                    </Link>
                  </li>
                ) : (
                  <li key={m.slug} className="linha__marco" style={{ left: pos(m.ano) }}>
                    <span className="visualmente-oculto">
                      {m.rotulo}, {rotuloSemMaterial}
                    </span>
                  </li>
                ),
              )}
            </ol>
          </li>
        ))}
      </ol>
      <div className="linha__eixo" aria-hidden="true">
        {decadas.map((a) => (
          <span key={a} className="linha__decada" style={{ left: pos(a) }}>
            {a}
          </span>
        ))}
      </div>
    </div>
  );
}
