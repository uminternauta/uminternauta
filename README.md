# uminternauta

Acervo aberto de jingles e material de campanhas eleitorais, organizado por país, eleição e candidato.
Versão 2: Next.js, mapa do acervo, dial do tempo, busca, player contínuo e três idiomas (PT, EN, ES).

## Rodar no computador

Precisa do Node.js 20.9 ou mais novo.

```bash
npm install
npm run dev
```

Abra http://localhost:3000 (redireciona para `/pt`).

## Estrutura

```
src/data/acervo.ts         ← O ACERVO. Único arquivo a editar para publicar material.
src/i18n/dicionarios.ts    ← textos do site em PT, EN e ES
src/lib/site.ts            ← nome, YouTube, e-mail de contato, data da política de privacidade
src/app/[lang]/...         ← páginas (início, mapa, país, eleição, acervo, sobre, privacidade)
src/components/            ← mapa, dial, linha do tempo, player, busca
public/audio/<pais>/<eleicao>/  ← os MP3
public/lottie/             ← animações (equalizador e disco)
src/data/geo/mundo.json    ← fronteiras dos países (geoBoundaries, simplificado)
docs/                      ← como adicionar material, decisões, glossário, segurança
```

## Publicar na Vercel

1. Envie esta pasta para o repositório `uminternauta/uminternauta` no GitHub.
2. Na Vercel: **Add New → Project → Import** o repositório. O framework (Next.js) é detectado sozinho; não precisa mudar nada.
3. Em **Settings → Environment Variables**, crie `NEXT_PUBLIC_SITE_URL` com o endereço final (ex.: `https://uminternauta.vercel.app` ou o seu domínio).
4. A cada `git push` na branch principal, a Vercel publica uma versão nova.

Endereços da versão 1 (`/paginas/jingles/chile/1989.html` etc.) redirecionam para os novos.

## Comandos

| Comando | Para quê |
| --- | --- |
| `npm run dev` | Site local com recarga automática |
| `npm run build` | Gera o site como na Vercel (rode antes de publicar) |
| `npm run typecheck` | Confere os tipos TypeScript |
| `npm run verificar-acervo` | Confere se todo jingle cadastrado tem arquivo, e vice-versa |
