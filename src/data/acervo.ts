import type { Candidato, Item, NotaItem, Pais, TipoEleicao } from "./tipos";

/**
 * O ACERVO
 * ========
 * Este é o único arquivo que precisa ser editado para publicar material novo.
 * Passo a passo em docs/COMO-ADICIONAR.md.
 *
 * Os arquivos de áudio ficam em public/audio/<pais>/<eleicao>/<arquivo>.mp3
 * com nomes em minúsculas, sem acentos e sem espaços.
 */

function jingle(
  pais: string,
  eleicao: string,
  arquivo: string,
  titulo: string,
  extra: { nota?: NotaItem; autoria?: string } = {},
): Item {
  return {
    id: `${pais}-${eleicao}-${arquivo}`,
    tipo: "jingle",
    titulo,
    arquivo: `/audio/${pais}/${eleicao}/${arquivo}.mp3`,
    ...extra,
  };
}

function candidato(slug: string, nome: string, partido: string, itens: Item[]): Candidato {
  return { slug, nome, partido, itens };
}

function previstas(tipo: TipoEleicao, anos: (number | [number, string, string])[]) {
  return anos.map((a) =>
    typeof a === "number"
      ? { slug: String(a), ano: a, rotulo: String(a), tipo }
      : { slug: a[1], ano: a[0], rotulo: a[2], tipo },
  );
}

