import type { Idioma, NotaItem, TipoEleicao } from "@/data/tipos";

export const idiomas: Idioma[] = ["pt", "en", "es"];
export const idiomaPadrao: Idioma = "pt";

export function ehIdioma(valor: string): valor is Idioma {
  return (idiomas as string[]).includes(valor);
}

const pt = {
  htmlLang: "pt-BR",
  nomeIdioma: "Português",
  site: {
    descricao:
      "Acervo aberto de jingles, cartazes, documentos e vídeos de campanhas eleitorais, organizado por país e por ano.",
  },
  nav: {
    principal: "Principal",
    inicio: "Início",
    mapa: "Mapa",
    acervo: "Acervo",
    sobre: "Sobre",
    youtube: "YouTube",
    idioma: "Idioma",
    pularConteudo: "Pular para o conteúdo",
  },
  home: {
    titulo: "O som das campanhas eleitorais",
    apoio:
      "O uminternauta guarda jingles, cartazes, documentos e vídeos de eleições na América Latina e na Europa, organizados por país e por ano.",
    acaoAcaso: "Ouvir um jingle ao acaso",
    acaoMapa: "Explorar o mapa",
    mapaTitulo: "Mapa do acervo",
    mapaLegendaCom: "Países com material",
    mapaLegendaEmBreve: "Em preparação",
    dialTitulo: "Gire o dial do tempo",
    dialTexto:
      "Escolha um ano e ouça o que tocava nas campanhas. O dial para na eleição mais próxima com material no acervo.",
    dialRotulo: "Ano",
    dialOuvir: "Ouvir os jingles de",
    dialVer: "Abrir a eleição",
    numerosTitulo: "O acervo hoje",
    numeros: {
      jingles: "jingles",
      candidatos: "candidatos",
      eleicoes: "eleições",
      paises: "países",
    },
    numerosUm: { jingles: "jingle", candidatos: "candidato", eleicoes: "eleição", paises: "país" },
    colecoesTitulo: "Coleções",
    colecoes: {
      jingle: { nome: "Jingles", texto: "Músicas de campanha, organizadas por país, eleição e candidato." },
      imagem: { nome: "Imagens", texto: "Cartazes, fotografias, santinhos e capas de material de campanha." },
      documento: { nome: "Documentos", texto: "Panfletos, programas de governo e outros impressos." },
      video: { nome: "Vídeos", texto: "Propaganda eleitoral, debates e registros de época." },
    },
    colecaoAbrir: "Abrir coleção",
    colecaoEmPreparo: "Em preparação",
    canalTitulo: "O acervo também está no YouTube",
    canalTexto: "Vídeos sobre memória política, campanhas e eleições no canal @UIAcervista.",
    canalAcao: "Abrir o canal no YouTube",
  },
  mapa: {
    titulo: "Mapa do acervo",
    apoio: "Escolha um país no mapa ou na lista. Cada país reúne suas eleições, dos anos 1980 até hoje.",
    linhaTitulo: "Linha do tempo",
    linhaTexto: "Cada marca é uma eleição. As acesas já têm material; as apagadas ainda estão sendo reunidas.",
    listaTitulo: "Países",
    semMaterial: "Em preparação",
  },
  pais: {
    eleicoesTitulo: "Eleições",
    previstasTitulo: "Ainda sem material",
    previstasTexto: "Estas eleições fazem parte do plano do acervo. Se você tem material delas, entre em contato.",
    vazio: "O material deste país está em preparação.",
    abrir: "Abrir",
  },
    eleicao: {
    tituloPresidencial: "Eleição presidencial de",
    tituloLegislativa: "Eleições legislativas de",
    tituloParlamentar: "Eleições parlamentares de",
    tituloPlebiscito: "Plebiscito de",
    ouvirTudo: "Ouvir todos",
    candidatosTitulo: "Candidatos",
    voltar: "Todas as eleições",
  },
  acervo: {
    titulo: "Acervo",
    apoio: "Todos os itens em um só lugar. Busque por título, candidato, partido, país ou ano.",
    busca: "Buscar no acervo",
    buscaExemplo: "Ex.: Aylwin, 1989, cambio…",
    filtroPais: "País",
    filtroTodos: "Todos",
    resultadoUm: "item",
    resultadoVarios: "itens",
    nenhum: "Nada encontrado. Tente outro termo ou limpe os filtros.",
    limpar: "Limpar filtros",
  },
  player: {
    regiao: "Player",
    tocar: "Tocar",
    pausar: "Pausar",
    anterior: "Faixa anterior",
    proxima: "Próxima faixa",
    progresso: "Posição na faixa",
    fechar: "Fechar o player",
    tocando: "Tocando agora",
    erro: "Não foi possível tocar este arquivo.",
  },
  notas: {
    "versao-rara": "versão rara",
    "ao-vivo": "ao vivo",
    "versao-curta": "versão curta",
    "versao-completa": "versão completa",
    "versao-2": "segunda versão",
  } satisfies Record<NotaItem, string>,
    tiposEleicao: {
    presidencial: "Presidencial",
    legislativa: "Legislativa",
    plebiscito: "Plebiscito",
    parlamentar: "Parlamentar",
  } satisfies Record<TipoEleicao, string>,
  sobre: {
    titulo: "Sobre o uminternauta",
    apoio: "Um arquivo digital para pesquisa e memória das campanhas eleitorais.",
    projetoTitulo: "O projeto",
    projeto: [
      "O uminternauta reúne material de campanhas eleitorais que costuma se perder: jingles que tocaram no rádio por algumas semanas, cartazes colados em muros, panfletos distribuídos na rua.",
      "O acervo é organizado por país, por eleição e por candidato, para que qualquer pessoa possa ouvir, comparar e citar esse material.",
    ],
    criteriosTitulo: "Critérios",
    criterios: [
      "Todo candidato e partido entra pelo mesmo critério: ter material de campanha preservado.",
      "Cada item traz o título original, o candidato, o partido e a eleição.",
      "O acervo não endossa nenhuma candidatura.",
    ],
    direitosTitulo: "Direitos e remoção",
    direitos:
      "O material é publicado para fins de pesquisa, memória e preservação histórica. Se você detém direitos sobre algum item e quer que ele seja removido ou creditado de outra forma, escreva para",
    direitosSemEmail: "Se você detém direitos sobre algum item, entre em contato pelo canal no YouTube.",
  },
  privacidade: {
    titulo: "Privacidade",
    apoio: "Como o uminternauta trata seus dados, conforme a LGPD (Lei 13.709/2018).",
    atualizado: "Atualizada em",
    secoes: [
      {
        titulo: "O que coletamos",
        texto:
          "Nada que identifique você. O site não tem cadastro, login, formulários nem comentários, e não usa cookies de rastreamento, de publicidade ou de análise.",
      },
      {
        titulo: "O que fica no seu navegador",
        texto:
          "O volume do player fica guardado no armazenamento local do seu navegador (localStorage), só para que você não precise ajustá-lo de novo. Esse dado não sai do seu aparelho e você pode apagá-lo limpando os dados do site.",
      },
      {
        titulo: "Registros técnicos da hospedagem",
        texto:
          "O site é hospedado na Vercel. Como todo servidor, ela registra por pouco tempo dados técnicos de cada acesso (como endereço IP e tipo de navegador) para segurança e funcionamento. O uminternauta não usa esses registros para identificar visitantes.",
      },
      {
        titulo: "Serviços de terceiros",
        texto:
          "As fontes, os áudios e o mapa são servidos pelo próprio site, sem chamadas a outros servidores. O link para o YouTube só leva você ao canal quando você clica nele; a partir daí vale a política do YouTube.",
      },
      {
        titulo: "Seus direitos",
        texto:
          "Pela LGPD, você pode pedir informações sobre o tratamento de dados, correção ou exclusão. Como o site não guarda dados pessoais, normalmente não há o que corrigir, mas você pode perguntar quando quiser.",
      },
    ],
  },
  naoEncontrado: {
    titulo: "Página não encontrada",
    texto: "Este endereço não existe ou mudou de lugar. O acervo foi reorganizado por país e por ano.",
    acao: "Ir para o mapa do acervo",
  },
  rodape: {
    privacidade: "Privacidade",
    sobre: "Sobre",
    direitos: "Material publicado para pesquisa e memória.",
    fonteMapa: "Mapa: geoBoundaries (CC BY 4.0).",
  },
};

