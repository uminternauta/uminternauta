# Glossário do uminternauta

Os mesmos nomes aparecem no código, nas pastas e na tela. Quando um termo mudar, mude aqui primeiro.

| Termo | O que é | No código |
| --- | --- | --- |
| **Acervo** | Todo o material publicado no site. | `src/data/acervo.ts` |
| **País** | Primeiro nível de organização. Tem nome em PT/EN/ES e um código ISO alfa-3, como `CHL` (usado para achar o país no mapa). | `Pais` |
| **Eleição** | Um pleito de um país: presidencial, legislativa ou plebiscito. Pode ter dois anos quando há segundo turno em outro ano (ex.: Chile 1999–2000). | `Eleicao` |
| **Eleição prevista** | Eleição que faz parte do plano do acervo, mas ainda não tem material. Aparece apagada na linha do tempo e na página do país. Nunca vira link quebrado. | `Pais.previstas` |
| **Candidato** | Quem disputou a eleição, com o partido ou coligação como aparecia na campanha. | `Candidato` |
| **Item** | Uma peça do acervo: jingle, imagem, documento ou vídeo. Hoje só jingles estão publicados. | `Item`, `TipoItem` |
| **Nota** | Marca curta de versão: versão rara, ao vivo, versão curta, versão completa, segunda versão. | `NotaItem` |
| **Faixa** | Um jingle pronto para o player, com o contexto (candidato, país, eleição). | `Faixa` |
| **Fila** | A sequência que o player toca. Ao tocar uma faixa, a fila passa a ser a lista onde ela está. | `ProvedorPlayer` |
| **Dial do tempo** | O seletor de ano da página inicial. Para na eleição com material mais próxima. | `Dial.tsx` |
| **Linha do tempo** | Todas as eleições de todos os países num mesmo eixo de anos (página do mapa). | `LinhaDoTempo.tsx` |
| **Silhueta** | O contorno do país desenhado a partir do mapa, usado como marca visual. | `Silhueta.tsx` |
| **Slug** | O pedaço do endereço: `chile`, `1999-2000`, `patricio-aylwin`. Sempre minúsculo, sem acento, com hífen. | campos `slug` |