export const acervo: Pais[] = [
  {
    slug: "argentina",
    iso: "ARG",
    nome: { pt: "Argentina", en: "Argentina", es: "Argentina" },
    eleicoes: [
      {
        slug: "1983",
        ano: 1983,
        rotulo: "1983",
        tipo: "presidencial",
        candidatos: [
          candidato("raul-alfonsin", "Raúl Alfonsín", "UCR", [
            jingle("argentina", "1983", "alfonsin-venceremos", "Venceremos"),
            jingle("argentina", "1983", "alfonsin-la-radicala", "La radicala"),
            jingle("argentina", "1983", "alfonsin-marcha-radical", "Marcha radical"),
          ]),
          candidato("italo-luder", "Ítalo Luder", "PJ", [
            jingle("argentina", "1983", "luder-que-hermosa-cancion", "Qué hermosa canción", {
              autoria: "Víctor Heredia",
            }),
          ]),
        ],
      },
      {
        slug: "1989",
        ano: 1989,
        rotulo: "1989",
        tipo: "presidencial",
        candidatos: [
          candidato("carlos-menem", "Carlos Menem", "PJ", [
            jingle("argentina", "1989", "menem-valerosos-corazones", "Valerosos corazones, compañeros", {
              autoria: "Claudia Brant",
            }),
          ]),
          candidato("eduardo-angeloz", "Eduardo Angeloz", "UCR", [
            jingle("argentina", "1989", "angeloz-se-puede", "Se puede"),
            jingle("argentina", "1989", "angeloz-se-puede-rara", "Se puede", { nota: "versao-rara" }),
          ]),
        ],
      },
    ],
    previstas: previstas("presidencial", [1995, 1999, 2003, 2007, 2011, 2015, 2019, 2023]),
  },
  {
    slug: "chile",
    iso: "CHL",
    nome: { pt: "Chile", en: "Chile", es: "Chile" },
    eleicoes: [
      {
        slug: "1989",
        ano: 1989,
        rotulo: "1989",
        tipo: "presidencial",
        candidatos: [
          candidato("patricio-aylwin", "Patricio Aylwin", "PDC", [
            jingle("chile", "1989", "aylwin-gana-la-gente", "Gana la gente"),
            jingle("chile", "1989", "aylwin-vamos-a-ganar", "Vamos a ganar"),
            jingle("chile", "1989", "aylwin-somos-mas", "Somos más"),
            jingle("chile", "1989", "aylwin-brilla-el-sol", "Brilla el sol con la nueva primavera"),
            jingle("chile", "1989", "aylwin-brilla-el-sol-2", "Brilla el sol con la nueva primavera", {
              nota: "versao-2",
            }),
            jingle("chile", "1989", "aylwin-con-la-nueva-primavera", "Con la nueva primavera", {
              nota: "versao-completa",
            }),
          ]),
          candidato("hernan-buchi", "Hernán Büchi", "UDI", [
            jingle("chile", "1989", "buchi-es-diferente", "Büchi es diferente"),
          ]),
        ],
      },
      {
        slug: "1993",
        ano: 1993,
        rotulo: "1993",
        tipo: "presidencial",
        candidatos: [
          candidato("eduardo-frei", "Eduardo Frei Ruiz-Tagle", "PDC", [
            jingle("chile", "1993", "frei-para-los-nuevos-tiempos", "Para los nuevos tiempos"),
          ]),
          candidato("arturo-alessandri", "Arturo Alessandri Besa", "Independente", [
            jingle("chile", "1993", "alessandri-chile-quiere-mas", "Chile quiere más"),
          ]),
        ],
      },
      {
        slug: "1999-2000",
        ano: 1999,
        rotulo: "1999–2000",
        tipo: "presidencial",
        candidatos: [
          candidato("ricardo-lagos", "Ricardo Lagos", "PPD", [
            jingle("chile", "1999-2000", "lagos-chile-mucho-mejor", "Chile mucho mejor"),
            jingle("chile", "1999-2000", "lagos-con-chile", "Lagos con Chile"),
          ]),
          candidato("joaquin-lavin", "Joaquín Lavín", "UDI", [
            jingle("chile", "1999-2000", "lavin-viva-el-cambio", "Viva el cambio"),
            jingle("chile", "1999-2000", "lavin-viva-el-cambio-ao-vivo", "Viva el cambio", { nota: "ao-vivo" }),
            jingle("chile", "1999-2000", "lavin-soplan-vientos-de-cambio", "Soplan vientos de cambio"),
            jingle("chile", "1999-2000", "lavin-unete-al-cambio", "Únete al cambio"),
          ]),
        ],
      },
                  {
        slug: "2005-2006",
        ano: 2005,
        rotulo: "2005–2006",
        tipo: "presidencial",
        candidatos: [
          candidato("michelle-bachelet", "Michelle Bachelet", "Concertación", [
            jingle("chile", "2005-2006", "estoy-contigo-bachelet", "Estoy contigo"),
            jingle("chile", "2005-2006", "se-vive-se-siente-bachelet", "Se vive, se siente"),
            jingle("chile", "2005-2006", "mas-bachelet-para-chile", "Más Bachelet para Chile"),
            jingle("chile", "2005-2006", "mas-bachelet-para-chile-version-intermedia", "Más Bachelet para Chile (intermedia)"),
            jingle("chile", "2005-2006", "mas-bachelet-para-chile-versioncorta", "Más Bachelet para Chile (corta)"),
            jingle("chile", "2005-2006", "karaoke-mas-bachelet-para-chile", "Más Bachelet para Chile (BG)"),
            jingle("chile", "2005-2006", "karaokeintermedio-mas-bachelet-para-chile", "Más Bachelet para Chile (BG intermedio)"),
            jingle("chile", "2005-2006", "karaokecorto-mas-bachelet-para-chile", "Más Bachelet para Chile (BG corto)"),
          ]),
          candidato("sebastian-pinera", "Sebastián Piñera", "Renovación Nacional", [
            jingle("chile", "2005-2006", "se-puede-sonar-pinera", "Se puede soñar, se puede avanzar"),
            jingle("chile", "2005-2006", "pinera-sepuede-corto", "Se puede (spot)"),
            jingle("chile", "2005-2006", "franja-pinera-sepuede", "Se puede (franja)"),
          ]),
          candidato("joaquin-lavin", "Joaquín Lavín", "UDI", [
            jingle("chile", "2005-2006", "alas-para-todos-pop", "Alas para todos (pop)"),
            jingle("chile", "2005-2006", "alas-para-todos-lavin-completo", "Alas para todos (completo)"),
            jingle("chile", "2005-2006", "alas-para-todos-franja", "Alas para todos (franja)"),
          ]),
        ],
      },
            {
        slug: "2009-2010",
        ano: 2009,
        rotulo: "2009–2010",
        tipo: "presidencial",
        candidatos: [
          candidato("eduardo-frei", "Eduardo Frei Ruiz-Tagle", "Concertación", [
            jingle("chile", "2009-2010", "todos-por-chile-todos-por-frei", "Todos por Chile, todos por Frei"),
            jingle("chile", "2009-2010", "vamos-a-vivir-mejor-frei", "Vamos a vivir mejor"),
          ]),
          candidato("sebastian-pinera", "Sebastián Piñera", "Coalición por el Cambio", [
            jingle("chile", "2009-2010", "unchileasi-pinera", "Un Chile así"),
            jingle("chile", "2009-2010", "unchileasi-pinera-70seg", "Un Chile así (70s)"),
            jingle("chile", "2009-2010", "sumate-al-cambio-pinera", "Súmate al cambio"),
          ]),
        ],
      },
    ],
    previstas: [
      ...previstas("plebiscito", [[1988, "plebiscito-1988", "1988"]]),
      ...previstas("presidencial", [
        2013,
        2017,
        2021,
        2025,
      ]),
    ],
  },
  {
    slug: "peru",
    iso: "PER",
    nome: { pt: "Peru", en: "Peru", es: "Perú" },
    eleicoes: [
      {
        slug: "1980",
        ano: 1980,
        rotulo: "1980",
        tipo: "presidencial",
        candidatos: [
          candidato("fernando-belaunde", "Fernando Belaúnde Terry", "Acción Popular", [
            jingle("peru", "1980", "belaunde-con-belaunde-para-ganar", "Con Belaúnde para ganar"),
            jingle("peru", "1980", "belaunde-con-fernando-belaunde-y-ap", "Con Fernando Belaúnde y AP"),
            jingle("peru", "1980", "belaunde-para-todos", "Belaúnde para todos"),
            jingle("peru", "1980", "belaunde-todos-con-belaunde", "Todos con Belaúnde"),
          ]),
          candidato("armando-villanueva", "Armando Villanueva", "APRA", [
            jingle("peru", "1980", "villanueva-el-apra-es-el-camino", "El APRA es el camino"),
          ]),
        ],
      },
          {
    slug: "1985",
    ano: 1985,
    rotulo: "1985",
    tipo: "presidencial",
    candidatos: [
      candidato("alan-garcia", "Alan García", "APRA", [
        jingle("peru", "1985", "garcia-grupo-alegria", "Grupo Alegria"),
        jingle("peru", "1985", "garcia-otra-version", "Otra versión"),
        jingle("peru", "1985", "garcia-llegara", "Alan García llegará"),
        jingle("peru", "1985", "garcia-con-alan", "Con Alan"),
        jingle("peru", "1985", "un-futuro-diferente", "Un futuro diferente"),
             ]),
      candidato("alfonso-barrantes", "Alfonso Barrantes", "IU", [
        jingle("peru", "1985", "barrantes-el-pueblo-ya-marcha", "El pueblo ya marcha"),
      ]),
      candidato("luis-bedoya", "Luis Bedoya Reyes", "PPC", [
        jingle("peru", "1985", "bedoya-es-presidente", "Bedoya es Presidente"),
        jingle("peru", "1985", "bedoya-llego-la-hora", "Llegó la hora"),
      ]),
    ],
  },
        {
        slug: "1990",
        ano: 1990,
        rotulo: "1990",
        tipo: "presidencial",
        candidatos: [
          candidato("alberto-fujimori", "Alberto Fujimori", "Cambio 90", [
            jingle("peru", "1990", "fujimori-honradez-v1", "Honradez, Tecnología y Trabajo (V1)"),
            jingle("peru", "1990", "fujimori-honradez-hq", "Honradez, Tecnología y Trabajo (HQ)"),
            jingle("peru", "1990", "un-presidente-como-tu", "Un presidente como tú"),
          ]),
          candidato("mario-vargas-llosa", "Mario Vargas Llosa", "FREDEMO", [
            jingle("peru", "1990", "vamos-peru", "Vamos Perú"),
            jingle("peru", "1990", "vargas-llosa-vota-por-vargas-llosa", "Vota por Vargas Llosa"),
          ]),
          candidato("luis-alva-castro", "Luis Alva Castro", "APRA", [
            jingle("peru", "1990", "lucho-con-el-pueblo", "Lucho con el pueblo"),
          ]),
        ],
      },
            {
        slug: "1995",
        ano: 1995,
        rotulo: "1995",
        tipo: "presidencial",
        candidatos: [
          candidato("alberto-fujimori", "Alberto Fujimori", "Cambio 90 - Nueva Mayoría", [
            jingle("peru", "1995", "peru-no-puede-parar", "Perú no puede parar"),
            jingle("peru", "1995", "peru-pais-con-futuro", "Perú, país con futuro"),
          ]),
        ],
      },
            {
        slug: "2000",
        ano: 2000,
        rotulo: "2000",
        tipo: "presidencial",
        candidatos: [
          candidato("alberto-fujimori", "Alberto Fujimori", "Perú 2000", [
            jingle("peru", "2000", "el-ritmo-del-chino", "El ritmo del Chino"),
          ]),
          candidato("alejandro-toledo", "Alejandro Toledo", "Perú Posible", [
            jingle("peru", "2000", "asi-es-mi-peru-toledo", "Así es mi Perú"),
          ]),
        ],
      },
                  {
        slug: "2001",
        ano: 2001,
        rotulo: "2001",
        tipo: "presidencial",
        candidatos: [
          candidato("alan-garcia", "Alan García", "APRA", [
            jingle("peru", "2001", "alan-peru-2001", "Alan Perú 2001"),
            jingle("peru", "2001", "y-se-llama-peru", "Y se llama Perú"),
          ]),
          candidato("alejandro-toledo", "Alejandro Toledo", "Perú Posible", [
            jingle("peru", "2001", "jovenes-por-el-cambio", "Jóvenes por el Cambio (Completo)"),
            jingle("peru", "2001", "un-peru-capaz-con-toledo-mas", "Un Perú capaz, con Toledo Más (Completo)"),
            jingle("peru", "2001", "hagamos-la-casa", "Un Perú capaz, con Toledo Más (V1)"),
            jingle("peru", "2001", "jovenes-x-cambio-v2", "Jóvenes por el Cambio (spot)"),
          ]),
          candidato("lourdes-flores", "Lourdes Flores Nano", "Unidad Nacional", [
            jingle("peru", "2001", "vamos-lourdes", "Vamos Lourdes"),
            jingle("peru", "2001", "el-peru-que-queremos", "El Perú que queremos"),
          ]),
        ],
      },
            {
        slug: "2006",
        ano: 2006,
        rotulo: "2006",
        tipo: "presidencial",
        candidatos: [
          candidato("ollanta-humala", "Ollanta Humala", "Unión por el Perú", [
            jingle("peru", "2006", "es-mi-patria-ollanta", "Es mi pátria"),
            jingle("peru", "2006", "futuro-para-todos-ollanta", "Futuro para todos"),
            jingle("peru", "2006", "somos-mas-ollanta", "¡Somos más!"),
          ]),
          candidato("alan-garcia", "Alan García", "APRA", [
            jingle("peru", "2006", "regueton-de-la-estrella", "El Reguetón de la Estrella"),
            jingle("peru", "2006", "valicha-estrellas", "Valicha Estrellas (franja)"),
            jingle("peru", "2006", "valicha-estrellas-hq", "Valicha Estrellas (HQ)"),
          ]),
          candidato("lourdes-flores", "Lourdes Flores Nano", "Unidad Nacional", [
            jingle("peru", "2006", "lourdes-franja", "Nos vamos pa' arriba (franja)"),
            jingle("peru", "2006", "nos-vamos-pa-arriba-lourdes", "Nos vamos pa' arriba (completo)"),
          ]),
          candidato("martha-chavez", "Martha Chávez", "Alianza por el Futuro", [
            jingle("peru", "2006", "el-chino-va-a-volver-martha", "¡El chino va a volver!"),
          ]),
        ],
      },
    ],
    previstas: previstas("presidencial", [2011, 2016, 2021, 2026]),
  },
  {
        slug: "italia",
    iso: "ITA",
    nome: { pt: "Itália", en: "Italy", es: "Italia" },
    eleicoes: [
      {
        slug: "1994",
        ano: 1994,
        rotulo: "1994",
        tipo: "legislativa",
        candidatos: [
          candidato("silvio-berlusconi", "Silvio Berlusconi", "Forza Italia", [
            jingle("italia", "1994", "berlusconi-forza-italia", "Forza Italia"),
          ]),
        ],
      },
      {
        slug: "1996",
        ano: 1996,
        rotulo: "1996",
        tipo: "legislativa",
        candidatos: [
          candidato("silvio-berlusconi", "Silvio Berlusconi", "Forza Italia", [
            jingle("italia", "1996", "berlusconi-azzurra-liberta", "Azzurra libertà"),
            jingle("italia", "1996", "berlusconi-azzurra-liberta-curta", "Azzurra libertà", {
              nota: "versao-curta",
            }),
          ]),
        ],
      },
    ],
    previstas: previstas("legislativa", [2001, 2006, 2008, 2013, 2018, 2022]),
  },
  {
    slug: "hungria",
    iso: "HUN",
    nome: { pt: "Hungria", en: "Hungary", es: "Hungría" },
    eleicoes: [
      {
        slug: "1990",
        ano: 1990,
        rotulo: "1990",
        tipo: "parlamentar",
        candidatos: [
          candidato("mdf", "Fórum Democrático Húngaro", "MDF", [
            jingle("hungria", "1990", "mdf", "MDF"),
          ]),
          candidato("szdsz", "Aliança dos Democratas Livres", "SZDSZ", [
            jingle("hungria", "1990", "szdsz-zene-szabad-hangokra-attende", "Zene szabad hangokra"),
          ]),
        ],
      },
            {
        slug: "1994",
        ano: 1994,
        rotulo: "1994",
        tipo: "parlamentar",
        candidatos: [
          candidato("mszp", "Partido Socialista Húngaro", "MSZP", [
            jingle("hungria", "1994", "mszp-szignal-1994", "Szignál"),
          ]),
          candidato("fidesz", "Aliança dos Jovens Democratas", "Fidesz", [
            jingle("hungria", "1994", "igazi-dal-fidesz-1994", "Igazi dal"),
          ]),
        ],
      },
            {
        slug: "2006",
        ano: 2006,
        rotulo: "2006",
        tipo: "parlamentar",
        candidatos: [
          candidato("mszp", "Partido Socialista Húngaro", "MSZP", [
            jingle("hungria", "2006", "ferenc-guyrcsany-campaign-song-2006", "Igen, igen"),
          ]),
          candidato("fidesz", "Aliança dos Jovens Democratas", "Fidesz", [
            jingle("hungria", "2006", "kitoro-oromre-lelj-vegre-magyarorszag-orban06", "Kitörő örömre lelj végre, Magyarország"),
          ]),
        ],
      },
            {
        slug: "2014",
        ano: 2014,
        rotulo: "2014",
        tipo: "parlamentar",
        candidatos: [
          candidato("fidesz", "Aliança dos Jovens Democratas", "Fidesz", [
            jingle("hungria", "2014", "mi-vagyunk-a-fidesz-2014", "Mi vagyunk a Fidesz"),
          ]),
        ],
      },
            {
        slug: "2018",
        ano: 2018,
        rotulo: "2018",
        tipo: "parlamentar",
        candidatos: [
          candidato("gergely-karacsony", "Gergely Karácsony", "MSZP-Párbeszéd", [
            jingle("hungria", "2018", "karacsony-gergely-2018", "Karácsony Gergely"),
          ]),
        ],
      },
    ],
    previstas: previstas("parlamentar", [1998, 2002, 2010, 2022, 2026]),
  },
    {
        slug: "paraguai",
    iso: "PRY",
    nome: { pt: "Paraguai", en: "Paraguay", es: "Paraguay" },
    eleicoes: [
      {
        slug: "1993",
        ano: 1993,
        rotulo: "1993",
        tipo: "presidencial",
        candidatos: [
          candidato("juan-carlos-wasmosy", "Juan Carlos Wasmosy", "ANR-PC", [
            jingle("paraguai", "1993", "presidente-wasmosy", "Presidente Wasmosy"),
          ]),
        ],
      },
    {
        slug: "2008",
        ano: 2008,
        rotulo: "2008",
        tipo: "presidencial",
        candidatos: [
          candidato("fernando-lugo", "Fernando Lugo", "Alianza Patriótica para el Cambio", [
            jingle("paraguai", "2008", "lugo-tiene-corazon", "Lugo tiene corazón"),
            jingle("paraguai", "2008", "lugo-presidente", "Lugo presidente, gana Paraguay"),
          ]),
          candidato("blanca-ovelar", "Blanca Ovelar", "ANR-PC", [
            jingle("paraguai", "2008", "chereindykunakoygua-blanca-ovelar", "Che Reindy Kuña Koygua"),
          ]),
        ],
      },
      {
        slug: "2013",
        ano: 2013,
        rotulo: "2013",
        tipo: "presidencial",
        candidatos: [
          candidato("horacio-cartes", "Horacio Cartes", "ANR-PC", [
            jingle("paraguai", "2013", "spotpublicitario-horacio-cartes", "Lista 1"),
            jingle("paraguai", "2013", "jovenes-con-honor-cartes", "Jóvenes con Honor"),
          ]),
        ],
      },
      {
        slug: "2018",
        ano: 2018,
        rotulo: "2018",
        tipo: "presidencial",
        candidatos: [
          candidato("mario-abdo-benitez", "Mario Abdo Benítez", "ANR-PC", [
            jingle("paraguai", "2018", "canta-con-marito", "Cantá con Marito"),
          ]),
          candidato("efrain-alegre", "Efraín Alegre", "Alianza GANAR", [
            jingle("paraguai", "2018", "efrainalegre-unidos-estamos", "Unidos estamos"),
          ]),
        ],
      },
      {
        slug: "2023",
        ano: 2023,
        rotulo: "2023",
        tipo: "presidencial",
        candidatos: [
          candidato("santiago-pena", "Santiago Peña", "ANR-PC", [
            jingle("paraguai", "2023", "juntos-podemos-estar-mejor-santipena", "Juntos podemos estar mejor"),
          ]),
        ],
      },
    ],
    previstas: previstas("presidencial", [1989, 1998, 2003]),
  },
    {
    slug: "espanha",
    iso: "ESP",
    nome: { pt: "Espanha", en: "Spain", es: "España" },
    eleicoes: [
      {
        slug: "1977",
        ano: 1977,
        rotulo: "1977",
        tipo: "parlamentar",
        candidatos: [
          candidato("adolfo-suarez", "Adolfo Suárez", "UCD", [
            jingle("espanha", "1977", "karaoke-ucd", "Instrumental UCD"),
            jingle("espanha", "1977", "himno-ucd", "Himno UCD"),
          ]),
          candidato("felipe-gonzalez", "Felipe González", "PSOE", [
            jingle("espanha", "1977", "mi-pueblo-es", "Mi pueblo es"),
            jingle("espanha", "1977", "companero-unete", "Compañero, únete"),
          ]),
          candidato("manuel-fraga", "Manuel Fraga", "Alianza Popular", [
            jingle("espanha", "1977", "manuelfraga-hayquebuscar", "Hay que buscar"),
          ]),
        ],
      },
    ],
    previstas: previstas("parlamentar", [1979, 1982, 1986, 1989, 1993, 1996, 2000, 2004, 2008, 2011, 2015, 2016, 2019, 2023]),
  },
        {
    slug: "venezuela",
    iso: "VEN",
    nome: { pt: "Venezuela", en: "Venezuela", es: "Venezuela" },
    eleicoes: [
      {
        slug: "1983",
        ano: 1983,
        rotulo: "1983",
        tipo: "presidencial",
        candidatos: [
          candidato("jaime-lusinchi", "Jaime Lusinchi", "Acción Democrática", [
            jingle("venezuela", "1983", "adelante-a-luchar-lusinchi", "Adelante a luchar"),
          ]),
        ],
      },
      {
        slug: "1988",
        ano: 1988,
        rotulo: "1988",
        tipo: "presidencial",
        candidatos: [
          candidato("carlos-andres-perez", "Carlos Andrés Pérez", "Acción Democrática", [
            jingle("venezuela", "1988", "cap-elgocho", "Ahí viene el gocho"),
          ]),
        ],
      },
      {
        slug: "1993",
        ano: 1993,
        rotulo: "1993",
        tipo: "presidencial",
        candidatos: [
          candidato("rafael-caldera", "Rafael Caldera", "Convergencia", [
            jingle("venezuela", "1993", "echale-una-mano-a-vzl", "¡Échale una mano a Venezuela! / Convergencia + discurso de Caldera"),
          ]),
        ],
      },
      {
        slug: "1998",
        ano: 1998,
        rotulo: "1998",
        tipo: "presidencial",
        candidatos: [
          candidato("hugo-chavez", "Hugo Chávez", "Polo Patriótico", [
            jingle("venezuela", "1998", "llego-la-hora-dela-verdad", "Llegó la hora de la verdad"),
          ]),
        ],
      },
      {
        slug: "2000",
        ano: 2000,
        rotulo: "2000",
        tipo: "presidencial",
        candidatos: [
          candidato("hugo-chavez", "Hugo Chávez", "Polo Patriótico", [
            jingle("venezuela", "2000", "no-pasaran-no-volveran", "No pasarán, no volverán"),
          ]),
        ],
      },
      {
        slug: "2006",
        ano: 2006,
        rotulo: "2006",
        tipo: "presidencial",
        candidatos: [
          candidato("hugo-chavez", "Hugo Chávez", "Polo Patriótico", [
            jingle("venezuela", "2006", "la-verdad-gustavo-arreaza", "La verdad"),
          ]),
        ],
      },
      {
        slug: "2012",
        ano: 2012,
        rotulo: "2012",
        tipo: "presidencial",
        candidatos: [
          candidato("hugo-chavez", "Hugo Chávez", "PSUV", [
          jingle("venezuela", "2012", "vamos-pa-lante-chavez", "Vamos pa'lante"),
        ]),
          candidato("henrique-capriles", "Henrique Capriles", "MUD", [
            jingle("venezuela", "2012", "hay-un-camino", "Hay un camino"),
            jingle("venezuela", "2012", "hay-un-camino-v2", "Hay un camino (pop)"),
          ]),
        ],
      },
      {
        slug: "2024",
        ano: 2024,
        rotulo: "2024",
        tipo: "presidencial",
        candidatos: [
          candidato("edmundo-gonzalez", "Edmundo González Urrutia", "Plataforma Unitaria Democrática", [
            jingle("venezuela", "2024", "la-llave", "La llave"),
          ]),
        ],
      },
    ],
    previstas: previstas("presidencial", [2006, 2013, 2018]),
  },
    {
    slug: "equador",
    iso: "ECU",
    nome: { pt: "Equador", en: "Ecuador", es: "Ecuador" },
    eleicoes: [
      {
        slug: "1996",
        ano: 1996,
        rotulo: "1996",
        tipo: "presidencial",
        candidatos: [
          candidato("abdala-bucaram", "Abdalá Bucaram", "Partido Roldosista Ecuatoriano", [
            jingle("equador", "1996", "la-fuerza-de-los-pobres", "La fuerza de los pobres"),
          ]),
          candidato("jaime-nebot", "Jaime Nebot", "Partido Social Cristiano", [
            jingle("equador", "1996", "jaime-nebot", "Primero la gente"),
          ]),
        ],
      },
      {
        slug: "1998",
        ano: 1998,
        rotulo: "1998",
        tipo: "presidencial",
        candidatos: [
          candidato("rodrigo-borja", "Rodrigo Borja", "Izquierda Democrática", [
            jingle("equador", "1998", "borja-estoybuscando", "Estoy buscando"),
          ]),
        ],
      },
            {
        slug: "2009",
        ano: 2009,
        rotulo: "2009",
        tipo: "presidencial",
        candidatos: [
          candidato("rafael-correa", "Rafael Correa", "Alianza PAIS", [
            jingle("equador", "2009", "como-sera-la-patria", "Cómo Será la Patria"),
          ]),
        ],
      },
    ],
    previstas: previstas("presidencial", [1979, 1984, 1988, 1992, 2002, 2006, 2013, 2017, 2021, 2023, 2025]),
  },
    {
    slug: "colombia",
    iso: "COL",
    nome: { pt: "Colômbia", en: "Colombia", es: "Colombia" },
    eleicoes: [
      {
        slug: "1998",
        ano: 1998,
        rotulo: "1998",
        tipo: "presidencial",
        candidatos: [
          candidato("andres-pastrana", "Andrés Pastrana", "Partido Conservador Colombiano", [
            jingle("colombia", "1998", "por-el-renacer", "Por el renacer"),
            jingle("colombia", "1998", "elcambio-esahora", "El cambio es ahora"),
          ]),
        ],
      },
    ],
    previstas: previstas("presidencial", [1978, 1982, 1986, 1990, 1994, 2002, 2006, 2010, 2014, 2018, 2022, 2026]),
  },
    {
    slug: "bolivia",
    iso: "BOL",
    nome: { pt: "Bolívia", en: "Bolivia", es: "Bolivia" },
    eleicoes: [
      {
        slug: "1989",
        ano: 1989,
        rotulo: "1989",
        tipo: "presidencial",
        candidatos: [
          candidato("hugo-banzer", "Hugo Banzer", "ADN", [
            jingle("bolivia", "1989", "todos-con-banzer", "Todos con Banzer"),
          ]),
        ],
      },
    ],
    previstas: previstas("presidencial", [1985, 1993, 1997, 2002, 2005, 2009, 2014, 2019, 2020, 2025]),
  },
    {
    slug: "uruguai",
    iso: "URY",
    nome: { pt: "Uruguai", en: "Uruguay", es: "Uruguay" },
    eleicoes: [
      {
        slug: "1999",
        ano: 1999,
        rotulo: "1999",
        tipo: "presidencial",
        candidatos: [
          candidato("tabare-vazquez", "Tabaré Vázquez", "Frente Amplio", [
            jingle("uruguai", "1999", "frente-amplio-04", "Frente Amplio"),
          ]),
        ],
      },
    ],
    previstas: previstas("presidencial", [1984, 1989, 1994, 2004, 2009, 2014, 2019, 2024]),
  },
  {
    slug: "mexico",
    iso: "MEX",
    nome: { pt: "México", en: "Mexico", es: "México" },
    eleicoes: [
            {
        slug: "2006",
        ano: 2006,
        rotulo: "2006",
        tipo: "presidencial",
        candidatos: [
          candidato("felipe-calderon", "Felipe Calderón", "PAN", [
            jingle("mexico", "2006", "para-que-vivamos-mejor-original", "Para que vivamos mejor (original)"),
            jingle("mexico", "2006", "para-que-vivamos-mejor-banda", "Para que vivamos mejor (banda)"),
            jingle("mexico", "2006", "para-que-vivamos-mejor-banda1", "Para que vivamos mejor (banda)", { nota: "versao-2" }),
            jingle("mexico", "2006", "para-que-vivamos-mejor-cumbia", "Para que vivamos mejor (cumbia)"),
            jingle("mexico", "2006", "para-que-vivamos-mejor-cumbia1", "Para que vivamos mejor (cumbia)", { nota: "versao-2" }),
            jingle("mexico", "2006", "para-que-vivamos-mejor-salsa", "Para que vivamos mejor (salsa)"),
            jingle("mexico", "2006", "para-que-vivamos-mejor-salsa1", "Para que vivamos mejor (salsa)", { nota: "versao-2" }),
            jingle("mexico", "2006", "para-que-vivamos-mejor-rock", "Para que vivamos mejor (rock)"),
            jingle("mexico", "2006", "para-que-vivamos-mejor-instrumental", "Para que vivamos mejor (instrumental)"),
            jingle("mexico", "2006", "por-mexico-fc-completo", "Por México", { nota: "versao-completa" }),
            jingle("mexico", "2006", "por-mexico-fc-pop", "Por México (pop)"),
            jingle("mexico", "2006", "por-mexico-fc-spot", "Por México (spot)"),
          ]),
          candidato("andres-manuel-lopez-obrador", "Andrés Manuel López Obrador", "Coalición por el Bien de Todos", [
            jingle("mexico", "2006", "andres-manuel-presidente", "Andrés Manuel presidente"),
            jingle("mexico", "2006", "andres-manuel-y-marcelo", "Andrés Manuel y Marcelo"),
            jingle("mexico", "2006", "blues-amlo", "Blues AMLO"),
            jingle("mexico", "2006", "chilena-amlo", "Chilena AMLO"),
            jingle("mexico", "2006", "chilena-poniatowska-y-obrador", "Chilena (Poniatowska y Obrador)"),
            jingle("mexico", "2006", "comite-ciudadano", "Comité ciudadano"),
            jingle("mexico", "2006", "con-lopez-obrador", "Con López Obrador"),
            jingle("mexico", "2006", "corrido-a-amlo", "Corrido a AMLO"),
            jingle("mexico", "2006", "corrido-a-andres-manuel", "Corrido a Andrés Manuel"),
            jingle("mexico", "2006", "este-es-el-cambio", "Este es el cambio"),
            jingle("mexico", "2006", "la-ciudad-de-la-esperanza", "La ciudad de la esperanza"),
            jingle("mexico", "2006", "todos-juntos", "Todos juntos"),
            jingle("mexico", "2006", "un-gallo-de-corazon", "Un gallo de corazón"),
            jingle("mexico", "2006", "en-pie-de-lucha", "En pie de lucha"),
            jingle("mexico", "2006", "futuro-presidente", "Futuro presidente"),
            jingle("mexico", "2006", "himno-a-la-vida", "Himno a la vida"),
            jingle("mexico", "2006", "himno-a-lopez-obrador", "Himno a López Obrador"),
            jingle("mexico", "2006", "la-alegria-esta-por-llegar", "La alegría está por llegar"),
            jingle("mexico", "2006", "la-esperanza-mexicana", "La esperanza mexicana"),
            jingle("mexico", "2006", "la-izquierda-mexicana", "La izquierda mexicana"),
            jingle("mexico", "2006", "lider-patriota", "Líder patriota"),
            jingle("mexico", "2006", "lopezobrador-a-la-presidencia-spot1", "López Obrador a la presidencia (spot 1)"),
            jingle("mexico", "2006", "lopezobrador-a-la-presidencia-spot2", "López Obrador a la presidencia (spot 2)"),
            jingle("mexico", "2006", "los-encinos", "Los Encinos"),
            jingle("mexico", "2006", "no-al-desafuero", "No al desafuero"),
            jingle("mexico", "2006", "obrador-y-el-prd", "Obrador y el PRD"),
            jingle("mexico", "2006", "patria-nueva", "Patria nueva"),
            jingle("mexico", "2006", "aganar-con-lopez-obrador", "A ganar con López Obrador"),
            jingle("mexico", "2006", "al-triunfo-lo-vamos-a-llevar", "Al triunfo lo vamos a llevar"),
            jingle("mexico", "2006", "amlo-amlo", "AMLO, AMLO"),
            jingle("mexico", "2006", "andres-lopez-obrador", "Andrés López Obrador"),
            jingle("mexico", "2006", "zapata-vive", "Zapata vive"),
            jingle("mexico", "2006", "corrido-a-lopez-obrador", "Corrido a López Obrador"),
            jingle("mexico", "2006", "cumbia-lopez-obrador", "Cumbia López Obrador"),
            jingle("mexico", "2006", "cumplir-es-mi-fuerza", "Cumplir es mi fuerza"),
            jingle("mexico", "2006", "cuna-humilde", "Cuna humilde"),
            jingle("mexico", "2006", "de-fiesta-con-amlo", "De fiesta con AMLO"),
            jingle("mexico", "2006", "andres-manuel-lopez-obrador-es-el-mejor", "Andrés Manuel López Obrador es el mejor"),
            jingle("mexico", "2006", "el-candidato-elejido", "El candidato elegido"),
            jingle("mexico", "2006", "el-complot", "El complot"),
            jingle("mexico", "2006", "el-gallo-el-pueblo", "El gallo, el pueblo"),
            jingle("mexico", "2006", "amlo-por-el-bien-de-todos", "AMLO por el bien de todos"),
            jingle("mexico", "2006", "amlo-por-mexico", "AMLO por México"),
            jingle("mexico", "2006", "porrata-basquena-amlo", "Porrata basquena"),
            jingle("mexico", "2006", "proyecto-de-nacion-amlo", "Proyecto de nación"),
            jingle("mexico", "2006", "que-viva-el-movimiento-ciudadano", "Que viva el movimiento ciudadano"),
            jingle("mexico", "2006", "rayito-de-esperanza", "Rayito de esperanza"),
            jingle("mexico", "2006", "rayo-de-esperanza", "Rayo de esperanza"),
            jingle("mexico", "2006", "reggeton-pejelagarto", "Reggaetón pejelagarto"),
            jingle("mexico", "2006", "rock-estoy-con-obrador", "Rock: estoy con Obrador"),
            jingle("mexico", "2006", "tresgallos-en-el-palenque", "Tres gallos en el palenque"),
            jingle("mexico", "2006", "un-grillo-obediente", "Un grillo obediente"),
            jingle("mexico", "2006", "va-a-cumplir", "Va a cumplir"),
            jingle("mexico", "2006", "vengan-amigos", "Vengan amigos"),
            jingle("mexico", "2006", "color-esperanza-amlo", "Color esperanza"),
            jingle("mexico", "2006", "vamos-con-el-peje", "Vamos con el Peje"),
            jingle("mexico", "2006", "viva-nuestro-presidente-andreslopez-obrador", "Viva nuestro presidente Andrés López Obrador"),
            jingle("mexico", "2006", "andres-lopez-obrador-el-proximo-presidente", "Andrés López Obrador, el próximo presidente"),
            jingle("mexico", "2006", "el-baile-del-peje-amlo", "El baile del Peje"),
            jingle("mexico", "2006", "yo-soy-una-cancion-que-escapo-de-la-luna-1", "Yo soy una canción que escapó de la Luna (1)"),
            jingle("mexico", "2006", "yo-soy-una-cancion-que-escapo-de-la-luna-2", "Yo soy una canción que escapó de la Luna (2)"),
            jingle("mexico", "2006", "yo-soy-una-cancion-que-escapo-de-la-luna-3", "Yo soy una canción que escapó de la Luna (3)"),
          ]),
          candidato("roberto-madrazo", "Roberto Madrazo", "Alianza por México", [
            jingle("mexico", "2006", "con-madrazo-si", "Con Madrazo sí"),
          ]),
        ],
      },
      {
        slug: "2012",
        ano: 2012,
        rotulo: "2012",
        tipo: "presidencial",
        candidatos: [
          candidato("enrique-pena-nieto", "Enrique Peña Nieto", "PRI", [
            jingle("mexico", "2012", "con-enrique-se-puede", "Con Enrique se puede"),
            jingle("mexico", "2012", "epn-nos-llevara-emocional", "Nos llevará (emocional)"),
            jingle("mexico", "2012", "epn-estoy-con-el-pri", "Estoy con el PRI"),
            jingle("mexico", "2012", "yo-soy-mujer-epn", "Yo soy mujer"),
            jingle("mexico", "2012", "epn-mi-perla", "Mi perla"),
            jingle("mexico", "2012", "epn-al-pasar", "Al pasar"),
            jingle("mexico", "2012", "epn-causa-y-efecto", "Causa y efecto"),
            jingle("mexico", "2012", "epn-monitor", "Monitor"),
            jingle("mexico", "2012", "epn-paso-a-paso", "Paso a paso"),
            jingle("mexico", "2012", "epn-quisiera-poder-olvidarme-de-ti", "Quisiera poder olvidarme de ti"),
            jingle("mexico", "2012", "epn-tu-momento", "Tu momento"),
            jingle("mexico", "2012", "pena-nieto", "Peña Nieto"),
            jingle("mexico", "2012", "pena-nieto-con-mexico", "Peña Nieto con México"),
            jingle("mexico", "2012", "enrique-pena-nieto-nos-llevara", "Enrique Peña Nieto nos llevará"),
            jingle("mexico", "2012", "epn-nada-de-mas", "Nada de más"),
            jingle("mexico", "2012", "epn-no-puedo-estar-sin-ti", "No puedo estar sin ti"),
            jingle("mexico", "2012", "vamos-enrique-dale", "Vamos Enrique, dale"),
          ]),
          candidato("andres-manuel-lopez-obrador", "Andrés Manuel López Obrador", "Movimiento Progresista", [
            jingle("mexico", "2012", "a-m-l-o", "A-M-L-O"),
            jingle("mexico", "2012", "amlo-a-poco-no", "¿A poco no?"),
            jingle("mexico", "2012", "amlo-elcambio-verdadero", "El cambio verdadero"),
            jingle("mexico", "2012", "amlo-la-cumbia-del-prole-envidioso", "La cumbia del prole envidioso"),
            jingle("mexico", "2012", "amlo-ungrano-dearena", "Un grano de arena"),
          ]),
          candidato("josefina-vazquez-mota", "Josefina Vázquez Mota", "PAN", [
            jingle("mexico", "2012", "vota-j-v-m", "Vota J.V.M."),
            jingle("mexico", "2012", "con-josefina", "Con Josefina"),
            jingle("mexico", "2012", "yo-votare-por-josefina", "Yo votaré por Josefina"),
            jingle("mexico", "2012", "jvm-yo-quiero-amexico", "Yo quiero a México"),
            jingle("mexico", "2012", "vota-vota-jvm", "Vota, vota JVM"),
          ]),
        ],
      },
    ],
    previstas: previstas("presidencial", [1988, 1994, 2000, 2006, 2018, 2024]),
  },
    {
    slug: "portugal",
    iso: "PRT",
    nome: { pt: "Portugal", en: "Portugal", es: "Portugal" },
    eleicoes: [
      {
        slug: "1976",
        ano: 1976,
        rotulo: "1976",
        tipo: "legislativa",
        candidatos: [
          candidato("francisco-sa-carneiro", "Francisco Sá Carneiro", "PPD/PSD", [
            jingle("portugal", "1976", "hino-paz-pao-povo-liberdade", "Paz, pão, povo e liberdade"),
          ]),
          ],
      },
            {
        slug: "1986",
        ano: 1986,
        rotulo: "1986",
        tipo: "presidencial",
        candidatos: [
          candidato("mario-soares", "Mário Soares", "PS", [
            jingle("portugal", "1986", "rock-da-liberdade", "Rock da Liberdade"),
          ]),
          candidato("freitas-do-amaral", "Diogo Freitas do Amaral", "CDS", [
            jingle("portugal", "1986", "para-frente-portugal", "Prá frente, Portugal!"),
          ]),
        ],
      },
      {
        slug: "1987",
        ano: 1987,
        rotulo: "1987",
        tipo: "legislativa",
        candidatos: [
          candidato("anibal-cavaco-silva", "Aníbal Cavaco Silva", "PPD/PSD", [
            jingle("portugal", "1987", "nos-somos-um-rio", "Nós somos um rio"),
            jingle("portugal", "1987", "paz-pao-povo-liberdade", "Paz, pão, povo e liberdade"),
          ]),
        ],
      },
      {
        slug: "1991",
        ano: 1991,
        rotulo: "1991",
        tipo: "legislativa",
        candidatos: [
          candidato("anibal-cavaco-silva", "Aníbal Cavaco Silva", "PPD/PSD", [
            jingle("portugal", "1991", "portugal-esta-terra", "Portugal, esta terra"),
            ]),
        ],
      },
      {
        slug: "2005",
        ano: 2005,
        rotulo: "2005",
        tipo: "legislativa",
        candidatos: [
          candidato("jose-socrates", "José Sócrates", "Partido Socialista", [
            jingle("portugal", "2005", "obrigado-jose-socrates", "Obrigado José Sócrates"),
            jingle("portugal", "2005", "karaokeobrigado-jose-socrates", "Obrigado José Sócrates (karaokê)"),
          ]),
          candidato("pedro-santana-lopes", "Pedro Santana Lopes", "PPD/PSD", [
            jingle("portugal", "2005", "menino-guerreiro", "Menino Guerreiro"),
            ]),
        ],
      },
            {
        slug: "2006",
        ano: 2006,
        rotulo: "2006",
        tipo: "presidencial",
        candidatos: [
          candidato("anibal-cavaco-silva", "Aníbal Cavaco Silva", "PPD/PSD", [
            jingle("portugal", "2006", "portugal-maior", "Portugal Maior"),
          ]),
        ],
      },
      {
        slug: "2015",
        ano: 2015,
        rotulo: "2015",
        tipo: "legislativa",
        candidatos: [
          candidato("pedro-passos-coelho", "Pedro Passos Coelho", "PPD/PSD - Portugal à Frente", [
            jingle("portugal", "2015", "portugal-pode-mais", "Agora Portugal pode mais"),
            jingle("portugal", "2015", "portugal-a-frente", "Portugal à Frente"),
            jingle("portugal", "2015", "portugal-a-frente-convencao", "Portugal à Frente (convenção)"),
            jingle("portugal", "2015", "portugal-a-frente-v2", "Portugal à Frente (versão II)"),
          ]),
        ],
      },
      {
        slug: "2025",
        ano: 2025,
        rotulo: "2025",
        tipo: "legislativa",
        candidatos: [
          candidato("luis-montenegro", "Luís Montenegro", "AD - Coligação PSD/CDS", [
            jingle("portugal", "2025", "hino-ad", "Deixe o Luís trabalhar"),
          ]),
          candidato("andre-ventura", "André Ventura", "Chega!", [
            jingle("portugal", "2025", "chega-av", "Chega de esperar"),
            ]),
        ],
      },
            {
        slug: "2026",
        ano: 2026,
        rotulo: "2026",
        tipo: "presidencial",
        candidatos: [
          candidato("henrique-gouveia-e-melo", "Henrique Gouveia e Melo", "Independente", [
            jingle("portugal", "2026", "gm-unir-portugal", "Unir Portugal"),
          ]),
          candidato("antonio-jose-seguro", "António José Seguro", "PS", [
            jingle("portugal", "2026", "seguro-e-fixe", "Seguro é fixe"),
          ]),
          candidato("andre-ventura", "André Ventura", "Chega", [
            jingle("portugal", "2026", "isto-nao-e-bangladesh", "Isto não é Bangladesh"),
            jingle("portugal", "2026", "mix-de-jingles", "Mix de jingles"),
          ]),
          candidato("luis-marques-mendes", "Luís Marques Mendes", "PPD/PSD", [
            jingle("portugal", "2026", "luis-marques-mendes-presidente", "Hino de Luís Marques Mendes"),
          ]),
          candidato("joao-cotrim-figueiredo", "João Cotrim Figueiredo", "Iniciativa Liberal", [
            jingle("portugal", "2026", "hino-de-campanha-jcf", "Hino de campanha"),
          ]),
        ],
      },
    ],
    previstas: previstas("legislativa", [1979, 1980, 1983, 1985, 1995, 1999, 2002, 2009, 2011, 2019, 2022, 2024]),
  },
  {
    slug: "brasil",
    iso: "BRA",
    nome: { pt: "Brasil", en: "Brazil", es: "Brasil" },
    eleicoes: [],
    previstas: previstas("presidencial", [1989]),
  },
];
