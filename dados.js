// =====================================================
// DADOS DO SITE MAM - PORTUGUÊS (PT-BR)
//
// Este é o único arquivo de dados do site e o português
// é o idioma original e padrão.
//
// A versão em inglês NÃO é cadastrada aqui nem em outro
// lugar: o i18n-service.js traduz estes textos na hora
// em que o visitante escolhe EN (e guarda as traduções
// no navegador para as próximas visitas).
//
// Para adicionar um novo conteúdo, basta cadastrá-lo
// em português aqui, com um "id" exclusivo.
//
// Imagens: arquivos na pasta imagem.
// Sem imagem, o site utiliza blocos coloridos.
// =====================================================

const dadosSite = {

    // Textos fixos do site (menu, botões, filtros, títulos...)
    textos: {
        menu_exposicoes: "exposições", menu_artistas: "artistas", menu_obras: "obras",
        menu_educativo: "educativo", menu_sobre: "sobre e visita", login: "login",
        pular: "Pular para o conteúdo", abrir_menu: "Abrir menu", aria_principal: "Principal", aria_idioma: "Idioma",
        aria_home: "MAM – página inicial", fechar_detalhes: "Fechar detalhes",
        titulo_index: "Museu de Arte Moderna de São Paulo", titulo_exposicoes: "Exposições",
        titulo_obras: "Obras", titulo_artistas: "Artistas", titulo_educativo: "Educativo", titulo_sobre: "Sobre e visita",
        filtros_aria: "Filtros", buscar_nome_artista: "Buscar por nome ou artista", buscar_artista: "Buscar por artista",
        digite_buscar: "Digite para buscar", digite_nome: "Digite o nome", situacao: "Situação", todas: "Todas",
        em_cartaz_opcao: "Em cartaz", encerradas_opcao: "Encerradas (arquivo)", area: "Área", limpar: "Limpar filtros",
        contador_exposicoes: "{n} de {total} exposições encontradas",
        contador_obras: "{n} de {total} obras encontradas", contador_artistas: "{n} de {total} artistas encontrados",
        vazio: "Nada encontrado. Tente outro nome ou limpe os filtros.", nenhum_artista: "Nenhum artista encontrado.",
        status_em_cartaz: "Em cartaz", status_encerrada: "Encerrada",
        secao_em_cartaz: "em cartaz", todas_exposicoes: "todas as exposições",
        secao_obras: "obras", ver_galeria: "ver galeria", secao_educativo: "educativo", ver_programacao: "ver programação",
        secao_sobre: "sobre o mam", saiba_mais: "saiba mais", ver_exposicao: "ver exposição",
        rotulo_sobre: "sobre", artistas_dois_pontos: "Artistas:", visitacao: "Visitação", ingressos_oficial: "ingressos no site oficial",
        saiba_artistas: "saiba mais sobre nossos artistas", ver_todas_obras: "ver todas as obras",
        aba_bio: "biografia", aba_expo: "exposições", aba_cv: "cv", nada_cadastrado: "Nada cadastrado ainda.",
        outras_exposicoes: "outras exposições", outros_artistas: "outros artistas",
        obras_destaque: "obras em destaque", aria_imagens: "Imagens de {nome}", aria_texto: "Texto sobre {nome}",
        imagem_anterior: "Imagem anterior", proxima_imagem: "Próxima imagem", ver_imagem: "Ver imagem {n}", obra_de: "Obra de {nome}",
        educativo_intro: "Visitas mediadas, oficinas, atividades com escolas e iniciativas de inclusão cultural.",
        educativo_inscricao: "Para se inscrever, use os", educativo_canais: "canais oficiais do museu",
        visite: "visite", ingressos_informacoes: "ingressos e informações", site_oficial: "site oficial", instagram: "instagram",
        traduzindo: "Traduzindo o conteúdo…",
        login_titulo: "Entrar", login_usuario: "Usuário", login_senha: "Senha", login_entrar: "Entrar",
        login_campos: "Preencha o usuário e a senha.", login_erro_titulo: "Não foi possível entrar",
        login_erro: "Usuário ou senha inválidos. Confira os dados e tente novamente.",
        login_tentar_novamente: "Tentar novamente", login_fechar: "Fechar", ola_usuario: "Olá, {nome}", sair: "sair",
        como_fizemos: "Como fizemos", titulo_como_fizemos: "Como fizemos", como_fizemos_e: "e",
        adicionar: "adicionar", adicionar_exposicao: "Adicionar exposição", adicionar_artista: "Adicionar artista", adicionar_obra: "Adicionar obra",
        adicionar_dica: "Escreva o conteúdo em português: a versão em inglês é traduzida automaticamente.",
        adicionar_obrigatorio: "Campos com * são obrigatórios.",
        adicionar_erro_salvar: "Não foi possível salvar neste navegador. Verifique se o armazenamento do navegador está liberado.",
        salvar: "Salvar", limpar_formulario: "Limpar", campo_obrigatorio: "Preencha este campo.", escolha: "Escolha…", nenhuma: "Nenhuma",
        campo_nome: "Nome", campo_titulo: "Título", campo_area: "Área (separe por vírgula)", campo_cor: "Cor de destaque",
        campo_bio: "Biografia", campo_cv: "CV (um item por linha)", campo_artistas: "Artistas", campo_artista: "Artista",
        campo_curadoria: "Curadoria", campo_local: "Local", campo_periodo: "Período", campo_descricao: "Descrição",
        campo_texto: "Texto (um parágrafo por linha)", campo_visita: "Informações de visitação", campo_creditos: "Créditos das imagens",
        campo_imagens: "Imagens (um caminho por linha, ex.: imagem/expo1.jpg)", campo_imagem: "Imagem (caminho, ex.: imagem/obra1.jpg)",
        campo_alt: "Descrição da imagem (acessibilidade)", campo_exposicao: "Exposição", campo_ano: "Ano",
        campo_tecnica: "Técnica", campo_dimensoes: "Dimensões"
    },

    museu: {
        nome: "Museu de Arte Moderna de São Paulo",
        endereco: "Av. Pedro Álvares Cabral, s/nº – Parque Ibirapuera, São Paulo",
        horario: "Terça a domingo, das 10h às 18h (confirmar)",
        ingressos: "https://mam.org.br",
        instagram: "https://www.instagram.com/mamsaopaulo/",
        sobre: [
            "O MAM aproxima as pessoas da arte moderna e contemporânea, criando experiências que vão além da contemplação das obras.",
            "Exposições, atividades educativas e projetos estimulam reflexões, diálogos e diferentes formas de interpretação artística.",
            "O museu é um ambiente de troca e aprendizado: recebe estudantes, professores, artistas, pesquisadores, turistas e famílias."
        ]
    },

    artistas: [
        {
            id: "allan-weber",
            nome: "Allan Weber",
            area: "Arte contemporânea",
            cor: "#5b7c99",
            bio: "Nascido no Rio de Janeiro em 1992, Allan Weber é um artista multidisciplinar que trabalha com assemblage, escultura, instalação e fotografia. Sua pesquisa parte das dinâmicas sociais e políticas das áreas urbanas, utilizando objetos cotidianos e materiais carregados de história para construir comentários poéticos e sociais. Em 2020, fundou a Galeria 5 Bocas e criou o projeto Tropa da Arte, aproximando a produção artística da vida comunitária.",
            cv: [
                "2020 – Fundação da Galeria 5 Bocas e criação do projeto Tropa da Arte",
                "2024 – Recebeu o SEED Award, do Prince Claus Fund",
                "2024 – Residência artística no Reino Unido",
                "2026 – Exposição individual no Instituto Tomie Ohtake, São Paulo"
            ]
        },
        {
            id: "amori",
            nome: "Amorí",
            area: "Escultura e pintura",
            cor: "#5b7c99",
            bio: "Nascida em Ribeirão, Pernambuco, em 1995, Amorí desenvolve uma pesquisa que transita entre escultura e pintura a óleo. Utiliza materiais como látex, madeira, ferro e cerâmica, explorando referências aos contextos rurais do Nordeste brasileiro. Sua produção investiga relações entre matéria, astronomia, arqueologia e agricultura, trabalhando com processos de acumulação, transformação e temporalidade.",
            cv: [
                "2024 – Exposição individual À medida que as estrelas colapsam, Torre Malakoff, Recife",
                "2024 – Residência artística no Solar dos Abacaxis, Rio de Janeiro",
                "2025 – Residência artística no Pivô, São Paulo"
            ]
        },
        {
            id: "ana-claudia-almeida",
            nome: "Ana Cláudia Almeida",
            area: "Pintura e escultura",
            cor: "#5b7c99",
            bio: "Nascida no Rio de Janeiro em 1993, Ana Cláudia Almeida desenvolve trabalhos entre a pintura e a escultura. Sua produção utiliza tintas, plásticos, tecidos, imagens e bastões a óleo para criar superfícies fragmentadas e estruturas acumulativas. Suas obras exploram relações entre memória, tempo, experiência e práticas simbólicas.",
            cv: [
                "2018 – Exposição Wasapindorama, Fundação de Arte de Niterói",
                "2024 – Tadáskía and Ana Cláudia Almeida, Nevada Museum of Art, Estados Unidos",
                "Obras em coleções do Museu de Arte do Rio e Instituto Inhotim"
            ]
        },
        {
            id: "andre-felipe-cardoso",
            nome: "André Felipe Cardoso",
            area: "Artes visuais e colagem",
            cor: "#5b7c99",
            bio: "Nascido em 1997, André Felipe Cardoso é remanescente do Quilombo São Félix, em Goiás. Sua pesquisa artística envolve saberes ligados à terra, às ruralidades e aos modos de permanência das comunidades tradicionais. Trabalha principalmente com colagem, utilizando o papel como superfície de registro do tempo, da memória e da transformação das paisagens.",
            cv: [
                "Atuação artística no Quilombo Alto Santana, Goiás",
                "Participação em projetos e pesquisas sobre saberes tradicionais e ruralidades",
                "Obras nas coleções do Museu da Diversidade Sexual e do Museu de Artes Plásticas de Anápolis"
            ]
        },
        {
            id: "anti-ribeiro",
            nome: "Anti Ribeiro",
            area: "Audiovisual e performance",
            cor: "#5b7c99",
            bio: "Nascida em São Cristóvão, Sergipe, em 1995, Anti Ribeiro é bacharela em Cinema e Audiovisual pela Universidade Federal de Pernambuco. Sua prática reúne pesquisa, criação e educação, explorando ficção, produção de imaginários e experiências sensoriais. O som ocupa papel central em seus trabalhos, que se expandem para instalações, esculturas e experimentações audiovisuais.",
            cv: [
                "Formação em Cinema e Audiovisual pela Universidade Federal de Pernambuco",
                "2022 – Performance In The Tired Watering, Bienal de Veneza, em colaboração com Jota Mombaça",
                "Residência na Oficina Francisco Brennand, Recife",
                "Residência no Pivô Pesquisa, São Paulo",
                "Residência no Solar dos Abacaxis, Rio de Janeiro",
                "Bolsa Pampulha, Belo Horizonte"
            ]
        },
        {
            id: "arora",
            nome: "Arorá",
            area: "Pintura e artes visuais",
            cor: "#5b7c99",
            bio: "Nascida no Rio de Janeiro em 2000, Arorá desenvolve uma pesquisa artística baseada na relação entre matéria, criação e imaginação. Trabalha com óleo sobre tela, lápis de cor, ferro, prata, pérolas e resíduos da construção civil. Suas obras exploram relações de mistério e aproximação, convidando o público a observar atentamente os materiais e suas transformações.",
            cv: [
                "2023 – Os suspenses, Galpão Bela Maré, Rio de Janeiro",
                "2023 – Depois da estrela perdida, Quadra Galeria, Rio de Janeiro",
                "2025 – Abertura, Quadra Galeria, São Paulo",
                "Obra integrante da Coleção Calmon-Stock"
            ]
        },
        {
            id: "barbara-banida",
            nome: "Bárbara Banida",
            area: "Cerâmica e pintura",
            cor: "#5b7c99",
            bio: "Nascida em Fortaleza em 1996, Bárbara Banida é artista e curadora, doutoranda em Artes pela Universidade Federal do Ceará. Sua produção concentra-se na cerâmica esmaltada e na pintura, explorando ecologia especulativa, ficção visionária e territórios imaginários. Desenvolve criaturas e paisagens ficcionais que articulam matéria, desejo e regeneração.",
            cv: [
                "Mestrado em Processos de Criação em Arte Contemporânea pela Universidade Federal do Ceará",
                "2025 – Finalista do Prêmio Selo Mandacaru",
                "2025 – Prêmio Labverde na ArtPE",
                "2026 – Indicada ao Prêmio PIPA"
            ]
        },
        {
            id: "biarritzzz",
            nome: "biarritzzz",
            area: "Arte digital e multimídia",
            cor: "#5b7c99",
            bio: "Nascida em Fortaleza em 1994, biarritzzz é artista transmídia formada em Ciências Sociais pela Universidade Federal Rural de Pernambuco. Sua pesquisa explora linguagens, códigos e mídias, utilizando recursos digitais, memes e experimentações visuais como ferramentas poéticas e políticas. Desenvolve trabalhos que questionam formatos, gêneros e expectativas culturais.",
            cv: [
                "2019 – Graduação em Ciências Sociais pela Universidade Federal Rural de Pernambuco",
                "2025 – 14ª Bienal do Mercosul, Porto Alegre",
                "2025 – BANTU, Museu de Arte do Rio",
                "2025 – Artes da África, MASP",
                "Mestranda em Artes Visuais pela Universidade Federal da Bahia"
            ]
        },
        {
            id: "carolina-cordeiro",
            nome: "Carolina Cordeiro",
            area: "Artes visuais e instalação",
            cor: "#5b7c99",
            bio: "Nascida em Belo Horizonte em 1983, Carolina Cordeiro é artista visual com formação em Artes e pesquisa que transita pelo desenho, fotografia, escultura, vídeo e instalação. Utiliza objetos cotidianos e materiais como tecidos, costuras e zinco para investigar relações entre espaço, memória e contexto social.",
            cv: [
                "Mestrado pela Escola de Belas Artes da UFRJ",
                "Doutorado pela Escola de Comunicação e Artes da USP",
                "2021 – Fundação da Galeria de Artistas",
                "2025 – Prêmio Ad Occhi Chiusi, Fondazione Merz, na Feira Artissima, Itália"
            ]
        },
        {
            id: "caroline-ricca-lee",
            nome: "Caroline Ricca Lee",
            area: "Instalação e pesquisa visual",
            cor: "#5b7c99",
            bio: "Nascida em São Paulo em 1990, Caroline Ricca Lee desenvolve uma pesquisa voltada à memória, ao arquivamento e às narrativas das diásporas asiáticas no Brasil. Trabalha com escultura, instalação, texto, performance e vídeo, utilizando arquivos pessoais, fotografias de família e objetos de memória para construir narrativas visuais.",
            cv: [
                "2024 – Residência Pivô Pesquisa, Brasil",
                "2024 – Recollection of Dreams, Tube Cultural Hall, Milão",
                "2024 – MOTHER/Land, Centro Cultural São Paulo",
                "2025 – Residência IASPIS, Suécia",
                "2025 – Residência La Becque, Suíça",
                "2026 – Residência Jan van Eyck Academie, Holanda"
            ]
        },
        {
            id: "chacha-barja",
            nome: "Chacha Barja",
            area: "Cerâmica e escultura",
            cor: "#5b7c99",
            bio: "Nascido em Belém em 1990, Chacha Barja é formado em Design de Produto e desenvolve uma pesquisa que relaciona corpo, matéria e espaço. Sua produção é marcada pelo uso da cerâmica e do barro, explorando ações como suspensão, queda, impacto e derretimento. Suas esculturas investigam formas instáveis e as relações entre materialidade e corporeidade.",
            cv: [
                "Formação em Design de Produto",
                "2026 – O Drama da Forma, Galeria Clarabóia, São Paulo"
            ]
        },
        {
            id: "darks-miranda",
            nome: "Darks Miranda",
            area: "Vídeo, escultura e performance",
            cor: "#5b7c99",
            bio: "Nascida em Fortaleza em 1985, Darks Miranda trabalha com vídeo, escultura, performance e instalação. Sua pesquisa utiliza a montagem como procedimento artístico e investiga imaginários da ficção científica, questionando ideias de modernização, futuro e progresso. Suas obras articulam diferentes linguagens para construir narrativas críticas e experimentais.",
            cv: [
                "2020 – Trabalhos comissionados pelo Instituto Moreira Salles e Pro Helvetia",
                "2022 – Residência artística da FAAP",
                "2022 – Ópera Citoplasmática, Museu Oscar Niemeyer",
                "2025 – 14ª Bienal do Mercosul",
                "2025 – Premiada pelo Prêmio PIPA"
            ]
        },
        {
            id: "emer-freire",
            nome: "Emer Freire",
            area: "Escultura e instalação",
            cor: "#5b7c99",
            bio: "Nascido em São Paulo em 1995, Emer Freire é graduado em Artes Visuais e mestrando em Poéticas Visuais pela Universidade de São Paulo. Sua pesquisa investiga a materialidade por meio de processos experimentais, combinando materiais industriais e orgânicos em esculturas, pinturas e instalações. Seus trabalhos exploram transformação, contaminação e metamorfose.",
            cv: [
                "2021 – Graduação em Artes Visuais",
                "Mestrado em andamento em Poéticas Visuais pela Universidade de São Paulo",
                "2024 – We Flee Toward the Thing We Try to Escape, Fabrica Research Center, Itália"
            ]
        },
        {
            id: "fykya-pankararu",
            nome: "Fykyá Pankararu",
            area: "Cerâmica e performance",
            cor: "#5b7c99",
            bio: "Nascido em São Paulo em 1999, Fykyá Pankararu vive desde a infância no território indígena Pankararu, em Tacaratu, Pernambuco. Artista multifacetado, atua como arte-educador, cantador, compositor, performer, roteirista, produtor cultural e ceramista. Sua produção dialoga com os saberes tradicionais e as expressões culturais de seu povo.",
            cv: [
                "Direção do grupo de teatro musical Coco das Antigas",
                "2024 – Invenção dos Reinos, Oficina Francisco Brennand, Recife",
                "Atuação em projetos de arte-educação e produção cultural"
            ]
        },
        {
            id: "gilson-plano",
            nome: "Gilson Plano",
            area: "Escultura e instalação",
            cor: "#5b7c99",
            bio: "Nascido em Goiânia em 1988, Gilson Plano desenvolve pesquisas em escultura a partir da relação entre objetos, materiais, ações e narrativas. Sua produção investiga o imaginário brasileiro e as ideias de peso, ficção e encantamento, utilizando materiais da construção civil e de edificações históricas.",
            cv: [
                "2021 – Como erguer tempestades, Centro Cultural São Paulo",
                "2024 – Misterioso Laço, Quadra Galeria, São Paulo",
                "2025 – Sem Obstáculo, Auroras, São Paulo",
                "Obras em coleções públicas e privadas"
            ]
        },
        {
            id: "helo-sanvoy",
            nome: "Helô Sanvoy",
            area: "Artes visuais e performance",
            cor: "#5b7c99",
            bio: "Nascido em Goiânia em 1985, Helô Sanvoy é mestre pela Escola de Comunicação e Artes da Universidade de São Paulo e licenciado em Artes Visuais pela Universidade Federal de Goiás. Integra o coletivo de performance Grupo EmpreZa desde 2011. Sua pesquisa explora a experimentação de materiais, processos, linguagens e suportes.",
            cv: [
                "2014 – Exposições individuais no Museu de Arte Contemporânea de Goiás e na Casa de Cultura da América Latina, Brasília",
                "2020 – 30º Programa de Exposições do Centro Cultural São Paulo",
                "2022 – Temporada de Projetos do Paço das Artes",
                "2022 – Prêmio ABCA, Destaques Regionais Centro-Oeste",
                "2023 – Prêmio PIPA",
                "2023 – Direito à Forma, Instituto Inhotim",
                "2023 – DOS BRASIS, Sesc Belenzinho"
            ]
        },
        {
            id: "iagor-peres",
            nome: "Iagor Peres",
            area: "Escultura e instalação",
            cor: "#5b7c99",
            bio: "Nascido no Rio de Janeiro em 1995, Iagor Peres desenvolve esculturas e instalações que investigam a relação entre matéria, ambiente e público. Sua pesquisa considera fatores como umidade, temperatura e transformação dos materiais, além de questionar mecanismos sociais que produzem diferenças e desigualdades. Sua experiência com a dança também influencia a presença do corpo em seus trabalhos.",
            cv: [
                "2024 – Entresól, espaço cultural Pols, Valência, Espanha",
                "2024 – Adiar a Noite, Futuros – Arte e Tecnologia, Rio de Janeiro"
            ]
        },
        {
            id: "josi",
            nome: "Josi",
            area: "Artes visuais e pintura",
            cor: "#5b7c99",
            bio: "Nascida em Itamarandiba, Minas Gerais, em 1983, Josi é bacharela em Letras pela Universidade Federal de Minas Gerais e em Artes Plásticas pela Universidade Estadual de Minas Gerais. Sua produção nasce de saberes ligados à manualidade e utiliza elementos como barro, raízes, cascas, sementes e pigmentos naturais. Seu trabalho aproxima práticas cotidianas, memória e processos artísticos.",
            cv: [
                "2022 – Prêmio PIPA",
                "2022 – 8º Prêmio de Artes do Instituto Tomie Ohtake, Edição Mulheres",
                "2022 – Quarar Reverso, Casa Fiat de Cultura, Belo Horizonte",
                "2024 – Grains of Water, Drops of Earth, Mendes Wood DM, Nova York"
            ]
        },
        {
            id: "jota-mombaca",
            nome: "Jota Mombaça",
            area: "Performance e arte interdisciplinar",
            cor: "#5b7c99",
            bio: "Nascida em Natal em 1991, Jota Mombaça é artista interdisciplinar cuja produção articula poesia, teoria crítica e performance. Sua pesquisa aborda questões anticoloniais, desobediência de gênero, memória e resistência. Por meio da escrita, da ficção visionária e de ações performáticas, constrói reflexões sobre estruturas de poder e possibilidades de imaginar outros futuros.",
            cv: [
                "2019 – Publicação do livro Não Vão Nos Matar Agora, EGEAC, Portugal",
                "2020 – Bolsa de estudos Pernod Ricard, Paris",
                "2020 – Escritora residente na Nottingham Contemporary, Reino Unido",
                "2021 – Publicação de Não Vão Nos Matar Agora, Editora Cobogó, Brasil",
                "2022 – Performance In The Tired Watering, Bienal de Veneza, em colaboração com Anti Ribeiro"
            ]
        },
        {
            id: "kuenan-mayu",
            nome: "Kuenan Mayu",
            area: "Pintura e arte indígena",
            cor: "#5b7c99",
            bio: "Nascida em 2003 no Território Indígena Tikuna Feijoal, no Amazonas, Kuenan Mayu é descendente dos povos Tikuna e Tariana. Sua produção investiga modos de existência e espiritualidade indígenas, utilizando materiais da floresta, como o tururi, como suporte artístico. Trabalha com pintura, instalação, performance e oralidade, compreendendo a arte como espaço de cura, proteção e valorização dos saberes ancestrais.",
            cv: [
                "2024 – Delírio Tropical, Pinacoteca do Ceará, Fortaleza",
                "2025 – 2ª Bienal das Amazônias: Verde-distância, Belém"
            ]
        },
        {
            id: "lia-d-castro",
            nome: "Lia D’Castro",
            area: "Artes visuais e pesquisa",
            cor: "#5b7c99",
            bio: "Nascida em Martinópolis, São Paulo, em 1978, Lia D’Castro atua como artista visual, mediadora, pesquisadora e palestrante. Sua prática investiga questões relacionadas a raça, classe, gênero e sexualidade, utilizando a escuta e o diálogo como ferramentas de reflexão. Seus trabalhos transitam entre pintura, pesquisa e projetos que questionam relações sociais e estruturas de poder.",
            cv: [
                "2024 – Lia D Castro: Em Todo e Nenhum Lugar, MASP",
                "Palestras e atividades de pesquisa nas cidades de Vevey e Lausanne, Suíça"
            ]
        },
        {
            id: "lita-cerqueira",
            nome: "Lita Cerqueira",
            area: "Fotografia",
            cor: "#5b7c99",
            bio: "Nascida em Salvador em 1952, Lita Cerqueira é fotógrafa autodidata reconhecida por seu trabalho de registro da cultura negra brasileira. Iniciou sua trajetória profissional aos dezenove anos e, desde a década de 1970, desenvolve fotografias que documentam manifestações culturais, arquitetura, música e importantes nomes da cultura brasileira.",
            cv: [
                "1976 – Festas Populares da Bahia e Arquitetura no Centro Histórico de Salvador",
                "2009 – A Fotografia como Eu Sou, Pinacoteca de São Paulo",
                "2021 – Participação na Revista ZUM #20, Instituto Moreira Salles",
                "2026 – Ofício: Luz: Lita Cerqueira: Direito de Olhar, Sesc Pompeia"
            ]
        },
        {
            id: "marcelo-conceicao",
            nome: "Marcelo Conceição",
            area: "Escultura e assemblage",
            cor: "#5b7c99",
            bio: "Nascido em Niterói em 1966, Marcelo Conceição é artista autodidata e se define como um garimpeiro urbano. Sua produção transforma materiais encontrados nas ruas em estruturas tridimensionais e esculturas. Sua trajetória é marcada pela observação do cotidiano e pela capacidade de transformar objetos descartados em novas possibilidades artísticas.",
            cv: [
                "2023 – Transvendo o Mundo, Museu Janete Costa, Niterói",
                "2023–2024 – Deslocamentos e Travessias, Museu do Pontal, Rio de Janeiro",
                "2025 – Ensaio Aberto, Tropigalpão, Rio de Janeiro"
            ]
        },
        {
            id: "moacir",
            nome: "Moacir",
            area: "Arte bruta e desenho",
            cor: "#5b7c99",
            bio: "Moacir Soares de Faria nasceu em Alto Paraíso de Goiás em 1954 e faleceu em 2025. Artista de origem quilombola, construiu uma produção singular inspirada no inconsciente, na natureza e na espiritualidade. Conhecido também como Nô, desenvolveu um universo visual próprio, combinando elementos humanos, animais, vegetais e simbólicos. Sua produção ficou especialmente marcada pelo uso de giz de cera sobre papel.",
            cv: [
                "Década de 1980 – Desenvolvimento de sua linguagem artística e produção em desenho",
                "2005 – Documentário Moacir: Arte Bruta, dirigido por Walter Carvalho",
                "Participação no 39º Panorama da Arte Brasileira, MAM São Paulo"
            ]
        },
        {
            id: "nazas",
            nome: "Nazas",
            area: "Artes visuais e pesquisa",
            cor: "#5b7c99",
            bio: "Nascida em Ourém, Pará, em 1997, Nazas é artista visual, pesquisadora e arte-educadora. Desde 2017, desenvolve uma pesquisa sobre o tecnobrega, explorando suas estéticas, tecnologias culturais e expressões populares. Sua produção reinterpreta símbolos e linguagens desse universo, abordando identidade, afeto, memória e pertencimento.",
            cv: [
                "2024 – Insurgências e o Contraponto do Longe, Centro Cultural Bienal das Amazônias",
                "2025 – Complexo Brasil, Lisboa",
                "2025 – Indicada ao Prêmio PIPA"
            ]
        },
        {
            id: "osvaldo-gaia",
            nome: "Osvaldo Gaia",
            area: "Escultura e instalação",
            cor: "#5b7c99",
            bio: "Nascido em Belém em 1961, Osvaldo Gaia desenvolve pesquisas inspiradas no universo amazônico e nas estruturas da vida ribeirinha. Sua produção aborda questões sociais, arquitetônicas e econômicas relacionadas a fluxos, origens e identidades. Trabalha com pequenos objetos, esculturas, instalações e intervenções urbanas.",
            cv: [
                "2024 – Transcendências, Museu de Arte Moderna Aloísio Magalhães, Recife",
                "2025 – 2ª Bienal das Amazônias: Verde-distância, Belém",
                "Obras nas coleções do Museu de Arte de Belém, Museu de Arte de Santa Catarina e Museu de Arte do Rio"
            ]
        },
        {
            id: "oto-ferreira",
            nome: "Oto Ferreira",
            area: "Escultura e marcenaria artística",
            cor: "#5b7c99",
            bio: "Nascido em Serrinha, Bahia, em 1995, Oto Ferreira é artista, luthier e violinista. Sua pesquisa utiliza a madeira e materiais provenientes de podas, trocas e construções, transformando-os em esculturas e composições visuais. Sua produção combina pintura, matéria e referências ao cotidiano e ao sagrado afro-brasileiro.",
            cv: [
                "2022 – Encruzilhada, Museu de Arte Moderna da Bahia, Salvador",
                "2024 – Novo Lote, Museu de Arte Contemporânea da Bahia, Salvador",
                "2025 – Residência artística na Domo Damo, São Paulo",
                "2025 – Àjò, Galeria Verve, São Paulo"
            ]
        },
        {
            id: "rafael-chavez",
            nome: "Rafael Chavez",
            area: "Cerâmica e pintura",
            cor: "#5b7c99",
            bio: "Nascido em São Mamede, Paraíba, em 1996, Rafael Chavez é multiartista e trabalha entre o interior paraibano e São Paulo. Sua pesquisa parte do calor e do fogo como princípios de transformação, explorando relações entre memória, tempo e deslocamento. Desenvolve esculturas em cerâmica e pinturas, utilizando um forno a lenha construído na região da Caatinga.",
            cv: [
                "Pesquisa artística desenvolvida entre a Paraíba e São Paulo",
                "Construção de forno a lenha próprio na região da Caatinga",
                "Participação no 39º Panorama da Arte Brasileira, MAM São Paulo"
            ]
        },
        {
            id: "rayana-rayo",
            nome: "Rayana Rayo",
            area: "Pintura",
            cor: "#5b7c99",
            bio: "Nascida em Recife em 1989, Rayana Rayo desenvolve pinturas inspiradas em paisagens, organismos vegetais e experiências pessoais. Sua produção cria universos visuais que remetem a ilhas, montes, paisagens aquáticas e seres da natureza. A artista utiliza a pintura como forma de materializar memórias, desejos e experiências cotidianas.",
            cv: [
                "2023 – Invenção dos Reinos, Oficina Francisco Brennand, Recife",
                "2025 – A Terra, o Fogo, a Água e os Ventos, Instituto Tomie Ohtake, São Paulo",
                "Obras no acervo da Pinacoteca de São Paulo e do REC Cultural, Recife"
            ]
        },
        {
            id: "rodrigo-cass",
            nome: "Rodrigo Cass",
            area: "Pintura e arte contemporânea",
            cor: "#5b7c99",
            bio: "Nascido em São Paulo em 1983, Rodrigo Cass desenvolveu uma produção que dialoga com a tradição construtiva brasileira e as experimentações artísticas das décadas de 1960 e 1970. Trabalha com pintura, relevos e vídeo, explorando as relações entre superfície, volume, cor e espaço por meio de materiais como concreto, fibra de vidro e linho.",
            cv: [
                "2025 – A Joyner/Giuffrida Visiting Artist Program, Nevada Museum of Art, Estados Unidos",
                "2025 – 13ª Bienal do Mercosul, Porto Alegre",
                "Obras nas coleções do Centre Georges Pompidou, Museu de Arte Moderna de São Paulo e Museu de Arte da Pampulha"
            ]
        },
        {
            id: "rose-afefe",
            nome: "Rose Afefé",
            area: "Instalação e pintura",
            cor: "#5b7c99",
            bio: "Nascida em Varzedo, Bahia, em 1988, Rose Afefé desenvolve trabalhos que partem de memórias da infância e da relação com a natureza. Sua produção transita entre instalação, pintura e fotografia. Em 2018, iniciou a construção de Terra Afefé, uma microcidade em escala humana feita de terra e adobe, concebida como espaço de encontro, convivência e valorização dos saberes locais.",
            cv: [
                "2018 – Início do projeto Terra Afefé, na zona rural de Ibicoara, Chapada Diamantina",
                "Participação no 39º Panorama da Arte Brasileira, MAM São Paulo"
            ]
        },
        
        {
            id: "tarik-kiswanson",
            nome: "Tarik Kiswanson",
            area: "Artes visuais e prática interdisciplinar",
            cor: "#8b6f9c",
            bio: "Nascido em Halmstad, na Suécia, em 1986, Tarik Kiswanson é um artista visual de ascendência palestina que vive e trabalha em Paris, França. Sua prática interdisciplinar explora temas como deslocamento, memória, identidade, metamorfose e pertencimento. Trabalhando com escultura, vídeo, performance e escrita, o artista investiga as relações entre experiências pessoais e histórias coletivas de ruptura, perda e regeneração.",
            destaques: [
                "Bacharel em Belas Artes pela Central Saint Martins – University of the Arts London, em 2010",
                "Mestre em Belas Artes pela École Nationale Supérieure des Beaux-Arts de Paris, em 2014",
                "2023 — Vencedor do Prêmio Marcel Duchamp, concedido pelo Centre Pompidou, França",
                "2025 — Exposição individual Limiar, no Instituto Tomie Ohtake, São Paulo",
                "2025 — Exposição individual na Fundação Iberê Camargo, Porto Alegre",
                "Participações em exposições e bienais internacionais, incluindo Centre Pompidou, Bienal de Lyon e Performa Biennial"
            ]
        },
        {
            id: "thais-muniz",
            nome: "Thaís Muniz",
            area: "Fotografia, performance e instalação",
            cor: "#5b7c99",
            bio: "Nascida em Feira de Santana, Bahia, em 1985, Thaís Muniz é mestra em Arte e Pesquisa Colaborativa pelo Dún Laoghaire Institute of Art, Design and Technology, na Irlanda. Sua prática investiga identidade, memória, deslocamento e pertencimento, utilizando fotografia, performance, instalação, filmes e processos de aprendizado coletivo.",
            cv: [
                "Mestrado em Arte e Pesquisa Colaborativa, Dún Laoghaire Institute of Art, Design and Technology, Irlanda",
                "2024 – Rites of Care, Curse and Comfort, Sirius Arts Centre, Irlanda",
                "2024 – Reshape, Cork Printmakers Studio Gallery, Irlanda"
            ]
        },
        {
            id: "ygor-landarin",
            nome: "Ygor Landarin",
            area: "Artes visuais e pesquisa",
            cor: "#5b7c99",
            bio: "Nascido em Uruguaiana, Rio Grande do Sul, em 1995, Ygor Landarin desenvolve uma pesquisa que aproxima arte e arqueologia, investigando memórias e heranças visuais relacionadas à cidade onde cresceu. Sua produção utiliza abstrações inspiradas em concheiros e sambaquis para explorar tempo, permanência e transformação.",
            cv: [
                "Formação na Escola de Artes Visuais do Parque Lage",
                "Desde 2017 – Atuação na equipe de conservação e memória do Instituto Brígida Baltar",
                "2024 – Anozero: Bienal de Coimbra, Portugal",
                "2025 – Manguezal, Centro Cultural Banco do Brasil, Rio de Janeiro",
                "Obras na coleção do Museu de Arte do Rio"
            ]
        },
    ],

    exposicoes: [
        {
            id: "exposicao-panorama-39",
            nome: "39º Panorama da Arte Brasileira: Depois que tudo foi dito",
            area: "Arte contemporânea",
            artistas: [
                "allan-weber",
                "amori",
                "ana-claudia-almeida",
                "andre-felipe-cardoso",
                "anti-ribeiro",
                "arora",
                "barbara-banida",
                "biarritzzz",
                "carolina-cordeiro",
                "caroline-ricca-lee",
                "chacha-barja",
                "darks-miranda",
                "emer-freire",
                "fykya-pankararu",
                "gilson-plano",
                "helo-sanvoy",
                "iagor-peres",
                "josi",
                "jota-mombaca",
                "kuenan-mayu",
                "lia-d-castro",
                "lita-cerqueira",
                "marcelo-conceicao",
                "moacir",
                "nazas",
                "osvaldo-gaia",
                "oto-ferreira",
                "rafael-chavez",
                "rayana-rayo",
                "rodrigo-cass",
                "rose-afefe",
                "thais-muniz",
                "ygor-landarin"
            ],
            curadoria: "Diane Lima",
            local: "Museu de Arte Moderna de São Paulo – Parque Ibirapuera",
            periodo: "12.09.2026 – 10.01.2027",
            descricao: "Em sua 39ª edição, o Panorama da Arte Brasileira investiga os caminhos da produção artística contemporânea a partir de novas perspectivas sobre representação, imaginação e questões raciais.",
            texto: [
                "Intitulado Depois que tudo foi dito, o 39º Panorama da Arte Brasileira, sob a curadoria de Diane Lima, questiona para onde a produção artística tem transbordado na busca por ampliar os limites da representação estética por meio de um exercício radical de imaginação.",
                
                "O projeto curatorial examina como as transformações epistemológicas das últimas décadas, impulsionadas pelas demandas por reparação racial e pelas conquistas das políticas afirmativas, reconfiguraram a arte brasileira e seus modos de expressão.",
                
                "A exposição propõe uma reflexão sobre o futuro da arte brasileira, considerando seu passado, os modos como suas obras são observadas e descritas e, sobretudo, as práticas artísticas das próximas gerações.",
                
                "Inspirada em questões filosóficas formuladas por Denise Ferreira da Silva, a mostra convida o público a imaginar novas possibilidades para além das narrativas historicamente construídas sobre a violência colonial e racial.",
                
                "A partir da ideia de ler a arte como confronto, Diane Lima reúne artistas cujas práticas poéticas e experimentações apontam para movimentos coletivos de transformação, imaginação e liberação."
            ],
            visita: "Terça a domingo, das 10h às 18h. Museu de Arte Moderna de São Paulo, Parque Ibirapuera, São Paulo.",
            creditos: "Fotografias: Ding Musa e Estúdio em Obra.",
            status: true,
            cor: "#8C3B3B",
            imagens: ["img/expo39.png"],
            alt: "Vista da exposição 39º Panorama da Arte Brasileira: Depois que tudo foi dito, no Museu de Arte Moderna de São Paulo."
        },

        {
            id: "exposicao-exemplo-4",
            nome: "Tarik Kiswanson: Limiar",
            area: "Instalação, Escultura",
            artistas: ["tarik-kiswanson"],
            curadoria: "Cauê Alves e Paulo Miyada",
            local: "Instituto Tomie Ohtake, Pinheiros, São Paulo",
            periodo: "03.09.2025 a 25.01.2026",
            descricao: "Exposição individual do artista Tarik Kiswanson que aborda temas como deslocamento, memória, ausência e transformação por meio de uma instalação concebida especialmente para o espaço expositivo.",
            texto: [
                "Como parte da Temporada França-Brasil 2025, o projeto Limiar foi inicialmente planejado para a Sala de Vidro do MAM São Paulo. Devido ao atraso na reforma da marquise do Parque Ibirapuera, a exposição foi realizada em parceria com o Instituto Tomie Ohtake, sendo adaptada à arquitetura de sua sala circular.",
                "A instalação reúne objetos que evocam corpos e instituições, como uma cadeira de escritório de imigração e mobiliários religiosos do século XIX. Esses elementos remetem a experiências de exílio, colonização, deslocamento e pertencimento.",
                "A obra propõe uma reflexão sobre aquilo que está ausente, mas permanece presente por meio da memória. A experiência do visitante é construída gradualmente, por meio de um percurso que revela diferentes perspectivas da instalação."
            ],
            visita: "Entrada gratuita durante o período expositivo.",
            creditos: "Imagens: Everton Ballardin e Ana Pigosso.",
            status: true,
            cor: "#e3262e",
            imagens: ["img/expo1.jpg"],
            alt: "Instalação artística Limiar, de Tarik Kiswanson, apresentada no Instituto Tomie Ohtake."
        },


        {
            id: "FAAP", nome: "FAAP na coleção do MAM: a formação do artista", area: "Pintura, Escultura",
            artistas: ["barbara-banida",
                "biarritzzz",
                "carolina-cordeiro",
                "caroline-ricca-lee",
                "chacha-barja",
                "darks-miranda",
                "emer-freire",
                "fykya-pankararu",
                "gilson-plano",
                "helo-sanvoy",], curadoria: "Caue Alves e Marcos Moraes",
            local: "FAAP, São Paulo", periodo: "03.09.2026 a 25.11.2026",
            descricao: "A exposição é um convite para que o público perceba as ressonâncias e as potencialidades da relação entre museu e escola.",
            texto: [
                "FAAP na coleção do MAM: a formação do artista aborda o modo como ambas as instituições irradiam saberes, abrigam rupturas e acompanham os movimentos da arte brasileira. Ao mesmo tempo, reafirma a formação como uma travessia contínua, seja no ensino formal, como na graduação ou na pós-graduação na FAAP, seja a partir de processos de mediação cultural dos museus, como o Educativo MAB e o MAM Educativo, sendo ampliada pelos processos de residência artística, no Brasil e no exterior, programas realizados por ambas as instituições. Mais do que compreender a formação como aprendizado teórico, técnico e de linguagens artísticas, trata-se de estimular o diálogo com o mundo contemporâneo e o contato direto com a arte.",
                "A exposição é um convite para que o público perceba as ressonâncias e as potencialidades da relação entre museu e escola. No Salão Cultural do MAB FAAP, habitado pela coleção do MAM, é possível reconhecer, em cada conjunto de obras, o diálogo entre as diferentes gerações que passaram pelos cursos vinculados à Fundação e que estão presentes tanto na história da arte contemporânea como na coleção do Museu. A formação em arte é um campo de invenção contínua em que o pensamento e o ensino se renovam mutuamente, sempre em movimento.",
                "O recorte curatorial destaca artistas que passaram pela FAAP – como estudantes ou como professores – e cuja presença no acervo do MAM revela o entrelaçamento de percursos. Cada obra testemunha como o Museu acolheu, reconheceu e projetou práticas que, em muitos casos, tiveram seus primeiros ensaios nos ateliês e nas salas de aula. Assim, a mostra desenha um circuito afetivo e histórico: da formação inicial ao reconhecimento institucional, do ambiente escolar ao espaço museológico."
            ],
            visita: "Entrada gratuita durante o período expositivo.",
            creditos: "Por Estúdio em obra",
            status: false, cor: "#e3262e", imagens: ["img/expo4.jpg"], alt: "Imagem da exposição Exposição Exemplo Um"
        },
        {
            id: "Mire_veja", nome: "Mire Veja: MAM São Paulo visita o SESC Bom Retiro", area: "Fotografia",
            artistas: ["fykya-pankararu",
                "gilson-plano",
                "helo-sanvoy",
                "iagor-peres",
                "josi",
                "jota-mombaca",
                "kuenan-mayu",
                "lia-d-castro",
                "lita-cerqueira",
                "marcelo-conceicao",
                "moacir",
                "nazas",
                "osvaldo-gaia",
                "oto-ferreira",], curadoria: "Mirela Estelles e Valquíria Prates",
            local: "Parque Ibirapuera, São Paulo", periodo: "Em cartaz até 30.01.2027",
            descricao: "O convite aos visitantes da mostra passa por dois questionamentos enfrentados diariamente nas salas de trabalho de instituições culturais",
            texto: ["A exposição Mire Veja: MAM São Paulo visita o Sesc Bom Retiro nasce do encontro entre obras do Museu de Arte Moderna de São Paulo e do Acervo Sesc de Arte Brasileira a partir de uma pergunta desafiadora: como tornar a arte uma experiência pública? Ao deslocar trabalhos de um museu para o cotidiano de uma instituição cultural múltipla como o Sesc, a mostra partilha produções de arte contemporânea, estruturas de mediação que sustentam as exposições e modos de organizar, cuidar, narrar e tornar visível um conjunto de escolhas. A cada mudança de contexto, as obras dessas coleções criam novas relações e evidenciam que, para qualquer pessoa, perceber a arte é também fruto de vivências e decisões institucionais e de formas de mediação, que nos levam a perguntas como: quem define o que e como mostrar? Quando e a partir de onde somos chamados para conversar com as produções e sobre elas?"],
            visita: "Informações de visitação.", creditos: "Por Alberto da Veiga",
            status: true, cor: "#2b4c7e", imagens: ["img/expo2.jpg"], alt: "Imagem da exposição Exposição Exemplo Dois"
        },
        {
            id: "MAM Pinacoteca", nome: "MAM São Paulo na Pinacoteca do Ceará", area: "Pintura, Fotografia",
            artistas: ["carolina-cordeiro",
                "caroline-ricca-lee",
                "chacha-barja",], curadoria: "Cauê Alves, curador do MAM São Paulo, e Miguel Chaia, curador da Pinacoteca do Ceará.",
            local: "Parque Ibirapuera, São Paulo", periodo: "02.jan.2026 – 25.jan.2026",
            descricao: "Exposição encerrada, mantida no arquivo do museu.",
            texto: ["Dando continuidade à parceria entre o Museu de Arte Moderna de São Paulo e a Pinacoteca do Ceará, a mostra de vídeos Corpo e cidade em movimento parte da doação da coleção de Vera e Miguel Chaia para o MAM em 2025. A curadoria foi realizada em diálogo com Miguel Chaia e o resultado é quase um filme. Utilizamos critérios semelhantes às de uma exposição de objetos, colocando lado a lado obras para criar novas relações e outros significados. A mostra tem a especificidade de um filme, já que está centrada na noção de “montagem”, em que uma sequência de vídeos autônomos dialogam um com o outro formando um grande conjunto inusitado."],
            visita: "", creditos: "Por Marina Paixão.",
            status: false, cor: "#d9a441", imagens: ["img/expo3.jpg"], alt: "Imagem da exposição Exposição Exemplo Três"
        }
    ],


    obras: [
        {
            id: "obra-allan-weber",
            nome: "Sem título — Série Traficando arte",
            artista: "allan-weber",
            exposicao: "exposicao-panorama-39",
            area: "Assemblage",
            ano: "2022/2026",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Obra da série Traficando arte, na qual Allan Weber transforma objetos e materiais cotidianos em composições que dialogam com as dinâmicas sociais e urbanas.",
            cor: "#5b7c99",
            imagem: "img/obras/allan-weber.jpg",
            alt: "Obra Sem título, da série Traficando arte, de Allan Weber"
        },
        {
            id: "obra-amori",
            nome: "O fogo interior",
            artista: "amori",
            exposicao: "exposicao-panorama-39",
            area: "Escultura",
            ano: "2026",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Obra que integra a pesquisa de Amorí sobre matéria, transformação e processos de combustão, explorando o fogo como elemento simbólico e material.",
            cor: "#c8553d",
            imagem: "img/obras/amori.jpg",
            alt: "Obra O fogo interior, de Amorí"
        },
        {
            id: "obra-ana-claudia-almeida",
            nome: "Todo santo dia, pois todo dia é santo",
            artista: "ana-claudia-almeida",
            exposicao: "exposicao-panorama-39",
            area: "Artes visuais",
            ano: "2026",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "A obra articula matéria, memória e cotidiano, explorando relações entre experiências individuais e elementos simbólicos presentes na vida diária.",
            cor: "#7a8450",
            imagem: "img/obras/ana-claudia-almeida.jpg",
            alt: "Obra Todo santo dia, pois todo dia é santo, de Ana Cláudia Almeida"
        },
        {
            id: "obra-andre-felipe-cardoso",
            nome: "Vista da cama de pouso",
            artista: "andre-felipe-cardoso",
            exposicao: "exposicao-panorama-39",
            area: "Artes visuais",
            ano: "2026",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Parte de um conjunto de trabalhos que dialoga com território, memória, paisagem e saberes ligados à experiência quilombola e rural.",
            cor: "#5b7c99",
            imagem: "img/obras/andre-felipe-cardoso.jpg",
            alt: "Obra Vista da cama de pouso, de André Felipe Cardoso"
        },
        {
            id: "obra-anti-ribeiro",
            nome: "Circuito residual 9",
            artista: "anti-ribeiro",
            exposicao: "exposicao-panorama-39",
            area: "Instalação",
            ano: "2026",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Trabalho que integra a pesquisa audiovisual e experimental de Anti Ribeiro, articulando imagem, som e investigação de narrativas e materialidades.",
            cor: "#7a8450",
            imagem: "img/obras/anti-ribeiro.jpg",
            alt: "Obra Circuito residual 9, de Anti Ribeiro"
        },
        {
            id: "obra-arora",
            nome: "π (pi)",
            artista: "arora",
            exposicao: "exposicao-panorama-39",
            area: "Pintura",
            ano: "2026",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Obra que integra a pesquisa de Arorá sobre matéria, formas e relações de aproximação entre o público e os elementos que compõem o trabalho.",
            cor: "#d9a441",
            imagem: "img/obras/arora.jpg",
            alt: "Obra π (pi), de Arorá"
        },
        {
            id: "obra-barbara-banida",
            nome: "Só as monstras respirarão embaixo d’água",
            artista: "barbara-banida",
            exposicao: "exposicao-panorama-39",
            area: "Cerâmica e pintura",
            ano: "2024",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "A obra dialoga com a pesquisa da artista sobre ecologia especulativa, ficção e criação de imaginários que desafiam as formas convencionais de pensar a natureza.",
            cor: "#5b7c99",
            imagem: "img/obras/barbara-banida.jpg",
            alt: "Obra Só as monstras respirarão embaixo d’água, de Bárbara Banida"
        },
        {
            id: "obra-biarritzzz",
            nome: "Castelinho de Areia 4, 5, 6, 7 e 8",
            artista: "biarritzzz",
            exposicao: "exposicao-panorama-39",
            area: "Arte digital e multimídia",
            ano: "2026",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Conjunto de trabalhos que integra a investigação da artista sobre linguagens digitais, imagens e construção de imaginários contemporâneos.",
            cor: "#c8553d",
            imagem: "img/obras/biarritzzz.jpg",
            alt: "Conjunto Castelinho de Areia, de biarritzzz"
        },
        {
            id: "obra-carolina-cordeiro",
            nome: "O tempo é",
            artista: "carolina-cordeiro",
            exposicao: "exposicao-panorama-39",
            area: "Artes visuais",
            ano: "2023",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Obra que se relaciona à pesquisa da artista sobre memória, passagem do tempo e transformação de materiais e objetos.",
            cor: "#7a8450",
            imagem: "img/obras/carolina-cordeiro.jpg",
            alt: "Obra O tempo é, de Carolina Cordeiro"
        },
        {
            id: "obra-caroline-ricca-lee",
            nome: "Mercado de dádivas",
            artista: "caroline-ricca-lee",
            exposicao: "exposicao-panorama-39",
            area: "Instalação",
            ano: "2026",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Trabalho relacionado à pesquisa da artista sobre memória, arquivos pessoais e narrativas ancestrais das diásporas asiáticas no Brasil.",
            cor: "#5b7c99",
            imagem: "img/obras/caroline-ricca-lee.jpg",
            alt: "Obra Mercado de dádivas, de Caroline Ricca Lee"
        },
        {
            id: "obra-chacha-barja",
            nome: "Com o sol, através do chão, entre a água",
            artista: "chacha-barja",
            exposicao: "exposicao-panorama-39",
            area: "Escultura",
            ano: "2026",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Obra que dialoga com a pesquisa do artista sobre materialidade, corpo e espaço, explorando as possibilidades expressivas dos materiais.",
            cor: "#d9a441",
            imagem: "img/obras/chacha-barja.jpg",
            alt: "Obra Com o sol, através do chão, entre a água, de Chacha Barja"
        },
        {
            id: "obra-darks-miranda",
            nome: "Litoral",
            artista: "darks-miranda",
            exposicao: "exposicao-panorama-39",
            area: "Vídeo e instalação",
            ano: "2024/2026",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Parte de um conjunto de trabalhos que explora as relações entre imagem, ficção científica, paisagem e imaginários de futuro.",
            cor: "#5b7c99",
            imagem: "img/obras/darks-miranda.jpg",
            alt: "Obra Litoral, de Darks Miranda"
        },
        {
            id: "obra-emer-freire",
            nome: "Estudo de materialidade",
            artista: "emer-freire",
            exposicao: "exposicao-panorama-39",
            area: "Escultura e instalação",
            ano: "2026",
            tecnica: "Registro demonstrativo",
            dimensoes: "Não informado",
            descricao: "Registro para composição do perfil. Inspirado na pesquisa do artista sobre materiais, transformação e experimentação escultórica.",
            cor: "#7a8450",
            imagem: "img/obras/emer-freire.png",
            alt: "Imagem provisória de obra demonstrativa de Emer Freire"
        },
        {
            id: "obra-fykya-pankararu",
            nome: "Memórias da terra",
            artista: "fykya-pankararu",
            exposicao: "exposicao-panorama-39",
            area: "Arte indígena",
            ano: "2026",
            tecnica: "Registro demonstrativo",
            dimensoes: "Não informado",
            descricao: "Registro  composição do perfil. Inspirado na relação entre arte, território e saberes tradicionais indígenas.",
            cor: "#c8553d",
            imagem: "img/obras/fykya-pankararu.jpeg",
            alt: "Imagem provisória de obra demonstrativa de Fykyá Pankararu"
        },
        {
            id: "obra-gilson-plano",
            nome: "Cintilação",
            artista: "gilson-plano",
            exposicao: "exposicao-panorama-39",
            area: "Escultura",
            ano: "2026",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Obra que integra a pesquisa de Gilson Plano sobre matéria, peso, ficção e encantamento, utilizando elementos e materiais do cotidiano.",
            cor: "#d9a441",
            imagem: "img/obras/gilson-plano.jpg",
            alt: "Obra Cintilação, de Gilson Plano"
        },
        {
            id: "obra-helo-sanvoy",
            nome: "Parabrigar",
            artista: "helo-sanvoy",
            exposicao: "exposicao-panorama-39",
            area: "Instalação",
            ano: "2022/2025",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Trabalho que integra a investigação do artista sobre materiais, processos e experimentações de linguagem, explorando relações entre espaço e experiência.",
            cor: "#5b7c99",
            imagem: "img/obras/helo-sanvoy.jpg",
            alt: "Obra Parabrigar, de Helô Sanvoy"
        },
        {
            id: "obra-iagor-peres",
            nome: "HZ X",
            artista: "iagor-peres",
            exposicao: "exposicao-panorama-39",
            area: "Escultura e instalação",
            ano: "2026",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Obra que integra a pesquisa de Iagor Peres sobre materialidade, ambiente e transformação, considerando as relações entre corpo, matéria e espaço.",
            cor: "#7a8450",
            imagem: "img/obras/iagor-peres.jpg",
            alt: "Obra HZ X, de Iagor Peres"
        },
        {
            id: "obra-josi",
            nome: "Raízes e memórias",
            artista: "josi",
            exposicao: "exposicao-panorama-39",
            area: "Artes visuais",
            ano: "2026",
            tecnica: "Registro demonstrativo",
            dimensoes: "Não informado",
            descricao: "Registro para composição do perfil. Inspirado na pesquisa da artista sobre saberes manuais, natureza e materiais orgânicos.",
            cor: "#c8553d",
            imagem: "img/obras/josi.jpeg",
            alt: "Imagem provisória de obra demonstrativa de Josi"
        },
        {
            id: "obra-jota-mombaca",
            nome: "Um dia vou voltar",
            artista: "jota-mombaca",
            exposicao: "exposicao-panorama-39",
            area: "Arte interdisciplinar",
            ano: "2026",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Trabalho que dialoga com a pesquisa da artista sobre memória, deslocamento, imaginação e possibilidades de construção de outros futuros.",
            cor: "#5b7c99",
            imagem: "img/obras/jota-mombaca.jpg",
            alt: "Obra Um dia vou voltar, de Jota Mombaça"
        },
        {
            id: "obra-kuenan-mayu",
            nome: "Territórios de memória",
            artista: "kuenan-mayu",
            exposicao: "exposicao-panorama-39",
            area: "Arte indígena",
            ano: "2026",
            tecnica: "Registro demonstrativo",
            dimensoes: "Não informado",
            descricao: "Registro para composição do perfil. Inspirado na pesquisa da artista sobre espiritualidade, território e saberes ancestrais indígenas.",
            cor: "#7a8450",
            imagem: "img/obras/kuenan-mayu.jpeg",
            alt: "Imagem provisória de obra demonstrativa de Kuenan Mayu"
        },
        {
            id: "obra-lia-d-castro",
            nome: "Lia D Troia — Série Boi de Piranha",
            artista: "lia-d-castro",
            exposicao: "exposicao-panorama-39",
            area: "Artes visuais",
            ano: "2016/2024",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Trabalho pertencente à série Boi de Piranha, que dialoga com as investigações da artista sobre identidade, relações sociais e estruturas de poder.",
            cor: "#d9a441",
            imagem: "img/obras/lia-d-castro.jpg",
            alt: "Obra Lia D Troia, da série Boi de Piranha, de Lia D’Castro"
        },
        {
            id: "obra-lita-cerqueira",
            nome: "Conjunto de obras",
            artista: "lita-cerqueira",
            exposicao: "exposicao-panorama-39",
            area: "Fotografia",
            ano: "1976–1999",
            tecnica: "Fotografia",
            dimensoes: "Não informado",
            descricao: "Conjunto fotográfico que apresenta parte da trajetória de Lita Cerqueira e seu registro da cultura, das manifestações populares e das experiências da sociedade brasileira.",
            cor: "#5b7c99",
            imagem: "img/obras/lita-cerqueira.jpg",
            alt: "Conjunto de fotografias de Lita Cerqueira"
        },
        {
            id: "obra-marcelo-conceicao",
            nome: "Garimpo urbano",
            artista: "marcelo-conceicao",
            exposicao: "exposicao-panorama-39",
            area: "Escultura e assemblage",
            ano: "2026",
            tecnica: "Registro demonstrativo",
            dimensoes: "Não informado",
            descricao: "Registro para composição do perfil. Inspirado na prática do artista de transformar materiais encontrados nas ruas em estruturas tridimensionais.",
            cor: "#c8553d",
            imagem: "img/obras/marcelo-conceicao.jpeg",
            alt: "Imagem provisória de obra demonstrativa de Marcelo Conceição"
        },
        {
            id: "obra-moacir",
            nome: "Sem título",
            artista: "moacir",
            exposicao: "exposicao-panorama-39",
            area: "Desenho",
            ano: "Sem data",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Desenho apresentado no Panorama que integra o universo visual de Moacir, marcado por figuras, formas simbólicas e referências à natureza e à espiritualidade.",
            cor: "#7a8450",
            imagem: "img/obras/moacir.jpg",
            alt: "Obra Sem título, de Moacir"
        },
        {
            id: "obra-nazas",
            nome: "Tecnobrega: imaginários e territórios",
            artista: "nazas",
            exposicao: "exposicao-panorama-39",
            area: "Artes visuais",
            ano: "2026",
            tecnica: "Registro demonstrativo fictício",
            dimensoes: "Não informado",
            descricao: "Registro demonstrativo fictício para composição do perfil. Inspirado na pesquisa da artista sobre tecnobrega, cultura popular e imaginários amazônicos. Substituir por uma obra confirmada.",
            cor: "#d9a441",
            imagem: "img/obras/nazas.jpeg",
            alt: "Imagem provisória de obra demonstrativa de Nazas"
        },
        {
            id: "obra-osvaldo-gaia",
            nome: "Mandíbula",
            artista: "osvaldo-gaia",
            exposicao: "exposicao-panorama-39",
            area: "Escultura",
            ano: "2018",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Obra que dialoga com a pesquisa do artista sobre estruturas, objetos e referências ao universo amazônico e à vida ribeirinha.",
            cor: "#5b7c99",
            imagem: "img/obras/osvaldo-gaia.jpg",
            alt: "Obra Mandíbula, de Osvaldo Gaia"
        },
        {
            id: "obra-oto-ferreira",
            nome: "Para onde ir quando tudo se finda",
            artista: "oto-ferreira",
            exposicao: "exposicao-panorama-39",
            area: "Escultura",
            ano: "2026",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Trabalho que integra a pesquisa de Oto Ferreira sobre madeira, matéria e referências ao cotidiano e ao sagrado afro-brasileiro.",
            cor: "#c8553d",
            imagem: "img/obras/oto-ferreira.jpg",
            alt: "Obra Para onde ir quando tudo se finda, de Oto Ferreira"
        },
        {
            id: "obra-rafael-chavez",
            nome: "Cerâmica e pintura — conjunto de trabalhos",
            artista: "rafael-chavez",
            exposicao: "exposicao-panorama-39",
            area: "Cerâmica e pintura",
            ano: "2026",
            tecnica: "Cerâmica e pintura",
            dimensoes: "Não informado",
            descricao: "Conjunto de trabalhos relacionado à pesquisa do artista sobre calor, fogo e transformação, explorando a matéria e os processos de criação.",
            cor: "#7a8450",
            imagem: "img/obras/rafael-chavez.jpeg",
            alt: "Conjunto de trabalhos de Rafael Chavez"
        },
        {
            id: "obra-rayana-rayo",
            nome: "Ilha Monstro",
            artista: "rayana-rayo",
            exposicao: "exposicao-panorama-39",
            area: "Pintura",
            ano: "2026",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Pintura que integra a criação de paisagens e organismos imaginários da artista, aproximando formas naturais, memórias e experiências subjetivas.",
            cor: "#5b7c99",
            imagem: "img/obras/rayana-rayo.jpg",
            alt: "Obra Ilha Monstro, de Rayana Rayo"
        },
        {
            id: "obra-rodrigo-cass",
            nome: "Manifestação Revolução Mística",
            artista: "rodrigo-cass",
            exposicao: "exposicao-panorama-39",
            area: "Pintura e arte contemporânea",
            ano: "2026",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Obra que se relaciona à pesquisa do artista sobre superfície, volume, cor e espaço, articulando elementos da tradição construtiva e da experimentação contemporânea.",
            cor: "#d9a441",
            imagem: "img/obras/rodrigo-cass.jpg",
            alt: "Obra Manifestação Revolução Mística, de Rodrigo Cass"
        },
        {
            id: "obra-rose-afefe",
            nome: "Posse simbólica",
            artista: "rose-afefe",
            exposicao: "exposicao-panorama-39",
            area: "Instalação",
            ano: "2025",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Trabalho que dialoga com as pesquisas da artista sobre território, memória e construção de espaços de convivência e pertencimento.",
            cor: "#7a8450",
            imagem: "img/obras/rose-afefe.jpg",
            alt: "Obra Posse simbólica, de Rose Afefé"
        },
        {
            id: "obra-thais-muniz",
            nome: "Me leve para a terra que também é minha",
            artista: "thais-muniz",
            exposicao: "exposicao-panorama-39",
            area: "Arte interdisciplinar",
            ano: "2024",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Obra que se relaciona às investigações da artista sobre identidade, memória, deslocamento e pertencimento, articulando experiências pessoais e coletivas.",
            cor: "#c8553d",
            imagem: "img/obras/thais-muniz.jpg",
            alt: "Obra Me leve para a terra que também é minha, de Thaís Muniz"
        },
        {
            id: "obra-ygor-landarin",
            nome: "Onda mãe",
            artista: "ygor-landarin",
            exposicao: "exposicao-panorama-39",
            area: "Artes visuais",
            ano: "2026",
            tecnica: "Não informado",
            dimensoes: "Não informado",
            descricao: "Obra que integra a pesquisa do artista sobre memória, arqueologia e heranças visuais, investigando relações entre tempo, permanência e transformação.",
            cor: "#5b7c99",
            imagem: "img/obras/ygor-landarin.jpg",
            alt: "Obra Onda mãe, de Ygor Landarin"
        }
    ],

    atividades: [
        {
            id: "atividade-1",
            nome: "Práticas inclusivas em arte contemporânea",
            tipo: "Ateliê Aberto",
            publico: "Pessoas com deficiência intelectual e autismo, maiores de 18 anos",
            data: "Sextas-feiras, das 14h às 16h30",
            descricao: "Programa desenvolvido em colaboração com pesquisadores da Universidade de Leeds, que promove a inclusão e a participação de pessoas com deficiência na produção artística contemporânea. Ao longo de 20 encontros presenciais, os participantes exploram linguagens como desenho, pintura, gravura, escultura, ready-made e instalação, por meio de práticas de ateliê, conversas, visitas culturais e acompanhamento artístico. Com Leonardo Sassaki e Rafael Mariposa. Gratuito, mediante processo seletivo e com vagas limitadas."
        },
        {
            id: "atividade-2",
            nome: "Em Contos – Escrita Criativa",
            tipo: "Ateliê Aberto",
            publico: "Público interessado em literatura e escrita criativa",
            data: "Sextas-feiras, das 10h às 12h",
            descricao: "Curso voltado à criação e análise de contos curtos, com foco na escrita autoral, sensível e crítica. Explora estrutura narrativa, personagens e estilo, estimulando a escuta coletiva e a ampliação do repertório literário. Busca promover a leitura, a diversidade e a autoestima por meio da escrita coletiva e da valorização de perspectivas sociais, culturais e raciais nas narrativas. Com Plínio Camillo. Gratuito."
        },
        {
            id: "atividade-3",
            nome: "Processos de criação em performance",
            tipo: "Ateliê Aberto",
            publico: "Pessoas interessadas em arte, teatro, dança e performance",
            data: "Terças e quintas-feiras, das 14h às 16h",
            descricao: "Espaço de experimentação e pesquisa da prática artística da performance, utilizando elementos de diferentes linguagens, como teatro, dança, música e artes visuais, na criação de cenas. Por meio de procedimentos variados, os participantes ampliam seu repertório criativo e pessoal. As experimentações individuais e coletivas procuram borrar as fronteiras preestabelecidas entre arte e vida. Com Elisa Band e Gabi Costa. Gratuito."
        }
    ]

};
