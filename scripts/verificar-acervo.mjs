// Confere se cada jingle cadastrado em src/data/acervo.ts tem o arquivo em public/
// e se há arquivos em public/audio que não aparecem no acervo.
// Uso: npm run verificar-acervo
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const fonte = readFileSync("src/data/acervo.ts", "utf8");
const chamada = /jingle\(\s*"([^"]+)",\s*"([^"]+)",\s*"([^"]+)"/g;
const esperados = new Set();
for (const [, pais, eleicao, arquivo] of fonte.matchAll(chamada)) esperados.add(`audio/${pais}/${eleicao}/${arquivo}.mp3`);

const existentes = new Set();
const andar = (dir) => {
  if (!existsSync(dir)) return;
  for (const nome of readdirSync(dir)) {
    const p = join(dir, nome);
    if (statSync(p).isDirectory()) andar(p);
    else if (nome.endsWith(".mp3")) existentes.add(p.replace(/^public[\\/]/, "").replaceAll("\\", "/"));
  }
};
andar(join("public", "audio"));

const faltando = [...esperados].filter((a) => !existentes.has(a));
const sobrando = [...existentes].filter((a) => !esperados.has(a));
const vazios = [...existentes].filter((a) => statSync(join("public", a)).size < 1024);
const nomesRuins = [...existentes].filter((a) => !/^[a-z0-9/._-]+$/.test(a));

console.log(`${esperados.size} jingles no acervo, ${existentes.size} arquivos em public/audio.`);
for (const [titulo, lista] of [
  ["Cadastrados sem arquivo", faltando],
  ["Arquivos que não estão no acervo", sobrando],
  ["Arquivos vazios ou corrompidos (< 1 KB)", vazios],
  ["Nomes com maiúsculas, acentos ou espaços", nomesRuins],
]) {
  if (lista.length) console.log(`\n${titulo}:\n  ${lista.join("\n  ")}`);
}
process.exit(faltando.length || vazios.length || nomesRuins.length ? 1 : 0);
