# Registro de decisões (ADR)

Cada decisão importante do projeto, com o motivo. Ao mudar de ideia, acrescente uma nova entrada em vez de apagar a antiga.

## 001. Next.js com páginas estáticas (dezembro de 2026)

**Contexto.** A versão 1 era HTML escrito à mão: cada país e cada ano era um arquivo copiado, e vários links apontavam para páginas que não existiam.

**Decisão.** Next.js (App Router) com todas as páginas geradas no build (`generateStaticParams` + `dynamicParams = false`). O acervo é um único arquivo de dados; as páginas, o mapa, o dial, a busca e o sitemap saem dele.

**Consequências.** Página nova não existe sem dado novo, então não há mais link quebrado. O site é servido como arquivos estáticos pela CDN da Vercel, sem custo de servidor.

## 002. Áudios dentro do repositório (dezembro de 2026)

**Decisão.** Os MP3 ficam em `public/audio/<pais>/<eleicao>/`, versionados no Git.

**Consequências.** Simples de manter. O repositório cresce com o acervo; se passar de ~1 GB ou se entrarem vídeos, migrar a mídia para Vercel Blob ou Supabase Storage e trocar só o campo `arquivo` dos itens.

## 003. Mapa desenhado no servidor (dezembro de 2026)

**Decisão.** O mapa é um SVG gerado no build com d3-geo a partir das fronteiras do **geoBoundaries CGAZ ADM0** (www.geoboundaries.org, licença CC BY 4.0, crédito no rodapé). O shapefile original (104 MB) foi convertido e simplificado por `scripts/shp-para-geojson.py` em `src/data/geo/mundo.json` (~0,5 MB, usado só no build). Não há biblioteca de mapa no navegador nem chamadas a serviços de mapa.

Para regenerar com outra versão do shapefile: extraia o .zip e rode `python scripts/shp-para-geojson.py <pasta>/geoBoundariesCGAZ_ADM0 src/data/geo/mundo.json` (precisa de Python com numpy).

**Consequências.** Zero JavaScript para o mapa, nenhum dado do visitante enviado a terceiros (LGPD) e CSP restrita a `'self'`. O recorte se ajusta sozinho aos países do acervo: ao cadastrar um país da Ásia, o mapa se amplia.

## 004. Um player só, persistente (dezembro de 2026)

**Decisão.** Um único `<audio>` no layout, controlado por contexto React. As faixas das páginas são botões que mandam tocar.

**Consequências.** Só um áudio toca por vez (era um script na versão 1), a música continua ao navegar entre páginas, e os controles da tela de bloqueio do celular funcionam (Media Session).

## 005. Três idiomas por rota (dezembro de 2026)

**Decisão.** `/pt`, `/en` e `/es`, com os textos em `src/i18n/dicionarios.ts`. Títulos de jingles e nomes de partidos ficam no original.

**Consequências.** Cada idioma tem endereço próprio (bom para busca e para compartilhar) e tags `hreflang`. Endereços da versão 1 redirecionam para `/pt`.

## 006. Sem cookies e sem rastreamento (dezembro de 2026)

**Decisão.** Nenhum analytics, pixel ou fonte externa. Só o volume do player fica no `localStorage`.

**Consequências.** Não é preciso banner de cookies. Se um dia quiser métricas, usar Vercel Web Analytics (sem cookies) e atualizar a página de privacidade antes.

## Perguntas em aberto

- E-mail de contato para pedidos de remoção ou crédito (`src/lib/site.ts`, campo `emailContato`).
- Domínio próprio (ex.: `uminternauta.com.br`) e o valor de `NEXT_PUBLIC_SITE_URL`.
- Créditos de autoria dos jingles: compositor, intérprete e agência, quando conhecidos.
- Quando entrarem imagens, documentos e vídeos: onde hospedar a mídia (ver decisão 002).
