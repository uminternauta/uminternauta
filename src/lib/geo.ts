import "server-only";
import { geoBounds, geoMercator, geoNaturalEarth1, geoPath } from "d3-geo";
import type { Feature, FeatureCollection, MultiPoint, MultiPolygon } from "geojson";
import mundoBruto from "@/data/geo/mundo.json";
import { paises } from "./consultas";

/**
 * Geografia do mapa, calculada uma vez no build (nada disso vai para o navegador).
 * Base: geoBoundaries CGAZ ADM0 (www.geoboundaries.org, CC BY 4.0), simplificada por
 * scripts/shp-para-geojson.py. Cada país tem como id o código ISO alfa-3.
 */

type PaisGeo = Feature<MultiPolygon, { nome: string }>;

const todos = (mundoBruto as unknown as FeatureCollection<MultiPolygon, { nome: string }>).features as PaisGeo[];
const porIso = new Map<string, PaisGeo>(todos.map((f) => [String(f.id), f]));

const isosDoAcervo = new Set(paises.map((p) => p.iso));

export interface PaisNoMapa {
  iso: string;
  d: string;
}

export interface Mapa {
  largura: number;
  altura: number;
  /** Todos os países fora do acervo, num caminho só (menos nós no DOM). */
  fundo: string;
  acervo: PaisNoMapa[];
}

const LARGURA = 1000;

function enquadramento(): MultiPoint {
  // Recorte que cobre os países do acervo com folga, em vez do mundo inteiro:
  // os países ficam grandes o bastante para clicar.
  const doAcervo: FeatureCollection = {
    type: "FeatureCollection",
    features: [...isosDoAcervo].map((iso) => porIso.get(iso)).filter((f): f is PaisGeo => Boolean(f)),
  };
  const [[oeste, sul], [leste, norte]] = geoBounds(doAcervo);
  const folga = 10;
  const o = Math.max(-180, oeste - folga);
  const l = Math.min(180, leste + folga);
  const s = Math.max(-60, sul - folga / 2);
  const n = Math.min(80, norte + folga);
  // Amostra as quatro bordas: na projeção Natural Earth os meridianos curvam,
  // então os cantos sozinhos não bastam para enquadrar a borda oeste e a leste.
  const pontos: [number, number][] = [];
  for (let k = 0; k <= 12; k++) {
    const lat = s + ((n - s) * k) / 12;
    const lon = o + ((l - o) * k) / 12;
    pontos.push([o, lat], [l, lat], [lon, s], [lon, n]);
  }
  return { type: "MultiPoint", coordinates: pontos };
}

function montarMapa(): Mapa {
  const quadro = enquadramento();
  const projecao = geoNaturalEarth1().fitWidth(LARGURA, quadro);
  const caminho = geoPath(projecao).digits(0);
  const [[, y0], [, y1]] = caminho.bounds(quadro);
  const altura = Math.ceil(y1 - y0);
  projecao.translate([projecao.translate()[0], projecao.translate()[1] - y0]);

  const fundo: string[] = [];
  const acervo: PaisNoMapa[] = [];
  for (const f of todos) {
    const [[x0, ya], [x1, yb]] = caminho.bounds(f);
    // Descarta o que cai inteiro fora do recorte.
    if (x1 < 0 || x0 > LARGURA || yb < 0 || ya > altura) continue;
    const d = caminho(f);
    if (!d) continue;
    const iso = String(f.id);
    if (isosDoAcervo.has(iso)) acervo.push({ iso, d });
    else fundo.push(d);
  }
  return { largura: LARGURA, altura, fundo: fundo.join(""), acervo };
}

export const mapa: Mapa = montarMapa();

/** Contorno de um país, centralizado numa caixa quadrada. */
export function silhueta(iso: string, lado = 200): string | null {
  const f = porIso.get(iso);
  if (!f) return null;
  const projecao = geoMercator().fitExtent(
    [
      [lado * 0.06, lado * 0.06],
      [lado * 0.94, lado * 0.94],
    ],
    f,
  );
  return geoPath(projecao).digits(1)(f);
}
