# Como adicionar material ao acervo

Tudo o que aparece no site sai de **um arquivo**: `src/data/acervo.ts`.

## Um jingle novo numa eleição que já existe

1. Renomeie o MP3: minúsculas, sem acento, sem espaço, com hífen. Comece pelo sobrenome do candidato.
   `Joaquín Lavín Jingle ¡VIVA EL CAMBIO!.mp3` → `lavin-viva-el-cambio-ao-vivo.mp3`
2. Coloque em `public/audio/<pais>/<eleicao>/`, por exemplo `public/audio/chile/1999-2000/`.
3. Em `src/data/acervo.ts`, dentro do candidato, acrescente uma linha:

   ```ts
   jingle("chile", "1999-2000", "lavin-viva-el-cambio-ao-vivo", "Viva el cambio", { nota: "ao-vivo" }),
   ```

   O título vai no idioma original da campanha. `nota` e `autoria` são opcionais.
4. Rode `npm run verificar-acervo`. Ele avisa se falta arquivo, se sobra arquivo ou se algum nome tem acento.

## Uma eleição nova num país que já existe

Copie um bloco de eleição dentro de `eleicoes: [...]` e ajuste `slug`, `ano`, `rotulo`, `tipo` e os candidatos. Se ela estava em `previstas`, apague de lá. A página, o mapa, o dial, a linha do tempo, a busca e o sitemap se atualizam sozinhos.

## Um país novo

Copie um bloco de país inteiro. O campo `iso` é o código ISO 3166-1 alfa-3 (Brasil `BRA`, México `MEX`, Portugal `PRT`, França `FRA`). É ele que acende o país no mapa.

## Antes de publicar

```bash
npm run verificar-acervo
npm run build
```

Se os dois passarem, faça o commit e o push: a Vercel publica sozinha.