export type Dicionario = typeof pt;

const en: Dicionario = {
  htmlLang: "en",
  nomeIdioma: "English",
  site: {
    descricao:
      "An open archive of election campaign jingles, posters, documents and videos, organised by country and year.",
  },
  nav: {
    principal: "Main",
    inicio: "Home",
    mapa: "Map",
    acervo: "Archive",
    sobre: "About",
    youtube: "YouTube",
    idioma: "Language",
    pularConteudo: "Skip to content",
  },
  home: {
    titulo: "The sound of election campaigns",
    apoio:
      "uminternauta keeps jingles, posters, documents and videos from elections in Latin America and Europe, organised by country and year.",
    acaoAcaso: "Play a random jingle",
    acaoMapa: "Explore the map",
    mapaTitulo: "Archive map",
    mapaLegendaCom: "Countries with material",
    mapaLegendaEmBreve: "In preparation",
    dialTitulo: "Turn the time dial",
    dialTexto:
      "Pick a year and hear what the campaigns were playing. The dial stops at the nearest election with material in the archive.",
    dialRotulo: "Year",
    dialOuvir: "Play the jingles of",
    dialVer: "Open the election",
    numerosTitulo: "The archive today",
    numeros: { jingles: "jingles", candidatos: "candidates", eleicoes: "elections", paises: "countries" },
    numerosUm: { jingles: "jingle", candidatos: "candidate", eleicoes: "election", paises: "country" },
    colecoesTitulo: "Collections",
    colecoes: {
      jingle: { nome: "Jingles", texto: "Campaign songs, organised by country, election and candidate." },
      imagem: { nome: "Images", texto: "Posters, photographs, leaflets and campaign artwork." },
      documento: { nome: "Documents", texto: "Pamphlets, government programmes and other printed matter." },
      video: { nome: "Videos", texto: "Election broadcasts, debates and footage of the time." },
    },
    colecaoAbrir: "Open collection",
    colecaoEmPreparo: "In preparation",
    canalTitulo: "The archive is also on YouTube",
    canalTexto: "Videos about political memory, campaigns and elections on the @UIAcervista channel.",
    canalAcao: "Open the YouTube channel",
  },
  mapa: {
    titulo: "Archive map",
    apoio: "Choose a country on the map or in the list. Each country gathers its elections, from the 1980s to today.",
    linhaTitulo: "Timeline",
    linhaTexto: "Each mark is an election. Lit marks already have material; dim ones are still being gathered.",
    listaTitulo: "Countries",
    semMaterial: "In preparation",
  },
  pais: {
    eleicoesTitulo: "Elections",
    previstasTitulo: "No material yet",
    previstasTexto: "These elections are part of the archive plan. If you have material from them, get in touch.",
    vazio: "Material for this country is in preparation.",
    abrir: "Open",
  },
    eleicao: {
    tituloPresidencial: "Presidential election of",
    tituloLegislativa: "General election of",
    tituloParlamentar: "Parliamentary election of",
    tituloPlebiscito: "Plebiscite of",
    ouvirTudo: "Play all",
    candidatosTitulo: "Candidates",
    voltar: "All elections",
  },
  acervo: {
    titulo: "Archive",
    apoio: "Every item in one place. Search by title, candidate, party, country or year.",
    busca: "Search the archive",
    buscaExemplo: "e.g. Aylwin, 1989, cambio…",
    filtroPais: "Country",
    filtroTodos: "All",
    resultadoUm: "item",
    resultadoVarios: "items",
    nenhum: "Nothing found. Try another term or clear the filters.",
    limpar: "Clear filters",
  },
  player: {
    regiao: "Player",
    tocar: "Play",
    pausar: "Pause",
    anterior: "Previous track",
    proxima: "Next track",
    progresso: "Track position",
    fechar: "Close the player",
    tocando: "Now playing",
    erro: "This file could not be played.",
  },
  notas: {
    "versao-rara": "rare version",
    "ao-vivo": "live",
    "versao-curta": "short version",
    "versao-completa": "full version",
    "versao-2": "second version",
  },
  tiposEleicao: { presidencial: "Presidential", legislativa: "General", plebiscito: "Plebiscite", parlamentar: "Parliamentary" },
  sobre: {
    titulo: "About uminternauta",
    apoio: "A digital archive for research into, and memory of, election campaigns.",
    projetoTitulo: "The project",
    projeto: [
      "uminternauta gathers campaign material that tends to get lost: jingles that played on the radio for a few weeks, posters pasted on walls, leaflets handed out in the street.",
      "The archive is organised by country, election and candidate, so anyone can listen to, compare and cite this material.",
    ],
    criteriosTitulo: "Criteria",
    criterios: [
      "Every candidate and party is included on the same basis: having preserved campaign material.",
      "Each item carries its original title, the candidate, the party and the election.",
      "The archive endorses no candidate.",
    ],
    direitosTitulo: "Rights and removal",
    direitos:
      "This material is published for research, memory and historical preservation. If you hold rights to an item and want it removed or credited differently, write to",
    direitosSemEmail: "If you hold rights to an item, get in touch through the YouTube channel.",
  },
  privacidade: {
    titulo: "Privacy",
    apoio: "How uminternauta handles your data, under Brazil's data protection law (LGPD, Law 13.709/2018).",
    atualizado: "Updated",
    secoes: [
      {
        titulo: "What we collect",
        texto:
          "Nothing that identifies you. The site has no sign-up, login, forms or comments, and uses no tracking, advertising or analytics cookies.",
      },
      {
        titulo: "What stays in your browser",
        texto:
          "The player volume is kept in your browser's local storage (localStorage) so you do not have to set it again. It never leaves your device, and you can delete it by clearing the site's data.",
      },
      {
        titulo: "Hosting logs",
        texto:
          "The site is hosted on Vercel. Like any server, it briefly logs technical data about each request (such as IP address and browser type) for security and operation. uminternauta does not use these logs to identify visitors.",
      },
      {
        titulo: "Third-party services",
        texto:
          "Fonts, audio and the map are served by the site itself, with no calls to other servers. The YouTube link only takes you to the channel when you click it; from there, YouTube's policy applies.",
      },
      {
        titulo: "Your rights",
        texto:
          "Under the LGPD you may ask for information about data processing, correction or deletion. As the site keeps no personal data there is usually nothing to correct, but you can ask at any time.",
      },
    ],
  },
  naoEncontrado: {
    titulo: "Page not found",
    texto: "This address does not exist or has moved. The archive is now organised by country and year.",
    acao: "Go to the archive map",
  },
  rodape: {
    privacidade: "Privacy",
    sobre: "About",
    direitos: "Material published for research and memory.",
    fonteMapa: "Map: geoBoundaries (CC BY 4.0).",
  },
};

