
const dadosSite = {

    // Fixed website texts (menu, buttons, filters, titles...)
    textos: {
        menu_exposicoes: "exhibitions", menu_artistas: "artists", menu_obras: "artworks",
        menu_educativo: "education", menu_sobre: "about & visit", login: "login",
        pular: "Skip to content", abrir_menu: "Open menu", aria_principal: "Main", aria_idioma: "Language",
        aria_home: "MAM – home page", fechar_detalhes: "Close details",
        titulo_index: "Museum of Modern Art of São Paulo", titulo_exposicoes: "Exhibitions",
        titulo_obras: "Artworks", titulo_artistas: "Artists", titulo_educativo: "Education", titulo_sobre: "About & visit",
        filtros_aria: "Filters", buscar_nome_artista: "Search by name or artist", buscar_artista: "Search by artist",
        digite_buscar: "Type to search", digite_nome: "Enter name", situacao: "Status", todas: "All",
        em_cartaz_opcao: "On view", encerradas_opcao: "Closed (archive)", area: "Field", limpar: "Clear filters",
        contador_exposicoes: "{n} of {total} exhibitions found",
        contador_obras: "{n} of {total} artworks found", contador_artistas: "{n} of {total} artists found",
        vazio: "Nothing found. Try another name or clear the filters.", nenhum_artista: "No artist found.",
        status_em_cartaz: "On view", status_encerrada: "Closed",
        secao_em_cartaz: "on view", todas_exposicoes: "all exhibitions",
        secao_obras: "artworks", ver_galeria: "view gallery", secao_educativo: "education", ver_programacao: "view schedule",
        secao_sobre: "about mam", saiba_mais: "learn more", ver_exposicao: "view exhibition",
        rotulo_sobre: "about", artistas_dois_pontos: "Artists:", visitacao: "Visiting hours", ingressos_oficial: "tickets on the official website",
        saiba_artistas: "learn more about our artists", ver_todas_obras: "view all artworks",
        aba_bio: "biography", aba_expo: "exhibitions", aba_cv: "cv", nada_cadastrado: "Nothing registered yet.",
        outras_exposicoes: "other exhibitions", outros_artistas: "other artists",
        obras_destaque: "featured artworks", aria_imagens: "Images of {nome}", aria_texto: "Text about {nome}",
        imagem_anterior: "Previous image", proxima_imagem: "Next image", ver_imagem: "View image {n}", obra_de: "Artwork by {nome}",
        educativo_intro: "Guided tours, workshops, school activities, and cultural inclusion initiatives.",
        educativo_inscricao: "To register, use the", educativo_canais: "museum's official channels",
        visite: "visit", ingressos_informacoes: "tickets & information", site_oficial: "official website", instagram: "instagram",
        traduzindo: "Translating content…",
        login_titulo: "Log in", login_usuario: "Username", login_senha: "Password", login_entrar: "Log in",
        login_campos: "Please enter both username and password.", login_erro_titulo: "Unable to log in",
        login_erro: "Invalid username or password. Check your details and try again.",
        login_tentar_novamente: "Try again", login_fechar: "Close", ola_usuario: "Hello, {nome}", sair: "log out",
        como_fizemos: "How we made it", titulo_como_fizemos: "How we made it", como_fizemos_e: "and",
        adicionar: "add", adicionar_exposicao: "Add exhibition", adicionar_artista: "Add artist", adicionar_obra: "Add artwork",
        adicionar_dica: "Write the content in Portuguese: the English version is translated automatically.",
        adicionar_obrigatorio: "Fields marked with * are required.",
        adicionar_erro_salvar: "Unable to save in this browser. Check if browser storage is enabled.",
        salvar: "Save", limpar_formulario: "Clear", campo_obrigatorio: "Please fill out this field.", escolha: "Choose…", nenhuma: "None",
        campo_nome: "Name", campo_titulo: "Title", campo_area: "Field (separate with commas)", campo_cor: "Accent color",
        campo_bio: "Biography", campo_cv: "CV (one item per line)", campo_artistas: "Artists", campo_artista: "Artist",
        campo_curadoria: "Curatorship", campo_local: "Location", campo_periodo: "Period", campo_descricao: "Description",
        campo_texto: "Text (one paragraph per line)", campo_visita: "Visiting information", campo_creditos: "Image credits",
        campo_imagens: "Images (one path per line, e.g., imagem/expo1.jpg)", campo_imagem: "Image (path, e.g., imagem/obra1.jpg)",
        campo_alt: "Image description (accessibility)", campo_exposicao: "Exhibition", campo_ano: "Year",
        campo_tecnica: "Medium", campo_dimensoes: "Dimensions"
    },

    museu: {
        nome: "Museum of Modern Art of São Paulo",
        endereco: "Av. Pedro Álvares Cabral, s/nº – Ibirapuera Park, São Paulo",
        horario: "Tuesday to Sunday, 10 AM to 6 PM (to be confirmed)",
        ingressos: "https://mam.org.br",
        instagram: "https://www.instagram.com/mamsaopaulo/",
        sobre: [
            "MAM brings people closer to modern and contemporary art, creating experiences that go beyond the contemplation of artworks.",
            "Exhibitions, educational activities, and projects encourage reflection, dialogue, and different ways of interpreting art.",
            "The museum is an environment for exchange and learning: it welcomes students, teachers, artists, researchers, tourists, and families."
        ]
    },

    artistas: [
        {
            id: "allan-weber",
            nome: "Allan Weber",
            area: "Contemporary art",
            cor: "#5b7c99",
            bio: "Born in Rio de Janeiro in 1992, Allan Weber is a multidisciplinary artist working with assemblage, sculpture, installation, and photography. His research stems from the social and political dynamics of urban areas, using everyday objects and historically charged materials to build poetic and social commentary. In 2020, he founded Galeria 5 Bocas and created the Tropa da Arte project, bringing artistic production closer to community life.",
            cv: [
                "2020 – Founding of Galeria 5 Bocas and creation of the Tropa da Arte project",
                "2024 – Received the SEED Award from the Prince Claus Fund",
                "2024 – Artist residency in the United Kingdom",
                "2026 – Solo exhibition at Instituto Tomie Ohtake, São Paulo"
            ]
        },
        {
            id: "amori",
            nome: "Amorí",
            area: "Sculpture and painting",
            cor: "#5b7c99",
            bio: "Born in Ribeirão, Pernambuco, in 1995, Amorí develops a practice that moves between sculpture and oil painting. She uses materials such as latex, wood, iron, and ceramics, exploring references to rural contexts in Northeast Brazil. Her work investigates relationships between matter, astronomy, archaeology, and agriculture, working with processes of accumulation, transformation, and temporality.",
            cv: [
                "2024 – Solo exhibition À medida que as estrelas colapsam, Torre Malakoff, Recife",
                "2024 – Artist residency at Solar dos Abacaxis, Rio de Janeiro",
                "2025 – Artist residency at Pivô, São Paulo"
            ]
        },
        {
            id: "ana-claudia-almeida",
            nome: "Ana Cláudia Almeida",
            area: "Painting and sculpture",
            cor: "#5b7c99",
            bio: "Born in Rio de Janeiro in 1993, Ana Cláudia Almeida creates works situated between painting and sculpture. Her production uses paints, plastics, fabrics, images, and oil sticks to build fragmented surfaces and accumulative structures. Her works explore relationships between memory, time, experience, and symbolic practices.",
            cv: [
                "2018 – Exhibition Wasapindorama, Fundação de Arte de Niterói",
                "2024 – Tadáskía and Ana Cláudia Almeida, Nevada Museum of Art, United States",
                "Works in the collections of Museu de Arte do Rio and Instituto Inhotim"
            ]
        },
        {
            id: "andre-felipe-cardoso",
            nome: "André Felipe Cardoso",
            area: "Visual arts and collage",
            cor: "#5b7c99",
            bio: "Born in 1997, André Felipe Cardoso is a descendant of the Quilombo São Félix community in Goiás. His artistic research involves knowledge tied to the land, ruralities, and the ways traditional communities endure. He works primarily with collage, using paper as a surface to record time, memory, and the transformation of landscapes.",
            cv: [
                "Artistic work at Quilombo Alto Santana, Goiás",
                "Participation in projects and research on traditional knowledge and ruralities",
                "Works in the collections of Museu da Diversidade Sexual and Museu de Artes Plásticas de Anápolis"
            ]
        },
        {
            id: "anti-ribeiro",
            nome: "Anti Ribeiro",
            area: "Audiovisual and performance",
            cor: "#5b7c99",
            bio: "Born in São Cristóvão, Sergipe, in 1995, Anti Ribeiro holds a bachelor's degree in Cinema and Audiovisual from the Federal University of Pernambuco. Her practice brings together research, creation, and education, exploring fiction, the production of imaginaries, and sensory experiences. Sound plays a central role in her works, which expand into installations, sculptures, and audiovisual experiments.",
            cv: [
                "Degree in Cinema and Audiovisual from the Federal University of Pernambuco",
                "2022 – Performance In The Tired Watering, Venice Biennale, in collaboration with Jota Mombaça",
                "Residency at Oficina Francisco Brennand, Recife",
                "Residency at Pivô Pesquisa, São Paulo",
                "Residency at Solar dos Abacaxis, Rio de Janeiro",
                "Bolsa Pampulha, Belo Horizonte"
            ]
        },
        {
            id: "arora",
            nome: "Arorá",
            area: "Painting and visual arts",
            cor: "#5b7c99",
            bio: "Born in Rio de Janeiro in 2000, Arorá develops artistic research grounded in the relationship between matter, creation, and imagination. She works with oil on canvas, colored pencils, iron, silver, pearls, and construction waste. Her works explore notions of mystery and proximity, inviting the audience to observe materials and their transformations closely.",
            cv: [
                "2023 – Os suspenses, Galpão Bela Maré, Rio de Janeiro",
                "2023 – Depois da estrela perdida, Quadra Galeria, Rio de Janeiro",
                "2025 – Abertura, Quadra Galeria, São Paulo",
                "Work included in the Calmon-Stock Collection"
            ]
        },
        {
            id: "barbara-banida",
            nome: "Bárbara Banida",
            area: "Ceramics and painting",
            cor: "#5b7c99",
            bio: "Born in Fortaleza in 1996, Bárbara Banida is an artist and curator, currently a PhD candidate in Arts at the Federal University of Ceará. Her production focuses on glazed ceramics and painting, exploring speculative ecology, visionary fiction, and imaginary territories. She creates fictional creatures and landscapes that articulate matter, desire, and regeneration.",
            cv: [
                "Master's degree in Creation Processes in Contemporary Art from the Federal University of Ceará",
                "2025 – Finalist for the Selo Mandacaru Award",
                "2025 – Labverde Award at ArtPE",
                "2026 – Nominated for the PIPA Prize"
            ]
        },
        {
            id: "biarritzzz",
            nome: "biarritzzz",
            area: "Digital and multimedia art",
            cor: "#5b7c99",
            bio: "Born in Fortaleza in 1994, biarritzzz is a transmedia artist with a degree in Social Sciences from the Federal Rural University of Pernambuco. Her research explores languages, codes, and media, utilizing digital tools, memes, and visual experimentation as poetic and political instruments. She develops works that question formats, genres, and cultural expectations.",
            cv: [
                "2019 – Bachelor's degree in Social Sciences from the Federal Rural University of Pernambuco",
                "2025 – 14th Mercosul Biennial, Porto Alegre",
                "2025 – BANTU, Museu de Arte do Rio",
                "2025 – Artes da África, MASP",
                "Master's student in Visual Arts at the Federal University of Bahia"
            ]
        },
        {
            id: "carolina-cordeiro",
            nome: "Carolina Cordeiro",
            area: "Visual arts and installation",
            cor: "#5b7c99",
            bio: "Born in Belo Horizonte in 1983, Carolina Cordeiro is a visual artist trained in Fine Arts whose research spans drawing, photography, sculpture, video, and installation. She uses everyday objects and materials such as fabrics, stitching, and zinc to investigate relationships between space, memory, and social context.",
            cv: [
                "Master's degree from the School of Fine Arts at UFRJ",
                "PhD from the School of Communications and Arts at USP",
                "2021 – Founding of Galeria de Artistas",
                "2025 – Ad Occhi Chiusi Prize, Fondazione Merz, at Artissima Fair, Italy"
            ]
        },
        {
            id: "caroline-ricca-lee",
            nome: "Caroline Ricca Lee",
            area: "Installation and visual research",
            cor: "#5b7c99",
            bio: "Born in São Paulo in 1990, Caroline Ricca Lee develops research focused on memory, archiving, and narratives of Asian diasporas in Brazil. She works with sculpture, installation, text, performance, and video, using personal archives, family photographs, and keepsakes to construct visual narratives.",
            cv: [
                "2024 – Pivô Pesquisa Residency, Brazil",
                "2024 – Recollection of Dreams, Tube Cultural Hall, Milan",
                "2024 – MOTHER/Land, Centro Cultural São Paulo",
                "2025 – IASPIS Residency, Sweden",
                "2025 – La Becque Residency, Switzerland",
                "2026 – Jan van Eyck Academie Residency, Netherlands"
            ]
        },
        {
            id: "chacha-barja",
            nome: "Chacha Barja",
            area: "Ceramics and sculpture",
            cor: "#5b7c99",
            bio: "Born in Belém in 1990, Chacha Barja holds a degree in Product Design and develops research linking body, matter, and space. His production is marked by the use of ceramics and clay, exploring actions such as suspension, falling, impact, and melting. His sculptures investigate unstable forms and the relationships between materiality and corporeality.",
            cv: [
                "Degree in Product Design",
                "2026 – O Drama da Forma, Galeria Clarabóia, São Paulo"
            ]
        },
        {
            id: "darks-miranda",
            nome: "Darks Miranda",
            area: "Video, sculpture, and performance",
            cor: "#5b7c99",
            bio: "Born in Fortaleza in 1985, Darks Miranda works with video, sculpture, performance, and installation. Her research uses montage as an artistic procedure and investigates science fiction imaginaries, questioning notions of modernization, the future, and progress. Her works articulate different languages to construct critical and experimental narratives.",
            cv: [
                "2020 – Works commissioned by Instituto Moreira Salles and Pro Helvetia",
                "2022 – FAAP Artist Residency",
                "2022 – Ópera Citoplasmática, Museu Oscar Niemeyer",
                "2025 – 14th Mercosul Biennial",
                "2025 – Winner of the PIPA Prize"
            ]
        },
        {
            id: "emer-freire",
            nome: "Emer Freire",
            area: "Sculpture and installation",
            cor: "#5b7c99",
            bio: "Born in São Paulo in 1995, Emer Freire holds a bachelor's degree in Visual Arts and is pursuing a master's degree in Visual Poetics at the University of São Paulo. His research investigates materiality through experimental processes, combining industrial and organic materials in sculptures, paintings, and installations. His works explore transformation, contamination, and metamorphosis.",
            cv: [
                "2021 – Bachelor's degree in Visual Arts",
                "Ongoing Master's in Visual Poetics at the University of São Paulo",
                "2024 – We Flee Toward the Thing We Try to Escape, Fabrica Research Center, Italy"
            ]
        },
        {
            id: "fykya-pankararu",
            nome: "Fykyá Pankararu",
            area: "Ceramics and performance",
            cor: "#5b7c99",
            bio: "Born in São Paulo in 1999, Fykyá Pankararu has lived since childhood in the Pankararu Indigenous Territory in Tacaratu, Pernambuco. A multifaceted artist, he works as an art educator, singer, composer, performer, screenwriter, cultural producer, and ceramicist. His production engages with the traditional knowledge and cultural expressions of his people.",
            cv: [
                "Direction of the musical theater group Coco das Antigas",
                "2024 – Invenção dos Reinos, Oficina Francisco Brennand, Recife",
                "Work in art-education and cultural production projects"
            ]
        },
        {
            id: "gilson-plano",
            nome: "Gilson Plano",
            area: "Sculpture and installation",
            cor: "#5b7c99",
            bio: "Born in Goiânia in 1988, Gilson Plano develops sculptural research rooted in the relationship between objects, materials, actions, and narratives. His production investigates the Brazilian imaginary and ideas of weight, fiction, and enchantment, using construction materials and elements from historic buildings.",
            cv: [
                "2021 – Como erguer tempestades, Centro Cultural São Paulo",
                "2024 – Misterioso Laço, Quadra Galeria, São Paulo",
                "2025 – Sem Obstáculo, Auroras, São Paulo",
                "Works in public and private collections"
            ]
        },
        {
            id: "helo-sanvoy",
            nome: "Helô Sanvoy",
            area: "Visual arts and performance",
            cor: "#5b7c99",
            bio: "Born in Goiânia in 1985, Helô Sanvoy holds a master's degree from the School of Communications and Arts at the University of São Paulo and a degree in Visual Arts from the Federal University of Goiás. He has been a member of the performance collective Grupo EmpreZa since 2011. His research explores experimentation with materials, processes, languages, and supports.",
            cv: [
                "2014 – Solo exhibitions at Museu de Arte Contemporânea de Goiás and Casa de Cultura da América Latina, Brasília",
                "2020 – 30th Exhibition Program at Centro Cultural São Paulo",
                "2022 – Project Season at Paço das Artes",
                "2022 – ABCA Award, Central-West Regional Highlights",
                "2023 – PIPA Prize",
                "2023 – Direito à Forma, Instituto Inhotim",
                "2023 – DOS BRASIS, Sesc Belenzinho"
            ]
        },
        {
            id: "iagor-peres",
            nome: "Iagor Peres",
            area: "Sculpture and installation",
            cor: "#5b7c99",
            bio: "Born in Rio de Janeiro in 1995, Iagor Peres creates sculptures and installations that investigate the relationship between matter, environment, and audience. His research considers factors such as humidity, temperature, and material transformation, while questioning social mechanisms that produce differences and inequalities. His background in dance also informs the presence of the body in his works.",
            cv: [
                "2024 – Entresól, Pols cultural space, Valencia, Spain",
                "2024 – Adiar a Noite, Futuros – Arte e Tecnologia, Rio de Janeiro"
            ]
        },
        {
            id: "josi",
            nome: "Josi",
            area: "Visual arts and painting",
            cor: "#5b7c99",
            bio: "Born in Itamarandiba, Minas Gerais, in 1983, Josi holds bachelor's degrees in Literature from the Federal University of Minas Gerais and in Fine Arts from the State University of Minas Gerais. Her production stems from knowledge tied to handcraft and uses elements such as clay, roots, bark, seeds, and natural pigments. Her work bridges everyday practices, memory, and artistic processes.",
            cv: [
                "2022 – PIPA Prize",
                "2022 – 8th Instituto Tomie Ohtake Arts Award, Women's Edition",
                "2022 – Quarar Reverso, Casa Fiat de Cultura, Belo Horizonte",
                "2024 – Grains of Water, Drops of Earth, Mendes Wood DM, New York"
            ]
        },
        {
            id: "jota-mombaca",
            nome: "Jota Mombaça",
            area: "Performance and interdisciplinary art",
            cor: "#5b7c99",
            bio: "Born in Natal in 1991, Jota Mombaça is an interdisciplinary artist whose work articulates poetry, critical theory, and performance. Her research addresses anticolonial issues, gender disobedience, memory, and resistance. Through writing, visionary fiction, and performative actions, she builds reflections on power structures and possibilities for imagining other futures.",
            cv: [
                "2019 – Publication of the book Não Vão Nos Matar Agora, EGEAC, Portugal",
                "2020 – Pernod Ricard Fellowship, Paris",
                "2020 – Writer-in-residence at Nottingham Contemporary, United Kingdom",
                "2021 – Publication of Não Vão Nos Matar Agora, Editora Cobogó, Brazil",
                "2022 – Performance In The Tired Watering, Venice Biennale, in collaboration with Anti Ribeiro"
            ]
        },
        {
            id: "kuenan-mayu",
            nome: "Kuenan Mayu",
            area: "Painting and Indigenous art",
            cor: "#5b7c99",
            bio: "Born in 2003 in the Tikuna Feijoal Indigenous Territory in Amazonas, Kuenan Mayu is of Tikuna and Tariana descent. Her production investigates Indigenous modes of existence and spirituality, using forest materials such as tururi bark cloth as an artistic support. She works with painting, installation, performance, and orality, understanding art as a space for healing, protection, and valuing ancestral knowledge.",
            cv: [
                "2024 – Delírio Tropical, Pinacoteca do Ceará, Fortaleza",
                "2025 – 2nd Biennial of the Amazons: Verde-distância, Belém"
            ]
        },
        {
            id: "lia-d-castro",
            nome: "Lia D’Castro",
            area: "Visual arts and research",
            cor: "#5b7c99",
            bio: "Born in Martinópolis, São Paulo, in 1978, Lia D’Castro works as a visual artist, mediator, researcher, and lecturer. Her practice investigates issues related to race, class, gender, and sexuality, using listening and dialogue as tools for reflection. Her works move between painting, research, and projects that question social relations and power structures.",
            cv: [
                "2024 – Lia D Castro: Em Todo e Nenhum Lugar, MASP",
                "Lectures and research activities in the cities of Vevey and Lausanne, Switzerland"
            ]
        },
        {
            id: "lita-cerqueira",
            nome: "Lita Cerqueira",
            area: "Photography",
            cor: "#5b7c99",
            bio: "Born in Salvador in 1952, Lita Cerqueira is a self-taught photographer recognized for her work documenting Black Brazilian culture. She began her professional career at age nineteen and, since the 1970s, has produced photographs documenting cultural manifestations, architecture, music, and major figures of Brazilian culture.",
            cv: [
                "1976 – Festas Populares da Bahia e Arquitetura no Centro Histórico de Salvador",
                "2009 – A Fotografia como Eu Sou, Pinacoteca de São Paulo",
                "2021 – Featured in ZUM Magazine #20, Instituto Moreira Salles",
                "2026 – Ofício: Luz: Lita Cerqueira: Direito de Olhar, Sesc Pompeia"
            ]
        },
        {
            id: "marcelo-conceicao",
            nome: "Marcelo Conceição",
            area: "Sculpture and assemblage",
            cor: "#5b7c99",
            bio: "Born in Niterói in 1966, Marcelo Conceição is a self-taught artist who describes himself as an urban prospector. His work transforms materials found on the streets into three-dimensional structures and sculptures. His career is marked by keen observation of everyday life and the ability to turn discarded objects into new artistic possibilities.",
            cv: [
                "2023 – Transvendo o Mundo, Museu Janete Costa, Niterói",
                "2023–2024 – Deslocamentos e Travessias, Museu do Pontal, Rio de Janeiro",
                "2025 – Ensaio Aberto, Tropigalpão, Rio de Janeiro"
            ]
        },
        {
            id: "moacir",
            nome: "Moacir",
            area: "Outsider art and drawing",
            cor: "#5b7c99",
            bio: "Moacir Soares de Faria was born in Alto Paraíso de Goiás in 1954 and passed away in 2025. An artist of Quilombola origin, he built a singular body of work inspired by the unconscious, nature, and spirituality. Also known as Nô, he developed a distinct visual universe combining human, animal, plant, and symbolic elements. His production is especially noted for his use of wax crayons on paper.",
            cv: [
                "1980s – Development of his artistic language and drawing production",
                "2005 – Documentary Moacir: Arte Bruta, directed by Walter Carvalho",
                "Participation in the 39th Panorama of Brazilian Art, MAM São Paulo"
            ]
        },
        {
            id: "nazas",
            nome: "Nazas",
            area: "Visual arts and research",
            cor: "#5b7c99",
            bio: "Born in Ourém, Pará, in 1997, Nazas is a visual artist, researcher, and art educator. Since 2017, she has conducted research on tecnobrega, exploring its aesthetics, cultural technologies, and popular expressions. Her work reinterprets symbols and languages from this universe, addressing identity, affection, memory, and belonging.",
            cv: [
                "2024 – Insurgências e o Contraponto do Longe, Centro Cultural Bienal das Amazônias",
                "2025 – Complexo Brasil, Lisbon",
                "2025 – Nominated for the PIPA Prize"
            ]
        },
        {
            id: "osvaldo-gaia",
            nome: "Osvaldo Gaia",
            area: "Sculpture and installation",
            cor: "#5b7c99",
            bio: "Born in Belém in 1961, Osvaldo Gaia develops research inspired by the Amazonian universe and the structures of riverside life. His production addresses social, architectural, and economic questions related to flows, origins, and identities. He works with small objects, sculptures, installations, and urban interventions.",
            cv: [
                "2024 – Transcendências, Museu de Arte Moderna Aloísio Magalhães, Recife",
                "2025 – 2nd Biennial of the Amazons: Verde-distância, Belém",
                "Works in the collections of Museu de Arte de Belém, Museu de Arte de Santa Catarina, and Museu de Arte do Rio"
            ]
        },
        {
            id: "oto-ferreira",
            nome: "Oto Ferreira",
            area: "Sculpture and artistic woodworking",
            cor: "#5b7c99",
            bio: "Born in Serrinha, Bahia, in 1995, Oto Ferreira is an artist, luthier, and violinist. His research uses wood and materials sourced from tree prunings, exchanges, and construction sites, transforming them into sculptures and visual compositions. His work combines painting, materiality, and references to everyday life and the Afro-Brazilian sacred.",
            cv: [
                "2022 – Encruzilhada, Museu de Arte Moderna da Bahia, Salvador",
                "2024 – Novo Lote, Museu de Arte Contemporânea da Bahia, Salvador",
                "2025 – Artist residency at Domo Damo, São Paulo",
                "2025 – Àjò, Galeria Verve, São Paulo"
            ]
        },
        {
            id: "rafael-chavez",
            nome: "Rafael Chavez",
            area: "Ceramics and painting",
            cor: "#5b7c99",
            bio: "Born in São Mamede, Paraíba, in 1996, Rafael Chavez is a multi-artist working between the interior of Paraíba and São Paulo. His research starts from heat and fire as principles of transformation, exploring relationships between memory, time, and displacement. He creates ceramic sculptures and paintings using a wood-fired kiln built in the Caatinga region.",
            cv: [
                "Artistic research developed between Paraíba and São Paulo",
                "Construction of his own wood-fired kiln in the Caatinga region",
                "Participation in the 39th Panorama of Brazilian Art, MAM São Paulo"
            ]
        },
        {
            id: "rayana-rayo",
            nome: "Rayana Rayo",
            area: "Painting",
            cor: "#5b7c99",
            bio: "Born in Recife in 1989, Rayana Rayo creates paintings inspired by landscapes, plant organisms, and personal experiences. Her production constructs visual universes reminiscent of islands, hills, aquatic landscapes, and natural beings. She uses painting as a way to materialize memories, desires, and everyday experiences.",
            cv: [
                "2023 – Invenção dos Reinos, Oficina Francisco Brennand, Recife",
                "2025 – A Terra, o Fogo, a Água e os Ventos, Instituto Tomie Ohtake, São Paulo",
                "Works in the collections of Pinacoteca de São Paulo and REC Cultural, Recife"
            ]
        },
        {
            id: "rodrigo-cass",
            nome: "Rodrigo Cass",
            area: "Painting and contemporary art",
            cor: "#5b7c99",
            bio: "Born in São Paulo in 1983, Rodrigo Cass has developed a body of work in dialogue with the Brazilian constructive tradition and the artistic experiments of the 1960s and 1970s. He works with painting, reliefs, and video, exploring relationships between surface, volume, color, and space through materials such as concrete, fiberglass, and linen.",
            cv: [
                "2025 – A Joyner/Giuffrida Visiting Artist Program, Nevada Museum of Art, United States",
                "2025 – 13th Mercosul Biennial, Porto Alegre",
                "Works in the collections of Centre Georges Pompidou, Museum of Modern Art of São Paulo, and Museu de Arte da Pampulha"
            ]
        },
        {
            id: "rose-afefe",
            nome: "Rose Afefé",
            area: "Installation and painting",
            cor: "#5b7c99",
            bio: "Born in Varzedo, Bahia, in 1988, Rose Afefé creates works rooted in childhood memories and her relationship with nature. Her production moves between installation, painting, and photography. In 2018, she began building Terra Afefé, a human-scale micro-city made of earth and adobe, conceived as a space for gathering, coexistence, and valuing local knowledge.",
            cv: [
                "2018 – Launch of the Terra Afefé project in the rural area of Ibicoara, Chapada Diamantina",
                "Participation in the 39th Panorama of Brazilian Art, MAM São Paulo"
            ]
        },
        
        {
            id: "tarik-kiswanson",
            nome: "Tarik Kiswanson",
            area: "Visual arts and interdisciplinary practice",
            cor: "#8b6f9c",
            bio: "Born in Halmstad, Sweden, in 1986, Tarik Kiswanson is a visual artist of Palestinian descent who lives and works in Paris, France. His interdisciplinary practice explores themes such as displacement, memory, identity, metamorphosis, and belonging. Working across sculpture, video, performance, and writing, the artist investigates the intersections between personal experiences and collective histories of rupture, loss, and regeneration.",
            destaques: [
                "Bachelor of Fine Arts from Central Saint Martins – University of the Arts London, 2010",
                "Master of Fine Arts from École Nationale Supérieure des Beaux-Arts de Paris, 2014",
                "2023 — Winner of the Marcel Duchamp Prize, awarded by Centre Pompidou, France",
                "2025 — Solo exhibition Limiar at Instituto Tomie Ohtake, São Paulo",
                "2025 — Solo exhibition at Fundação Iberê Camargo, Porto Alegre",
                "Participation in international exhibitions and biennials, including Centre Pompidou, Lyon Biennale, and Performa Biennial"
            ]
        },
        {
            id: "thais-muniz",
            nome: "Thaís Muniz",
            area: "Photography, performance, and installation",
            cor: "#5b7c99",
            bio: "Born in Feira de Santana, Bahia, in 1985, Thaís Muniz holds a master's degree in Art and Collaborative Research from the Dún Laoghaire Institute of Art, Design and Technology in Ireland. Her practice investigates identity, memory, displacement, and belonging, utilizing photography, performance, installation, film, and collective learning processes.",
            cv: [
                "Master's in Art and Collaborative Research, Dún Laoghaire Institute of Art, Design and Technology, Ireland",
                "2024 – Rites of Care, Curse and Comfort, Sirius Arts Centre, Ireland",
                "2024 – Reshape, Cork Printmakers Studio Gallery, Ireland"
            ]
        },
        {
            id: "ygor-landarin",
            nome: "Ygor Landarin",
            area: "Visual arts and research",
            cor: "#5b7c99",
            bio: "Born in Uruguaiana, Rio Grande do Sul, in 1995, Ygor Landarin develops research bridging art and archaeology, investigating memories and visual heritages tied to the city where he grew up. His work uses abstractions inspired by shell middens (sambaquis) to explore time, permanence, and transformation.",
            cv: [
                "Training at Escola de Artes Visuais do Parque Lage",
                "Since 2017 – Member of the conservation and memory team at Instituto Brígida Baltar",
                "2024 – Anozero: Coimbra Biennial, Portugal",
                "2025 – Manguezal, Centro Cultural Banco do Brasil, Rio de Janeiro",
                "Works in the collection of Museu de Arte do Rio"
            ]
        },
    ],

    exposicoes: [
        {
            id: "exposicao-panorama-39",
            nome: "39th Panorama of Brazilian Art: After Everything Has Been Said",
            area: "Contemporary art",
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
            local: "Museum of Modern Art of São Paulo – Ibirapuera Park",
            periodo: "12.09.2026 – 10.01.2027",
            descricao: "In its 39th edition, the Panorama of Brazilian Art investigates the paths of contemporary artistic production from new perspectives on representation, imagination, and racial issues.",
            texto: [
                "Titled After Everything Has Been Said, the 39th Panorama of Brazilian Art, curated by Diane Lima, questions where artistic production has overflowed in its quest to expand the limits of aesthetic representation through a radical exercise of imagination.",
                
                "The curatorial project examines how the epistemological transformations of recent decades—driven by demands for racial reparation and the achievements of affirmative action policies—have reconfigured Brazilian art and its modes of expression.",
                
                "The exhibition proposes a reflection on the future of Brazilian art, considering its past, the ways its works are observed and described, and, above all, the artistic practices of upcoming generations.",
                
                "Inspired by philosophical questions formulated by Denise Ferreira da Silva, the show invites the public to imagine new possibilities beyond historically constructed narratives of colonial and racial violence.",
                
                "Starting from the idea of reading art as confrontation, Diane Lima brings together artists whose poetic practices and experiments point toward collective movements of transformation, imagination, and liberation."
            ],
            visita: "Tuesday to Sunday, 10 AM to 6 PM. Museum of Modern Art of São Paulo, Ibirapuera Park, São Paulo.",
            creditos: "Photographs: Ding Musa and Estúdio em Obra.",
            status: true,
            cor: "#8C3B3B",
            imagens: ["img/expo39.png"],
            alt: "View of the exhibition 39th Panorama of Brazilian Art: After Everything Has Been Said, at the Museum of Modern Art of São Paulo."
        },

        {
            id: "exposicao-exemplo-4",
            nome: "Tarik Kiswanson: Limiar",
            area: "Installation, Sculpture",
            artistas: ["tarik-kiswanson"],
            curadoria: "Cauê Alves and Paulo Miyada",
            local: "Instituto Tomie Ohtake, Pinheiros, São Paulo",
            periodo: "03.09.2025 to 25.01.2026",
            descricao: "Solo exhibition by artist Tarik Kiswanson addressing themes such as displacement, memory, absence, and transformation through a site-specific installation.",
            texto: [
                "As part of the France-Brazil Season 2025, the project Limiar was initially planned for MAM São Paulo's Glass Room. Due to delays in the renovation of the Ibirapuera Park marquee, the exhibition was realized in partnership with Instituto Tomie Ohtake, adapted to the architecture of its circular gallery.",
                "The installation brings together objects that evoke bodies and institutions, such as an immigration office chair and 19th-century religious furnishings. These elements reference experiences of exile, colonization, displacement, and belonging.",
                "The work invites reflection on what is absent yet remains present through memory. The visitor's experience is built gradually through a path that reveals shifting perspectives of the installation."
            ],
            visita: "Free admission throughout the exhibition period.",
            creditos: "Images: Everton Ballardin and Ana Pigosso.",
            status: true,
            cor: "#e3262e",
            imagens: ["img/expo1.jpg"],
            alt: "Art installation Limiar, by Tarik Kiswanson, presented at Instituto Tomie Ohtake."
        },


        {
            id: "FAAP", nome: "FAAP in the MAM Collection: The Formation of the Artist", area: "Painting, Sculpture",
            artistas: ["barbara-banida",
                "biarritzzz",
                "carolina-cordeiro",
                "caroline-ricca-lee",
                "chacha-barja",
                "darks-miranda",
                "emer-freire",
                "fykya-pankararu",
                "gilson-plano",
                "helo-sanvoy",], curadoria: "Cauê Alves and Marcos Moraes",
            local: "FAAP, São Paulo", periodo: "03.09.2026 to 25.11.2026",
            descricao: "The exhibition is an invitation for the public to perceive the resonances and potentialities of the relationship between museum and school.",
            texto: [
                "FAAP in the MAM Collection: The Formation of the Artist addresses how both institutions radiate knowledge, shelter ruptures, and follow the movements of Brazilian art. At the same time, it reaffirms artistic training as a continuous journey—whether in formal education, such as undergraduate or graduate programs at FAAP, or through cultural mediation processes at museums like Educativo MAB and MAM Educativo, further expanded by artist residencies in Brazil and abroad run by both institutions. More than understanding training as theoretical, technical, and artistic language learning, it is about stimulating dialogue with the contemporary world and direct contact with art.",
                "The exhibition invites the public to perceive the resonances and potentialities of the relationship between museum and school. In the MAB FAAP Cultural Hall, inhabited by the MAM collection, one can recognize in each group of works the dialogue across different generations who passed through the Foundation's courses and are present in both contemporary art history and the Museum's collection. Art education is a field of continuous invention where thought and teaching mutually renew one another, always in motion.",
                "The curatorial selection highlights artists who passed through FAAP—as students or faculty—and whose presence in MAM's collection reveals intertwined trajectories. Each work bears witness to how the Museum welcomed, recognized, and projected practices that, in many cases, had their earliest rehearsals in studios and classrooms. Thus, the show maps an affective and historical circuit: from initial training to institutional recognition, from the school environment to the museum space."
            ],
            visita: "Free admission throughout the exhibition period.",
            creditos: "By Estúdio em obra",
            status: false, cor: "#e3262e", imagens: ["img/expo4.jpg"], alt: "Image of Exhibition Example One"
        },
        {
            id: "Mire_veja", nome: "Mire Veja: MAM São Paulo Visits SESC Bom Retiro", area: "Photography",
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
                "oto-ferreira",], curadoria: "Mirela Estelles and Valquíria Prates",
            local: "Ibirapuera Park, São Paulo", periodo: "On view until 30.01.2027",
            descricao: "The invitation to visitors of the show revolves around two questions faced daily in the workspaces of cultural institutions.",
            texto: ["The exhibition Mire Veja: MAM São Paulo Visits Sesc Bom Retiro stems from the encounter between works from the Museum of Modern Art of São Paulo and the Sesc Collection of Brazilian Art around a challenging question: how to turn art into a public experience? By shifting works from a museum into the everyday life of a multifaceted cultural institution like Sesc, the show shares contemporary art productions, the mediation structures that sustain exhibitions, and ways of organizing, caring for, narrating, and making visible a set of choices. With each shift in context, the works from these collections forge new relationships and show that, for anyone, perceiving art is also the result of lived experiences, institutional decisions, and forms of mediation—leading us to ask: who defines what to show and how? When and from where are we invited to converse with and about these productions?"],
            visita: "Visiting information.", creditos: "By Alberto da Veiga",
            status: true, cor: "#2b4c7e", imagens: ["img/expo2.jpg"], alt: "Image of Exhibition Example Two"
        },
        {
            id: "MAM Pinacoteca", nome: "MAM São Paulo at Pinacoteca do Ceará", area: "Painting, Photography",
            artistas: ["carolina-cordeiro",
                "caroline-ricca-lee",
                "chacha-barja",], curadoria: "Cauê Alves, curator at MAM São Paulo, and Miguel Chaia, curator at Pinacoteca do Ceará.",
            local: "Ibirapuera Park, São Paulo", periodo: "02.Jan.2026 – 25.Jan.2026",
            descricao: "Closed exhibition, kept in the museum's archive.",
            texto: ["Continuing the partnership between the Museum of Modern Art of São Paulo and Pinacoteca do Ceará, the video exhibition Corpo e cidade em movimento stems from the donation of the Vera and Miguel Chaia collection to MAM in 2025. Curated in dialogue with Miguel Chaia, the result is almost a film. We applied criteria similar to those of an object-based exhibition, placing works side by side to create new relationships and meanings. The show carries the specificity of a film, centered on the notion of 'montage,' in which a sequence of autonomous videos dialogue with one another to form a vast, unexpected whole."],
            visita: "", creditos: "By Marina Paixão.",
            status: false, cor: "#d9a441", imagens: ["img/expo3.jpg"], alt: "Image of Exhibition Example Three"
        }
    ],


    obras: [
        {
            id: "obra-allan-weber",
            nome: "Untitled — Traficando arte Series",
            artista: "allan-weber",
            exposicao: "exposicao-panorama-39",
            area: "Assemblage",
            ano: "2022/2026",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Artwork from the Traficando arte series, in which Allan Weber transforms everyday objects and materials into compositions that dialogue with social and urban dynamics.",
            cor: "#5b7c99",
            imagem: "img/obras/allan-weber.jpg",
            alt: "Artwork Untitled, from the Traficando arte series, by Allan Weber"
        },
        {
            id: "obra-amori",
            nome: "O fogo interior",
            artista: "amori",
            exposicao: "exposicao-panorama-39",
            area: "Sculpture",
            ano: "2026",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Work that integrates Amorí's research on matter, transformation, and combustion processes, exploring fire as both a symbolic and material element.",
            cor: "#c8553d",
            imagem: "img/obras/amori.jpg",
            alt: "Artwork O fogo interior, by Amorí"
        },
        {
            id: "obra-ana-claudia-almeida",
            nome: "Todo santo dia, pois todo dia é santo",
            artista: "ana-claudia-almeida",
            exposicao: "exposicao-panorama-39",
            area: "Visual arts",
            ano: "2026",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "The work articulates matter, memory, and everyday life, exploring relationships between individual experiences and symbolic elements present in daily routine.",
            cor: "#7a8450",
            imagem: "img/obras/ana-claudia-almeida.jpg",
            alt: "Artwork Todo santo dia, pois todo dia é santo, by Ana Cláudia Almeida"
        },
        {
            id: "obra-andre-felipe-cardoso",
            nome: "Vista da cama de pouso",
            artista: "andre-felipe-cardoso",
            exposicao: "exposicao-panorama-39",
            area: "Visual arts",
            ano: "2026",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Part of a body of work engaging with territory, memory, landscape, and knowledge tied to Quilombola and rural experiences.",
            cor: "#5b7c99",
            imagem: "img/obras/andre-felipe-cardoso.jpg",
            alt: "Artwork Vista da cama de pouso, by André Felipe Cardoso"
        },
        {
            id: "obra-anti-ribeiro",
            nome: "Circuito residual 9",
            artista: "anti-ribeiro",
            exposicao: "exposicao-panorama-39",
            area: "Installation",
            ano: "2026",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Work integrating Anti Ribeiro's audiovisual and experimental research, articulating image, sound, and the investigation of narratives and materialities.",
            cor: "#7a8450",
            imagem: "img/obras/anti-ribeiro.jpg",
            alt: "Artwork Circuito residual 9, by Anti Ribeiro"
        },
        {
            id: "obra-arora",
            nome: "π (pi)",
            artista: "arora",
            exposicao: "exposicao-panorama-39",
            area: "Painting",
            ano: "2026",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Work integrating Arorá's research on matter, forms, and relationships of proximity between the audience and the elements composing the piece.",
            cor: "#d9a441",
            imagem: "img/obras/arora.jpg",
            alt: "Artwork π (pi), by Arorá"
        },
        {
            id: "obra-barbara-banida",
            nome: "Só as monstras respirarão embaixo d’água",
            artista: "barbara-banida",
            exposicao: "exposicao-panorama-39",
            area: "Ceramics and painting",
            ano: "2024",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "The work dialogues with the artist's research on speculative ecology, fiction, and the creation of imaginaries that challenge conventional ways of thinking about nature.",
            cor: "#5b7c99",
            imagem: "img/obras/barbara-banida.jpg",
            alt: "Artwork Só as monstras respirarão embaixo d’água, by Bárbara Banida"
        },
        {
            id: "obra-biarritzzz",
            nome: "Castelinho de Areia 4, 5, 6, 7 and 8",
            artista: "biarritzzz",
            exposicao: "exposicao-panorama-39",
            area: "Digital and multimedia art",
            ano: "2026",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Series of works integrating the artist's investigation into digital languages, images, and the construction of contemporary imaginaries.",
            cor: "#c8553d",
            imagem: "img/obras/biarritzzz.jpg",
            alt: "Series Castelinho de Areia, by biarritzzz"
        },
        {
            id: "obra-carolina-cordeiro",
            nome: "O tempo é",
            artista: "carolina-cordeiro",
            exposicao: "exposicao-panorama-39",
            area: "Visual arts",
            ano: "2023",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Work related to the artist's research on memory, the passage of time, and the transformation of materials and objects.",
            cor: "#7a8450",
            imagem: "img/obras/carolina-cordeiro.jpg",
            alt: "Artwork O tempo é, by Carolina Cordeiro"
        },
        {
            id: "obra-caroline-ricca-lee",
            nome: "Mercado de dádivas",
            artista: "caroline-ricca-lee",
            exposicao: "exposicao-panorama-39",
            area: "Installation",
            ano: "2026",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Work connected to the artist's research on memory, personal archives, and ancestral narratives of Asian diasporas in Brazil.",
            cor: "#5b7c99",
            imagem: "img/obras/caroline-ricca-lee.jpg",
            alt: "Artwork Mercado de dádivas, by Caroline Ricca Lee"
        },
        {
            id: "obra-chacha-barja",
            nome: "Com o sol, através do chão, entre a água",
            artista: "chacha-barja",
            exposicao: "exposicao-panorama-39",
            area: "Sculpture",
            ano: "2026",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Work in dialogue with the artist's research on materiality, body, and space, exploring the expressive possibilities of materials.",
            cor: "#d9a441",
            imagem: "img/obras/chacha-barja.jpg",
            alt: "Artwork Com o sol, através do chão, entre a água, by Chacha Barja"
        },
        {
            id: "obra-darks-miranda",
            nome: "Litoral",
            artista: "darks-miranda",
            exposicao: "exposicao-panorama-39",
            area: "Video and installation",
            ano: "2024/2026",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Part of a body of work exploring relationships between image, science fiction, landscape, and imaginaries of the future.",
            cor: "#5b7c99",
            imagem: "img/obras/darks-miranda.jpg",
            alt: "Artwork Litoral, by Darks Miranda"
        },
        {
            id: "obra-emer-freire",
            nome: "Study of materiality",
            artista: "emer-freire",
            exposicao: "exposicao-panorama-39",
            area: "Sculpture and installation",
            ano: "2026",
            tecnica: "Demonstrative record",
            dimensoes: "Not informed",
            descricao: "Record for profile composition. Inspired by the artist's research on materials, transformation, and sculptural experimentation.",
            cor: "#7a8450",
            imagem: "img/obras/emer-freire.png",
            alt: "Placeholder image of demonstrative artwork by Emer Freire"
        },
        {
            id: "obra-fykya-pankararu",
            nome: "Memories of the land",
            artista: "fykya-pankararu",
            exposicao: "exposicao-panorama-39",
            area: "Indigenous art",
            ano: "2026",
            tecnica: "Demonstrative record",
            dimensoes: "Not informed",
            descricao: "Record for profile composition. Inspired by the relationship between art, territory, and traditional Indigenous knowledge.",
            cor: "#c8553d",
            imagem: "img/obras/fykya-pankararu.jpeg",
            alt: "Placeholder image of demonstrative artwork by Fykyá Pankararu"
        },
        {
            id: "obra-gilson-plano",
            nome: "Cintilação",
            artista: "gilson-plano",
            exposicao: "exposicao-panorama-39",
            area: "Sculpture",
            ano: "2026",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Work integrating Gilson Plano's research on matter, weight, fiction, and enchantment, utilizing everyday elements and materials.",
            cor: "#d9a441",
            imagem: "img/obras/gilson-plano.jpg",
            alt: "Artwork Cintilação, by Gilson Plano"
        },
        {
            id: "obra-helo-sanvoy",
            nome: "Parabrigar",
            artista: "helo-sanvoy",
            exposicao: "exposicao-panorama-39",
            area: "Installation",
            ano: "2022/2025",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Work integrating the artist's investigation into materials, processes, and language experiments, exploring relationships between space and experience.",
            cor: "#5b7c99",
            imagem: "img/obras/helo-sanvoy.jpg",
            alt: "Artwork Parabrigar, by Helô Sanvoy"
        },
        {
            id: "obra-iagor-peres",
            nome: "HZ X",
            artista: "iagor-peres",
            exposicao: "exposicao-panorama-39",
            area: "Sculpture and installation",
            ano: "2026",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Work integrating Iagor Peres's research on materiality, environment, and transformation, considering relationships between body, matter, and space.",
            cor: "#7a8450",
            imagem: "img/obras/iagor-peres.jpg",
            alt: "Artwork HZ X, by Iagor Peres"
        },
        {
            id: "obra-josi",
            nome: "Roots and memories",
            artista: "josi",
            exposicao: "exposicao-panorama-39",
            area: "Visual arts",
            ano: "2026",
            tecnica: "Demonstrative record",
            dimensoes: "Not informed",
            descricao: "Record for profile composition. Inspired by the artist's research on manual knowledge, nature, and organic materials.",
            cor: "#c8553d",
            imagem: "img/obras/josi.jpeg",
            alt: "Placeholder image of demonstrative artwork by Josi"
        },
        {
            id: "obra-jota-mombaca",
            nome: "Um dia vou voltar",
            artista: "jota-mombaca",
            exposicao: "exposicao-panorama-39",
            area: "Interdisciplinary art",
            ano: "2026",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Work in dialogue with the artist's research on memory, displacement, imagination, and possibilities for building other futures.",
            cor: "#5b7c99",
            imagem: "img/obras/jota-mombaca.jpg",
            alt: "Artwork Um dia vou voltar, by Jota Mombaça"
        },
        {
            id: "obra-kuenan-mayu",
            nome: "Territories of memory",
            artista: "kuenan-mayu",
            exposicao: "exposicao-panorama-39",
            area: "Indigenous art",
            ano: "2026",
            tecnica: "Demonstrative record",
            dimensoes: "Not informed",
            descricao: "Record for profile composition. Inspired by the artist's research on spirituality, territory, and ancestral Indigenous knowledge.",
            cor: "#7a8450",
            imagem: "img/obras/kuenan-mayu.jpeg",
            alt: "Placeholder image of demonstrative artwork by Kuenan Mayu"
        },
        {
            id: "obra-lia-d-castro",
            nome: "Lia D Troia — Boi de Piranha Series",
            artista: "lia-d-castro",
            exposicao: "exposicao-panorama-39",
            area: "Visual arts",
            ano: "2016/2024",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Work belonging to the Boi de Piranha series, engaging with the artist's investigations into identity, social relations, and power structures.",
            cor: "#d9a441",
            imagem: "img/obras/lia-d-castro.jpg",
            alt: "Artwork Lia D Troia, from the Boi de Piranha series, by Lia D’Castro"
        },
        {
            id: "obra-lita-cerqueira",
            nome: "Group of works",
            artista: "lita-cerqueira",
            exposicao: "exposicao-panorama-39",
            area: "Photography",
            ano: "1976–1999",
            tecnica: "Photography",
            dimensoes: "Not informed",
            descricao: "Photographic series presenting part of Lita Cerqueira's career and her documentation of culture, popular manifestations, and experiences in Brazilian society.",
            cor: "#5b7c99",
            imagem: "img/obras/lita-cerqueira.jpg",
            alt: "Group of photographs by Lita Cerqueira"
        },
        {
            id: "obra-marcelo-conceicao",
            nome: "Urban prospecting",
            artista: "marcelo-conceicao",
            exposicao: "exposicao-panorama-39",
            area: "Sculpture and assemblage",
            ano: "2026",
            tecnica: "Demonstrative record",
            dimensoes: "Not informed",
            descricao: "Record for profile composition. Inspired by the artist's practice of transforming materials found on the streets into three-dimensional structures.",
            cor: "#c8553d",
            imagem: "img/obras/marcelo-conceicao.jpeg",
            alt: "Placeholder image of demonstrative artwork by Marcelo Conceição"
        },
        {
            id: "obra-moacir",
            nome: "Untitled",
            artista: "moacir",
            exposicao: "exposicao-panorama-39",
            area: "Drawing",
            ano: "Undated",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Drawing presented at the Panorama that integrates Moacir's visual universe, marked by figures, symbolic shapes, and references to nature and spirituality.",
            cor: "#7a8450",
            imagem: "img/obras/moacir.jpg",
            alt: "Artwork Untitled, by Moacir"
        },
        {
            id: "obra-nazas",
            nome: "Tecnobrega: imaginaries and territories",
            artista: "nazas",
            exposicao: "exposicao-panorama-39",
            area: "Visual arts",
            ano: "2026",
            tecnica: "Fictional demonstrative record",
            dimensoes: "Not informed",
            descricao: "Fictional demonstrative record for profile composition. Inspired by the artist's research on tecnobrega, popular culture, and Amazonian imaginaries. Replace with a confirmed artwork.",
            cor: "#d9a441",
            imagem: "img/obras/nazas.jpeg",
            alt: "Placeholder image of demonstrative artwork by Nazas"
        },
        {
            id: "obra-osvaldo-gaia",
            nome: "Mandíbula",
            artista: "osvaldo-gaia",
            exposicao: "exposicao-panorama-39",
            area: "Sculpture",
            ano: "2018",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Work engaging with the artist's research on structures, objects, and references to the Amazonian universe and riverside life.",
            cor: "#5b7c99",
            imagem: "img/obras/osvaldo-gaia.jpg",
            alt: "Artwork Mandíbula, by Osvaldo Gaia"
        },
        {
            id: "obra-oto-ferreira",
            nome: "Para onde ir quando tudo se finda",
            artista: "oto-ferreira",
            exposicao: "exposicao-panorama-39",
            area: "Sculpture",
            ano: "2026",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Work integrating Oto Ferreira's research on wood, materiality, and references to everyday life and the Afro-Brazilian sacred.",
            cor: "#c8553d",
            imagem: "img/obras/oto-ferreira.jpg",
            alt: "Artwork Para onde ir quando tudo se finda, by Oto Ferreira"
        },
        {
            id: "obra-rafael-chavez",
            nome: "Ceramics and painting — group of works",
            artista: "rafael-chavez",
            exposicao: "exposicao-panorama-39",
            area: "Ceramics and painting",
            ano: "2026",
            tecnica: "Ceramics and painting",
            dimensoes: "Not informed",
            descricao: "Group of works connected to the artist's research on heat, fire, and transformation, exploring materiality and creative processes.",
            cor: "#7a8450",
            imagem: "img/obras/rafael-chavez.jpeg",
            alt: "Group of works by Rafael Chavez"
        },
        {
            id: "obra-rayana-rayo",
            nome: "Ilha Monstro",
            artista: "rayana-rayo",
            exposicao: "exposicao-panorama-39",
            area: "Painting",
            ano: "2026",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Painting that integrates the artist's creation of imaginary landscapes and organisms, bringing together natural forms, memories, and subjective experiences.",
            cor: "#5b7c99",
            imagem: "img/obras/rayana-rayo.jpg",
            alt: "Artwork Ilha Monstro, by Rayana Rayo"
        },
        {
            id: "obra-rodrigo-cass",
            nome: "Manifestação Revolução Mística",
            artista: "rodrigo-cass",
            exposicao: "exposicao-panorama-39",
            area: "Painting and contemporary art",
            ano: "2026",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Work related to the artist's research on surface, volume, color, and space, articulating elements of the constructive tradition and contemporary experimentation.",
            cor: "#d9a441",
            imagem: "img/obras/rodrigo-cass.jpg",
            alt: "Artwork Manifestação Revolução Mística, by Rodrigo Cass"
        },
        {
            id: "obra-rose-afefe",
            nome: "Posse simbólica",
            artista: "rose-afefe",
            exposicao: "exposicao-panorama-39",
            area: "Installation",
            ano: "2025",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Work engaging with the artist's research on territory, memory, and the construction of spaces for coexistence and belonging.",
            cor: "#7a8450",
            imagem: "img/obras/rose-afefe.jpg",
            alt: "Artwork Posse simbólica, by Rose Afefé"
        },
        {
            id: "obra-thais-muniz",
            nome: "Me leve para a terra que também é minha",
            artista: "thais-muniz",
            exposicao: "exposicao-panorama-39",
            area: "Interdisciplinary art",
            ano: "2024",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Work related to the artist's investigations into identity, memory, displacement, and belonging, articulating personal and collective experiences.",
            cor: "#c8553d",
            imagem: "img/obras/thais-muniz.jpg",
            alt: "Artwork Me leve para a terra que também é minha, by Thaís Muniz"
        },
        {
            id: "obra-ygor-landarin",
            nome: "Onda mãe",
            artista: "ygor-landarin",
            exposicao: "exposicao-panorama-39",
            area: "Visual arts",
            ano: "2026",
            tecnica: "Not informed",
            dimensoes: "Not informed",
            descricao: "Work integrating the artist's research on memory, archaeology, and visual heritages, investigating relationships between time, permanence, and transformation.",
            cor: "#5b7c99",
            imagem: "img/obras/ygor-landarin.jpg",
            alt: "Artwork Onda mãe, by Ygor Landarin"
        }
    ],

    atividades: [
        {
            id: "atividade-1",
            nome: "Inclusive practices in contemporary art",
            tipo: "Open Studio",
            publico: "People with intellectual disabilities and autism, aged 18 and over",
            data: "Fridays, 2 PM to 4:30 PM",
            descricao: "Program developed in collaboration with researchers from the University of Leeds, promoting the inclusion and participation of people with disabilities in contemporary artistic production. Across 20 in-person sessions, participants explore languages such as drawing, painting, printmaking, sculpture, ready-made, and installation through studio practices, discussions, cultural visits, and artistic mentorship. With Leonardo Sassaki and Rafael Mariposa. Free of charge, subject to a selection process and limited spots."
        },
        {
            id: "atividade-2",
            nome: "Em Contos – Creative Writing",
            tipo: "Open Studio",
            publico: "Audience interested in literature and creative writing",
            data: "Fridays, 10 AM to 12 PM",
            descricao: "Course focused on creating and analyzing short stories, emphasizing authorial, sensitive, and critical writing. It explores narrative structure, characters, and style, encouraging collective listening and expanding literary repertoire. Aims to promote reading, diversity, and self-esteem through collective writing and valuing social, cultural, and racial perspectives in narratives. With Plínio Camillo. Free of charge."
        },
        {
            id: "atividade-3",
            nome: "Creative processes in performance",
            tipo: "Open Studio",
            publico: "People interested in art, theater, dance, and performance",
            data: "Tuesdays and Thursdays, 2 PM to 4 PM",
            descricao: "Space for experimentation and research into the artistic practice of performance, using elements from different languages—such as theater, dance, music, and visual arts—in creating scenes. Through varied procedures, participants expand their creative and personal repertoire. Individual and collective experiments seek to blur pre-established boundaries between art and life. With Elisa Band and Gabi Costa. Free of charge."
        }
    ]

};