const es: Dicionario = {
  htmlLang: "es",
  nomeIdioma: "Español",
  site: {
    descricao:
      "Archivo abierto de jingles, afiches, documentos y videos de campañas electorales, organizado por país y por año.",
  },
  nav: {
    principal: "Principal",
    inicio: "Inicio",
    mapa: "Mapa",
    acervo: "Archivo",
    sobre: "Acerca de",
    youtube: "YouTube",
    idioma: "Idioma",
    pularConteudo: "Saltar al contenido",
  },
  home: {
    titulo: "El sonido de las campañas electorales",
    apoio:
      "uminternauta guarda jingles, afiches, documentos y videos de elecciones en América Latina y Europa, organizados por país y por año.",
    acaoAcaso: "Escuchar un jingle al azar",
    acaoMapa: "Explorar el mapa",
    mapaTitulo: "Mapa del archivo",
    mapaLegendaCom: "Países con material",
    mapaLegendaEmBreve: "En preparación",
    dialTitulo: "Gira el dial del tiempo",
    dialTexto:
      "Elige un año y escucha lo que sonaba en las campañas. El dial se detiene en la elección más cercana con material en el archivo.",
    dialRotulo: "Año",
    dialOuvir: "Escuchar los jingles de",
    dialVer: "Abrir la elección",
    numerosTitulo: "El archivo hoy",
    numeros: { jingles: "jingles", candidatos: "candidatos", eleicoes: "elecciones", paises: "países" },
    numerosUm: { jingles: "jingle", candidatos: "candidato", eleicoes: "elección", paises: "país" },
    colecoesTitulo: "Colecciones",
    colecoes: {
      jingle: { nome: "Jingles", texto: "Canciones de campaña, organizadas por país, elección y candidato." },
      imagem: { nome: "Imágenes", texto: "Afiches, fotografías, volantes y portadas de material de campaña." },
      documento: { nome: "Documentos", texto: "Panfletos, programas de gobierno y otros impresos." },
      video: { nome: "Videos", texto: "Franjas electorales, debates y registros de época." },
    },
    colecaoAbrir: "Abrir colección",
    colecaoEmPreparo: "En preparación",
    canalTitulo: "El archivo también está en YouTube",
    canalTexto: "Videos sobre memoria política, campañas y elecciones en el canal @UIAcervista.",
    canalAcao: "Abrir el canal de YouTube",
  },
  mapa: {
    titulo: "Mapa del archivo",
    apoio: "Elige un país en el mapa o en la lista. Cada país reúne sus elecciones, desde los años ochenta hasta hoy.",
    linhaTitulo: "Línea de tiempo",
    linhaTexto: "Cada marca es una elección. Las encendidas ya tienen material; las apagadas aún se están reuniendo.",
    listaTitulo: "Países",
    semMaterial: "En preparación",
  },
  pais: {
    eleicoesTitulo: "Elecciones",
    previstasTitulo: "Aún sin material",
    previstasTexto: "Estas elecciones forman parte del plan del archivo. Si tienes material de ellas, escríbenos.",
    vazio: "El material de este país está en preparación.",
    abrir: "Abrir",
  },
    eleicao: {
    tituloPresidencial: "Elección presidencial de",
    tituloLegislativa: "Elecciones generales de",
    tituloParlamentar: "Elecciones parlamentarias de",
    tituloPlebiscito: "Plebiscito de",
    ouvirTudo: "Escuchar todo",
    candidatosTitulo: "Candidatos",
    voltar: "Todas las elecciones",
  },
  acervo: {
    titulo: "Archivo",
    apoio: "Todo el material en un solo lugar. Busca por título, candidato, partido, país o año.",
    busca: "Buscar en el archivo",
    buscaExemplo: "Ej.: Aylwin, 1989, cambio…",
    filtroPais: "País",
    filtroTodos: "Todos",
    resultadoUm: "elemento",
    resultadoVarios: "elementos",
    nenhum: "No encontramos nada. Prueba otro término o limpia los filtros.",
    limpar: "Limpiar filtros",
  },
  player: {
    regiao: "Reproductor",
    tocar: "Reproducir",
    pausar: "Pausar",
    anterior: "Pista anterior",
    proxima: "Pista siguiente",
    progresso: "Posición en la pista",
    fechar: "Cerrar el reproductor",
    tocando: "Sonando ahora",
    erro: "No se pudo reproducir este archivo.",
  },
  notas: {
    "versao-rara": "versión rara",
    "ao-vivo": "en vivo",
    "versao-curta": "versión corta",
    "versao-completa": "versión completa",
    "versao-2": "segunda versión",
  },
  tiposEleicao: { presidencial: "Presidencial", legislativa: "Legislativa", plebiscito: "Plebiscito", parlamentar: "Parlamentaria" },
  sobre: {
    titulo: "Acerca de uminternauta",
    apoio: "Un archivo digital para la investigación y la memoria de las campañas electorales.",
    projetoTitulo: "El proyecto",
    projeto: [
      "uminternauta reúne material de campaña que suele perderse: jingles que sonaron en la radio durante unas semanas, afiches pegados en los muros, volantes repartidos en la calle.",
      "El archivo está organizado por país, elección y candidato, para que cualquiera pueda escuchar, comparar y citar este material.",
    ],
    criteriosTitulo: "Criterios",
    criterios: [
      "Todo candidato y partido entra con el mismo criterio: tener material de campaña preservado.",
      "Cada elemento indica su título original, el candidato, el partido y la elección.",
      "El archivo no respalda ninguna candidatura.",
    ],
    direitosTitulo: "Derechos y retiro",
    direitos:
      "Este material se publica con fines de investigación, memoria y preservación histórica. Si tienes derechos sobre algún elemento y quieres que se retire o se acredite de otra forma, escribe a",
    direitosSemEmail: "Si tienes derechos sobre algún elemento, escríbenos a través del canal de YouTube.",
  },
  privacidade: {
    titulo: "Privacidad",
    apoio: "Cómo uminternauta trata tus datos, según la ley brasileña de protección de datos (LGPD, Ley 13.709/2018).",
    atualizado: "Actualizada el",
    secoes: [
      {
        titulo: "Qué recopilamos",
        texto:
          "Nada que te identifique. El sitio no tiene registro, inicio de sesión, formularios ni comentarios, y no usa cookies de seguimiento, publicidad ni analítica.",
      },
      {
        titulo: "Qué queda en tu navegador",
        texto:
          "El volumen del reproductor se guarda en el almacenamiento local de tu navegador (localStorage) para que no tengas que ajustarlo otra vez. No sale de tu dispositivo y puedes borrarlo limpiando los datos del sitio.",
      },
      {
        titulo: "Registros técnicos del alojamiento",
        texto:
          "El sitio está alojado en Vercel. Como todo servidor, registra por poco tiempo datos técnicos de cada acceso (como la dirección IP y el tipo de navegador) por seguridad y funcionamiento. uminternauta no usa esos registros para identificar a nadie.",
      },
      {
        titulo: "Servicios de terceros",
        texto:
          "Las fuentes, los audios y el mapa se sirven desde el propio sitio, sin llamadas a otros servidores. El enlace a YouTube solo te lleva al canal cuando haces clic; desde ahí rige la política de YouTube.",
      },
      {
        titulo: "Tus derechos",
        texto:
          "Según la LGPD puedes pedir información sobre el tratamiento de datos, su corrección o eliminación. Como el sitio no guarda datos personales, normalmente no hay nada que corregir, pero puedes preguntar cuando quieras.",
      },
    ],
  },
  naoEncontrado: {
    titulo: "Página no encontrada",
    texto: "Esta dirección no existe o cambió de lugar. El archivo ahora está organizado por país y por año.",
    acao: "Ir al mapa del archivo",
  },
  rodape: {
    privacidade: "Privacidad",
    sobre: "Acerca de",
    direitos: "Material publicado para investigación y memoria.",
    fonteMapa: "Mapa: geoBoundaries (CC BY 4.0).",
  },
};

const dicionarios: Record<Idioma, Dicionario> = { pt, en, es };

export function dicionario(idioma: Idioma): Dicionario {
  return dicionarios[idioma];
}

/** "1 eleição", "3 eleições": número com a palavra no singular ou no plural. */
export function contagem(t: Dicionario, chave: keyof Dicionario["home"]["numeros"], n: number): string {
  return `${n} ${n === 1 ? t.home.numerosUm[chave] : t.home.numeros[chave]}`;
}
