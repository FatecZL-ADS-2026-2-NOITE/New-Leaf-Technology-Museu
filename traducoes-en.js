/* =========================================================
   TRADUÇÕES EM INGLÊS (EN) - MAM

   Este arquivo guarda a versão em inglês dos conteúdos de dados.js.
   Ele só é carregado quando o visitante clica em EN, e funciona sem
   internet externa (nada de API): serve para o site no GitHub Pages.

   Como ele se liga aos dados:
   - museu, artistas, exposicoes, obras, atividades: cada item é achado pelo "id"
     do dados.js; dentro dele ficam só os CAMPOS DE TEXTO traduzidos.
     Campos que são listas (texto, cv, sobre) são traduzidos na mesma ordem.
   - termos: palavras e expressões curtas que se repetem (áreas, técnicas...). Valem para
     qualquer campo cujo texto seja IGUAL ao termo em português.
   - estaticos: textos escritos direto no HTML (página "como fizemos"), achados pela chave
     do atributo data-traduzir.

   O que NÃO é traduzido de propósito: id, cor, imagens, links, nomes de artistas, títulos de
   exposições e títulos de obras (só os títulos descritivos, como "Conjunto de obras", têm "nome"
   traduzido), e o ano.

   Item ou campo que não estiver aqui continua em português (e, se a opção
   usarApiParaFaltantes do i18n-service.js estiver ligada, tenta a API só para ele).

   ATENÇÃO: ao alterar um texto em português no dados.js, altere também a versão
   em inglês aqui. As traduções foram feitas para revisão: confira antes de publicar.
========================================================= */

window.traducoesEN = {

    museu: {
        nome: "Museum of Modern Art of São Paulo",
        endereco: "Av. Pedro Álvares Cabral, no number – Ibirapuera Park, São Paulo",
        horario: "Tuesday to Sunday, 10 a.m. to 6 p.m. (to be confirmed)",
        sobre: [
            "MAM brings people closer to modern and contemporary art, creating experiences that go beyond the contemplation of artworks.",
            "Exhibitions, educational activities and projects encourage reflection, dialogue and different ways of interpreting art.",
            "The museum is a place of exchange and learning: it welcomes students, teachers, artists, researchers, tourists and families."
        ]
    },

    atividades: {
        "atividade-1": {
            nome: "Inclusive practices in contemporary art",
            publico: "People with intellectual disabilities and autism, aged 18 and over",
            data: "Fridays, 2 p.m. to 4:30 p.m.",
            descricao: "A program developed in collaboration with researchers from the University of Leeds, which promotes the inclusion and participation of people with disabilities in contemporary artistic production. Over 20 in-person sessions, participants explore languages such as drawing, painting, printmaking, sculpture, ready-made and installation, through studio practices, conversations, cultural visits and artistic guidance. With Leonardo Sassaki and Rafael Mariposa. Free of charge, through a selection process and with limited places."
        },
        "atividade-2": {
            nome: "Em Contos – Creative Writing",
            publico: "Anyone interested in literature and creative writing",
            data: "Fridays, 10 a.m. to 12 p.m.",
            descricao: "A course focused on writing and analyzing short stories, with an emphasis on authorial, sensitive and critical writing. It explores narrative structure, characters and style, encouraging collective listening and the broadening of literary repertoire. It seeks to promote reading, diversity and self-esteem through collective writing and the appreciation of social, cultural and racial perspectives in narratives. With Plínio Camillo. Free of charge."
        },
        "atividade-3": {
            nome: "Creative processes in performance",
            publico: "People interested in art, theater, dance and performance",
            data: "Tuesdays and Thursdays, 2 p.m. to 4 p.m.",
            descricao: "A space for experimentation and research into the artistic practice of performance, using elements from different languages, such as theater, dance, music and visual arts, to create scenes. Through varied procedures, participants broaden their creative and personal repertoire. Individual and collective experiments seek to blur the pre-established boundaries between art and life. With Elisa Band and Gabi Costa. Free of charge."
        }
    },

    exposicoes: {
        "exposicao-panorama-39": {
            curadoria: "Diane Lima",
            local: "Museum of Modern Art of São Paulo – Ibirapuera Park",
            descricao: "In its 39th edition, the Panorama of Brazilian Art investigates the paths of contemporary artistic production from new perspectives on representation, imagination and racial issues.",
            texto: [
                "Titled Depois que tudo foi dito, the 39th Panorama of Brazilian Art, curated by Diane Lima, asks where artistic production has been overflowing to as it seeks to expand the limits of aesthetic representation through a radical exercise of imagination.",
                "The curatorial project examines how the epistemological transformations of recent decades, driven by demands for racial reparation and by the achievements of affirmative action policies, have reconfigured Brazilian art and its modes of expression.",
                "The exhibition proposes a reflection on the future of Brazilian art, considering its past, the ways in which its works are observed and described and, above all, the artistic practices of the coming generations.",
                "Inspired by philosophical questions formulated by Denise Ferreira da Silva, the show invites the public to imagine new possibilities beyond the historically constructed narratives about colonial and racial violence.",
                "Starting from the idea of reading art as confrontation, Diane Lima brings together artists whose poetic practices and experiments point to collective movements of transformation, imagination and liberation."
            ],
            visita: "Tuesday to Sunday, 10 a.m. to 6 p.m. Museum of Modern Art of São Paulo, Ibirapuera Park, São Paulo.",
            creditos: "Photographs: Ding Musa and Estúdio em Obra.",
            alt: "View of the exhibition 39º Panorama da Arte Brasileira: Depois que tudo foi dito, at the Museum of Modern Art of São Paulo."
        },
        "exposicao-exemplo-4": {
            curadoria: "Cauê Alves and Paulo Miyada",
            local: "Instituto Tomie Ohtake, Pinheiros, São Paulo",
            periodo: "03.09.2025 to 25.01.2026",
            descricao: "A solo exhibition by artist Tarik Kiswanson that addresses themes such as displacement, memory, absence and transformation through an installation conceived especially for the exhibition space.",
            texto: [
                "As part of the France-Brazil 2025 Season, the project Limiar was initially planned for the Glass Room of MAM São Paulo. Due to delays in the renovation of the Ibirapuera Park canopy, the exhibition was held in partnership with the Instituto Tomie Ohtake and adapted to the architecture of its circular room.",
                "The installation brings together objects that evoke bodies and institutions, such as an immigration office chair and 19th-century religious furniture. These elements refer to experiences of exile, colonization, displacement and belonging.",
                "The work proposes a reflection on what is absent but remains present through memory. The visitor's experience is built gradually, through a route that reveals different perspectives of the installation."
            ],
            visita: "Free admission during the exhibition period.",
            creditos: "Images: Everton Ballardin and Ana Pigosso.",
            alt: "Art installation Limiar, by Tarik Kiswanson, presented at the Instituto Tomie Ohtake."
        },
        "FAAP": {
            curadoria: "Caue Alves and Marcos Moraes",
            local: "FAAP, São Paulo",
            periodo: "03.09.2026 to 25.11.2026",
            descricao: "The exhibition is an invitation for the public to perceive the resonances and potential of the relationship between museum and school.",
            texto: [
                "The exhibition FAAP na coleção do MAM: a formação do artista examines how both institutions radiate knowledge, shelter ruptures and accompany the movements of Brazilian art. At the same time, it reaffirms education as a continuous crossing, whether in formal teaching, such as undergraduate or graduate studies at FAAP, or through the cultural mediation processes of the museums, such as MAB Educativo and MAM Educativo, expanded by artist residency processes, in Brazil and abroad, programs carried out by both institutions. More than understanding education as theoretical, technical and artistic-language learning, it is about encouraging dialogue with the contemporary world and direct contact with art.",
                "The exhibition is an invitation for the public to perceive the resonances and potential of the relationship between museum and school. In the Cultural Hall of MAB FAAP, inhabited by the MAM collection, it is possible to recognize, in each group of works, the dialogue between the different generations that passed through the courses linked to the Foundation and who are present both in the history of contemporary art and in the Museum's collection. Art education is a field of continuous invention in which thought and teaching renew each other, always in motion.",
                "The curatorial selection highlights artists who passed through FAAP – as students or as professors – and whose presence in the MAM collection reveals the intertwining of paths. Each work bears witness to how the Museum welcomed, recognized and projected practices that, in many cases, had their first trials in studios and classrooms. Thus, the show draws an affective and historical circuit: from initial training to institutional recognition, from the school environment to the museum space."
            ],
            visita: "Free admission during the exhibition period.",
            creditos: "By Estúdio em obra",
            alt: "Image of the exhibition Exposição Exemplo Um"
        },
        "Mire_veja": {
            curadoria: "Mirela Estelles and Valquíria Prates",
            local: "Ibirapuera Park, São Paulo",
            periodo: "On view until 30.01.2027",
            descricao: "The invitation to the show's visitors involves two questions faced daily in the work rooms of cultural institutions",
            texto: [
                "The exhibition Mire Veja: MAM São Paulo visita o Sesc Bom Retiro arises from the encounter between works from the Museum of Modern Art of São Paulo and the Sesc Collection of Brazilian Art, based on a challenging question: how can art be made a public experience? By moving works from a museum to the everyday life of a multifaceted cultural institution such as Sesc, the show shares contemporary art productions, the mediation structures that sustain exhibitions and ways of organizing, caring for, narrating and making visible a set of choices. With each change of context, the works in these collections create new relationships and show that, for anyone, perceiving art is also the result of experiences, institutional decisions and forms of mediation, which lead us to questions such as: who defines what to show and how? When and from where are we called to converse with the productions and about them?"
            ],
            visita: "Visiting information.",
            creditos: "By Alberto da Veiga",
            alt: "Image of the exhibition Exposição Exemplo Dois"
        },
        "MAM Pinacoteca": {
            curadoria: "Cauê Alves, curator of MAM São Paulo, and Miguel Chaia, curator of the Pinacoteca do Ceará.",
            local: "Ibirapuera Park, São Paulo",
            periodo: "02 Jan 2026 – 25 Jan 2026",
            descricao: "Closed exhibition, kept in the museum's archive.",
            texto: [
                "Continuing the partnership between the Museum of Modern Art of São Paulo and the Pinacoteca do Ceará, the video show Corpo e cidade em movimento is based on the donation of the Vera and Miguel Chaia collection to MAM in 2025. The curatorship was carried out in dialogue with Miguel Chaia and the result is almost a film. We used criteria similar to those of an exhibition of objects, placing works side by side to create new relationships and other meanings. The show has the specificity of a film, as it is centered on the notion of “montage”, in which a sequence of autonomous videos converse with one another, forming a large, unusual whole."
            ],
            creditos: "By Marina Paixão.",
            alt: "Image of the exhibition Exposição Exemplo Três"
        }
    },

    estaticos: {
        como_p1: "The Museum of Modern Art of São Paulo (MAM) needed something like a “virtual showcase” that would bring together information about exhibitions, artworks, artists and activities held at the museum. This would make access easier for the public and preserve the history of exhibitions.",
        como_p2: "The interview was conducted with a representative of the museum. During the process, we identified that the website would not be only for showing the exhibitions currently on view, but also for keeping the history of past exhibitions and activities. This directly affected the modeling, the requirements gathering and the structure of the site itself. The interviewer makes this clear when she says “the idea is for the site to work as a digital showcase of the museum, complementing the other communication channels” and “it would also be interesting to allow browsing by categories, such as current exhibitions, past exhibitions, artists and educational projects”.",
        como_p3: "The main requirements would be the presentation of current and past exhibitions, a gallery of artworks, artist pages, an educational section, search by name and content filters.",
        como_links: "Links to each element:",
        como_equipe_1: "This project was developed by",
        como_equipe_2: "The responsibilities were divided among requirements gathering, modeling, HTML, CSS and JavaScript development, data entry and review of the documentation, with collaboration among the members.",
        como_r1: "main person responsible for the interview and requirements gathering",
        como_r2: "Main person responsible for modeling and documentation",
        como_r3: "Main person responsible for the HTML and CSS structure",
        como_r4: "Main person responsible for the JavaScript implementations"
    },

    artistas: {
        "allan-weber": {
            bio: "Born in Rio de Janeiro in 1992, Allan Weber is a multidisciplinary artist who works with assemblage, sculpture, installation and photography. His research starts from the social and political dynamics of urban areas, using everyday objects and materials charged with history to build poetic and social commentary. In 2020, he founded Galeria 5 Bocas and created the project Tropa da Arte, bringing artistic production closer to community life.",
            cv: [
                "2020 – Founding of Galeria 5 Bocas and creation of the project Tropa da Arte",
                "2024 – Received the SEED Award from the Prince Claus Fund",
                "2024 – Artist residency in the United Kingdom",
                "2026 – Solo exhibition at the Instituto Tomie Ohtake, São Paulo"
            ]
        },
        "amori": {
            bio: "Born in Ribeirão, Pernambuco, in 1995, Amorí develops research that moves between sculpture and oil painting. She uses materials such as latex, wood, iron and ceramics, exploring references to the rural contexts of Brazil's Northeast. Her production investigates relationships between matter, astronomy, archaeology and agriculture, working with processes of accumulation, transformation and temporality.",
            cv: [
                "2024 – Solo exhibition À medida que as estrelas colapsam, Torre Malakoff, Recife",
                "2024 – Artist residency at Solar dos Abacaxis, Rio de Janeiro",
                "2025 – Artist residency at Pivô, São Paulo"
            ]
        },
        "ana-claudia-almeida": {
            bio: "Born in Rio de Janeiro in 1993, Ana Cláudia Almeida creates works between painting and sculpture. Her production uses paints, plastics, fabrics, images and oil sticks to create fragmented surfaces and cumulative structures. Her works explore relationships between memory, time, experience and symbolic practices.",
            cv: [
                "2018 – Exhibition Wasapindorama, Fundação de Arte de Niterói",
                "2024 – Tadáskía and Ana Cláudia Almeida, Nevada Museum of Art, United States",
                "Works in the collections of the Museu de Arte do Rio and Instituto Inhotim"
            ]
        },
        "andre-felipe-cardoso": {
            bio: "Born in 1997, André Felipe Cardoso is a member of the Quilombo São Félix community in Goiás. His artistic research involves knowledge linked to the land, rural life and the ways traditional communities endure. He works mainly with collage, using paper as a surface for recording time, memory and the transformation of landscapes.",
            cv: [
                "Artistic work at Quilombo Alto Santana, Goiás",
                "Participation in projects and research on traditional knowledge and rural life",
                "Works in the collections of the Museu da Diversidade Sexual and the Museu de Artes Plásticas de Anápolis"
            ]
        },
        "anti-ribeiro": {
            bio: "Born in São Cristóvão, Sergipe, in 1995, Anti Ribeiro holds a bachelor's degree in Cinema and Audiovisual from the Federal University of Pernambuco. Her practice brings together research, creation and education, exploring fiction, the production of imaginaries and sensory experiences. Sound plays a central role in her works, which expand into installations, sculptures and audiovisual experiments.",
            cv: [
                "Degree in Cinema and Audiovisual from the Federal University of Pernambuco",
                "2022 – Performance In The Tired Watering, Venice Biennale, in collaboration with Jota Mombaça",
                "Residency at Oficina Francisco Brennand, Recife",
                "Residency at Pivô Pesquisa, São Paulo",
                "Residency at Solar dos Abacaxis, Rio de Janeiro",
                "Bolsa Pampulha, Belo Horizonte"
            ]
        },
        "arora": {
            bio: "Born in Rio de Janeiro in 2000, Arorá develops artistic research based on the relationship between matter, creation and imagination. She works with oil on canvas, colored pencil, iron, silver, pearls and construction waste. Her works explore relationships of mystery and closeness, inviting the public to look closely at the materials and their transformations.",
            cv: [
                "2023 – Os suspenses, Galpão Bela Maré, Rio de Janeiro",
                "2023 – Depois da estrela perdida, Quadra Galeria, Rio de Janeiro",
                "2025 – Abertura, Quadra Galeria, São Paulo",
                "Work in the Calmon-Stock Collection"
            ]
        },
        "barbara-banida": {
            bio: "Born in Fortaleza in 1996, Bárbara Banida is an artist and curator, currently a doctoral student in Arts at the Federal University of Ceará. Her production focuses on glazed ceramics and painting, exploring speculative ecology, visionary fiction and imaginary territories. She creates fictional creatures and landscapes that articulate matter, desire and regeneration.",
            cv: [
                "Master's degree in Creative Processes in Contemporary Art from the Federal University of Ceará",
                "2025 – Finalist for the Selo Mandacaru Award",
                "2025 – Labverde Award at ArtPE",
                "2026 – Nominated for the PIPA Award"
            ]
        },
        "biarritzzz": {
            bio: "Born in Fortaleza in 1994, biarritzzz is a transmedia artist with a degree in Social Sciences from the Federal Rural University of Pernambuco. Her research explores languages, codes and media, using digital resources, memes and visual experiments as poetic and political tools. She develops works that question formats, genres and cultural expectations.",
            cv: [
                "2019 – Degree in Social Sciences from the Federal Rural University of Pernambuco",
                "2025 – 14th Mercosul Biennial, Porto Alegre",
                "2025 – BANTU, Museu de Arte do Rio",
                "2025 – Artes da África, MASP",
                "Master's student in Visual Arts at the Federal University of Bahia"
            ]
        },
        "carolina-cordeiro": {
            bio: "Born in Belo Horizonte in 1983, Carolina Cordeiro is a visual artist trained in Arts whose research moves through drawing, photography, sculpture, video and installation. She uses everyday objects and materials such as fabrics, stitching and zinc to investigate relationships between space, memory and social context.",
            cv: [
                "Master's degree from the School of Fine Arts at UFRJ",
                "Doctorate from the School of Communications and Arts at USP",
                "2021 – Founding of Galeria de Artistas",
                "2025 – Ad Occhi Chiusi Award, Fondazione Merz, at the Artissima Fair, Italy"
            ]
        },
        "caroline-ricca-lee": {
            bio: "Born in São Paulo in 1990, Caroline Ricca Lee develops research focused on memory, archiving and the narratives of Asian diasporas in Brazil. She works with sculpture, installation, text, performance and video, using personal archives, family photographs and memory objects to build visual narratives.",
            cv: [
                "2024 – Pivô Pesquisa Residency, Brazil",
                "2024 – Recollection of Dreams, Tube Cultural Hall, Milan",
                "2024 – MOTHER/Land, Centro Cultural São Paulo",
                "2025 – IASPIS Residency, Sweden",
                "2025 – La Becque Residency, Switzerland",
                "2026 – Jan van Eyck Academie Residency, Netherlands"
            ]
        },
        "chacha-barja": {
            bio: "Born in Belém in 1990, Chacha Barja trained in Product Design and develops research that connects body, matter and space. His production is marked by the use of ceramics and clay, exploring actions such as suspension, falling, impact and melting. His sculptures investigate unstable forms and the relationships between materiality and corporeality.",
            cv: [
                "Training in Product Design",
                "2026 – O Drama da Forma, Galeria Clarabóia, São Paulo"
            ]
        },
        "darks-miranda": {
            bio: "Born in Fortaleza in 1985, Darks Miranda works with video, sculpture, performance and installation. Her research uses montage as an artistic procedure and investigates science-fiction imaginaries, questioning ideas of modernization, future and progress. Her works articulate different languages to build critical and experimental narratives.",
            cv: [
                "2020 – Works commissioned by Instituto Moreira Salles and Pro Helvetia",
                "2022 – FAAP artist residency",
                "2022 – Ópera Citoplasmática, Museu Oscar Niemeyer",
                "2025 – 14th Mercosul Biennial",
                "2025 – Awarded the PIPA Award"
            ]
        },
        "emer-freire": {
            bio: "Born in São Paulo in 1995, Emer Freire holds a degree in Visual Arts and is a master's student in Visual Poetics at the University of São Paulo. His research investigates materiality through experimental processes, combining industrial and organic materials in sculptures, paintings and installations. His works explore transformation, contamination and metamorphosis.",
            cv: [
                "2021 – Degree in Visual Arts",
                "Master's degree in progress in Visual Poetics at the University of São Paulo",
                "2024 – We Flee Toward the Thing We Try to Escape, Fabrica Research Center, Italy"
            ]
        },
        "fykya-pankararu": {
            bio: "Born in São Paulo in 1999, Fykyá Pankararu has lived since childhood in the Pankararu Indigenous territory, in Tacaratu, Pernambuco. A multifaceted artist, he works as an art educator, singer, composer, performer, screenwriter, cultural producer and ceramist. His production engages with the traditional knowledge and cultural expressions of his people.",
            cv: [
                "Direction of the musical theater group Coco das Antigas",
                "2024 – Invenção dos Reinos, Oficina Francisco Brennand, Recife",
                "Work in art education and cultural production projects"
            ]
        },
        "gilson-plano": {
            bio: "Born in Goiânia in 1988, Gilson Plano develops research in sculpture based on the relationship between objects, materials, actions and narratives. His production investigates the Brazilian imaginary and the ideas of weight, fiction and enchantment, using materials from construction and historic buildings.",
            cv: [
                "2021 – Como erguer tempestades, Centro Cultural São Paulo",
                "2024 – Misterioso Laço, Quadra Galeria, São Paulo",
                "2025 – Sem Obstáculo, Auroras, São Paulo",
                "Works in public and private collections"
            ]
        },
        "helo-sanvoy": {
            bio: "Born in Goiânia in 1985, Helô Sanvoy holds a master's degree from the School of Communications and Arts at the University of São Paulo and a teaching degree in Visual Arts from the Federal University of Goiás. He has been part of the performance collective Grupo EmpreZa since 2011. His research explores the experimentation of materials, processes, languages and supports.",
            cv: [
                "2014 – Solo exhibitions at the Museu de Arte Contemporânea de Goiás and at the Casa de Cultura da América Latina, Brasília",
                "2020 – 30th Exhibition Program at Centro Cultural São Paulo",
                "2022 – Paço das Artes Projects Season",
                "2022 – ABCA Award, Central-West Regional Highlights",
                "2023 – PIPA Award",
                "2023 – Direito à Forma, Instituto Inhotim",
                "2023 – DOS BRASIS, Sesc Belenzinho"
            ]
        },
        "iagor-peres": {
            bio: "Born in Rio de Janeiro in 1995, Iagor Peres develops sculptures and installations that investigate the relationship between matter, environment and audience. His research considers factors such as humidity, temperature and the transformation of materials, in addition to questioning social mechanisms that produce differences and inequalities. His experience with dance also influences the presence of the body in his works.",
            cv: [
                "2024 – Entresól, Pols cultural space, Valencia, Spain",
                "2024 – Adiar a Noite, Futuros – Arte e Tecnologia, Rio de Janeiro"
            ]
        },
        "josi": {
            bio: "Born in Itamarandiba, Minas Gerais, in 1983, Josi holds a bachelor's degree in Letters from the Federal University of Minas Gerais and in Fine Arts from the State University of Minas Gerais. Her production arises from knowledge linked to manual craft and uses elements such as clay, roots, bark, seeds and natural pigments. Her work brings together everyday practices, memory and artistic processes.",
            cv: [
                "2022 – PIPA Award",
                "2022 – 8th Art Award of the Instituto Tomie Ohtake, Women Edition",
                "2022 – Quarar Reverso, Casa Fiat de Cultura, Belo Horizonte",
                "2024 – Grains of Water, Drops of Earth, Mendes Wood DM, New York"
            ]
        },
        "jota-mombaca": {
            bio: "Jota Mombaça, born in Natal in 1991, is an interdisciplinary artist whose production brings together poetry, critical theory and performance. The research addresses anticolonial issues, gender disobedience, memory and resistance. Through writing, visionary fiction and performative actions, the artist builds reflections on power structures and on the possibility of imagining other futures.",
            cv: [
                "2019 – Publication of the book Não Vão Nos Matar Agora, EGEAC, Portugal",
                "2020 – Pernod Ricard scholarship, Paris",
                "2020 – Writer in residence at Nottingham Contemporary, United Kingdom",
                "2021 – Publication of Não Vão Nos Matar Agora, Editora Cobogó, Brazil",
                "2022 – Performance In The Tired Watering, Venice Biennale, in collaboration with Anti Ribeiro"
            ]
        },
        "kuenan-mayu": {
            bio: "Born in 2003 in the Tikuna Feijoal Indigenous Territory, in Amazonas, Kuenan Mayu is a descendant of the Tikuna and Tariana peoples. Her production investigates Indigenous ways of existence and spirituality, using forest materials, such as tururi, as an artistic support. She works with painting, installation, performance and orality, understanding art as a space for healing, protection and the appreciation of ancestral knowledge.",
            cv: [
                "2024 – Delírio Tropical, Pinacoteca do Ceará, Fortaleza",
                "2025 – 2nd Bienal das Amazônias: Verde-distância, Belém"
            ]
        },
        "lia-d-castro": {
            bio: "Born in Martinópolis, São Paulo, in 1978, Lia D’Castro works as a visual artist, mediator, researcher and speaker. Her practice investigates issues related to race, class, gender and sexuality, using listening and dialogue as tools for reflection. Her works move between painting, research and projects that question social relations and power structures.",
            cv: [
                "2024 – Lia D Castro: Em Todo e Nenhum Lugar, MASP",
                "Lectures and research activities in the cities of Vevey and Lausanne, Switzerland"
            ]
        },
        "lita-cerqueira": {
            bio: "Born in Salvador in 1952, Lita Cerqueira is a self-taught photographer recognized for her documentation of Black Brazilian culture. She began her professional career at the age of nineteen and, since the 1970s, has developed photographs that document cultural manifestations, architecture, music and important figures of Brazilian culture.",
            cv: [
                "1976 – Festas Populares da Bahia e Arquitetura no Centro Histórico de Salvador",
                "2009 – A Fotografia como Eu Sou, Pinacoteca de São Paulo",
                "2021 – Participation in ZUM Magazine #20, Instituto Moreira Salles",
                "2026 – Ofício: Luz: Lita Cerqueira: Direito de Olhar, Sesc Pompeia"
            ]
        },
        "marcelo-conceicao": {
            bio: "Born in Niterói in 1966, Marcelo Conceição is a self-taught artist who describes himself as an urban prospector. His production transforms materials found on the streets into three-dimensional structures and sculptures. His trajectory is marked by the observation of everyday life and by the ability to turn discarded objects into new artistic possibilities.",
            cv: [
                "2023 – Transvendo o Mundo, Museu Janete Costa, Niterói",
                "2023–2024 – Deslocamentos e Travessias, Museu do Pontal, Rio de Janeiro",
                "2025 – Ensaio Aberto, Tropigalpão, Rio de Janeiro"
            ]
        },
        "moacir": {
            bio: "Moacir Soares de Faria was born in Alto Paraíso de Goiás in 1954 and died in 2025. An artist of quilombola origin, he built a singular body of work inspired by the unconscious, nature and spirituality. Also known as Nô, he developed his own visual universe, combining human, animal, plant and symbolic elements. His production became especially known for the use of wax crayon on paper.",
            cv: [
                "1980s – Development of his artistic language and production in drawing",
                "2005 – Documentary Moacir: Arte Bruta, directed by Walter Carvalho",
                "Participation in the 39º Panorama da Arte Brasileira, MAM São Paulo"
            ]
        },
        "nazas": {
            bio: "Born in Ourém, Pará, in 1997, Nazas is a visual artist, researcher and art educator. Since 2017, she has been developing research on tecnobrega, exploring its aesthetics, cultural technologies and popular expressions. Her production reinterprets symbols and languages of this universe, addressing identity, affection, memory and belonging.",
            cv: [
                "2024 – Insurgências e o Contraponto do Longe, Centro Cultural Bienal das Amazônias",
                "2025 – Complexo Brasil, Lisbon",
                "2025 – Nominated for the PIPA Award"
            ]
        },
        "osvaldo-gaia": {
            bio: "Born in Belém in 1961, Osvaldo Gaia develops research inspired by the Amazonian universe and the structures of riverside life. His production addresses social, architectural and economic issues related to flows, origins and identities. He works with small objects, sculptures, installations and urban interventions.",
            cv: [
                "2024 – Transcendências, Museu de Arte Moderna Aloísio Magalhães, Recife",
                "2025 – 2nd Bienal das Amazônias: Verde-distância, Belém",
                "Works in the collections of the Museu de Arte de Belém, Museu de Arte de Santa Catarina and Museu de Arte do Rio"
            ]
        },
        "oto-ferreira": {
            bio: "Born in Serrinha, Bahia, in 1995, Oto Ferreira is an artist, luthier and violinist. His research uses wood and materials from pruning, replacements and construction, transforming them into sculptures and visual compositions. His production combines painting, matter and references to everyday life and the Afro-Brazilian sacred.",
            cv: [
                "2022 – Encruzilhada, Museu de Arte Moderna da Bahia, Salvador",
                "2024 – Novo Lote, Museu de Arte Contemporânea da Bahia, Salvador",
                "2025 – Artist residency at Domo Damo, São Paulo",
                "2025 – Àjò, Galeria Verve, São Paulo"
            ]
        },
        "rafael-chavez": {
            bio: "Born in São Mamede, Paraíba, in 1996, Rafael Chavez is a multi-artist who works between the interior of Paraíba and São Paulo. His research starts from heat and fire as principles of transformation, exploring relationships between memory, time and displacement. He develops ceramic sculptures and paintings, using a wood-fired kiln built in the Caatinga region.",
            cv: [
                "Artistic research developed between Paraíba and São Paulo",
                "Construction of his own wood-fired kiln in the Caatinga region",
                "Participation in the 39º Panorama da Arte Brasileira, MAM São Paulo"
            ]
        },
        "rayana-rayo": {
            bio: "Born in Recife in 1989, Rayana Rayo develops paintings inspired by landscapes, plant organisms and personal experiences. Her production creates visual universes that recall islands, hills, aquatic landscapes and beings of nature. The artist uses painting as a way of materializing memories, desires and everyday experiences.",
            cv: [
                "2023 – Invenção dos Reinos, Oficina Francisco Brennand, Recife",
                "2025 – A Terra, o Fogo, a Água e os Ventos, Instituto Tomie Ohtake, São Paulo",
                "Works in the collections of the Pinacoteca de São Paulo and REC Cultural, Recife"
            ]
        },
        "rodrigo-cass": {
            bio: "Born in São Paulo in 1983, Rodrigo Cass has developed a body of work that engages with the Brazilian constructive tradition and the artistic experiments of the 1960s and 1970s. He works with painting, reliefs and video, exploring the relationships between surface, volume, color and space through materials such as concrete, fiberglass and linen.",
            cv: [
                "2025 – A Joyner/Giuffrida Visiting Artist Program, Nevada Museum of Art, United States",
                "2025 – 13th Mercosul Biennial, Porto Alegre",
                "Works in the collections of the Centre Georges Pompidou, Museu de Arte Moderna de São Paulo and Museu de Arte da Pampulha"
            ]
        },
        "rose-afefe": {
            bio: "Born in Varzedo, Bahia, in 1988, Rose Afefé creates works that start from childhood memories and from her relationship with nature. Her production moves between installation, painting and photography. In 2018, she began building Terra Afefé, a human-scale micro-city made of earth and adobe, conceived as a space for encounter, coexistence and the appreciation of local knowledge.",
            cv: [
                "2018 – Start of the Terra Afefé project, in the rural area of Ibicoara, Chapada Diamantina",
                "Participation in the 39º Panorama da Arte Brasileira, MAM São Paulo"
            ]
        },
        "tarik-kiswanson": {
            bio: "Born in Halmstad, Sweden, in 1986, Tarik Kiswanson is a visual artist of Palestinian descent who lives and works in Paris, France. His interdisciplinary practice explores themes such as displacement, memory, identity, metamorphosis and belonging. Working with sculpture, video, performance and writing, the artist investigates the relationships between personal experiences and collective histories of rupture, loss and regeneration."
        },
        "thais-muniz": {
            bio: "Born in Feira de Santana, Bahia, in 1985, Thaís Muniz holds a master's degree in Art and Collaborative Practice from the Dún Laoghaire Institute of Art, Design and Technology, in Ireland. Her practice investigates identity, memory, displacement and belonging, using photography, performance, installation, films and collective learning processes.",
            cv: [
                "Master's degree in Art and Collaborative Practice, Dún Laoghaire Institute of Art, Design and Technology, Ireland",
                "2024 – Rites of Care, Curse and Comfort, Sirius Arts Centre, Ireland",
                "2024 – Reshape, Cork Printmakers Studio Gallery, Ireland"
            ]
        },
        "ygor-landarin": {
            bio: "Born in Uruguaiana, Rio Grande do Sul, in 1995, Ygor Landarin develops research that brings art and archaeology together, investigating memories and visual legacies related to the city where he grew up. His production uses abstractions inspired by shell mounds and sambaquis to explore time, permanence and transformation.",
            cv: [
                "Training at the Escola de Artes Visuais do Parque Lage",
                "Since 2017 – Member of the conservation and memory team at Instituto Brígida Baltar",
                "2024 – Anozero: Coimbra Biennial, Portugal",
                "2025 – Manguezal, Centro Cultural Banco do Brasil, Rio de Janeiro",
                "Works in the collection of the Museu de Arte do Rio"
            ]
        }
    },

    obras: {
        "obra-allan-weber": {
            nome: "Untitled — Traficando arte series",
            descricao: "Work from the series Traficando arte, in which Allan Weber transforms everyday objects and materials into compositions that engage with social and urban dynamics.",
            alt: "Artwork Sem título, from the series Traficando arte, by Allan Weber"
        },
        "obra-amori": {
            descricao: "A work that is part of Amorí's research on matter, transformation and combustion processes, exploring fire as a symbolic and material element.",
            alt: "Artwork O fogo interior, by Amorí"
        },
        "obra-ana-claudia-almeida": {
            descricao: "The work brings together matter, memory and everyday life, exploring relationships between individual experiences and symbolic elements present in daily life.",
            alt: "Artwork Todo santo dia, pois todo dia é santo, by Ana Cláudia Almeida"
        },
        "obra-andre-felipe-cardoso": {
            descricao: "Part of a set of works that engages with territory, memory, landscape and knowledge linked to quilombola and rural experience.",
            alt: "Artwork Vista da cama de pouso, by André Felipe Cardoso"
        },
        "obra-anti-ribeiro": {
            descricao: "A work that is part of Anti Ribeiro's audiovisual and experimental research, bringing together image, sound and the investigation of narratives and materialities.",
            alt: "Artwork Circuito residual 9, by Anti Ribeiro"
        },
        "obra-arora": {
            descricao: "A work that is part of Arorá's research on matter, forms and relationships of closeness between the public and the elements that make up the work.",
            alt: "Artwork π (pi), by Arorá"
        },
        "obra-barbara-banida": {
            descricao: "The work engages with the artist's research on speculative ecology, fiction and the creation of imaginaries that challenge conventional ways of thinking about nature.",
            alt: "Artwork Só as monstras respirarão embaixo d’água, by Bárbara Banida"
        },
        "obra-biarritzzz": {
            descricao: "A set of works that is part of the artist's investigation of digital languages, images and the construction of contemporary imaginaries.",
            alt: "Set Castelinho de Areia, by biarritzzz"
        },
        "obra-carolina-cordeiro": {
            descricao: "A work related to the artist's research on memory, the passage of time and the transformation of materials and objects.",
            alt: "Artwork O tempo é, by Carolina Cordeiro"
        },
        "obra-caroline-ricca-lee": {
            descricao: "A work related to the artist's research on memory, personal archives and ancestral narratives of Asian diasporas in Brazil.",
            alt: "Artwork Mercado de dádivas, by Caroline Ricca Lee"
        },
        "obra-chacha-barja": {
            descricao: "A work that engages with the artist's research on materiality, body and space, exploring the expressive possibilities of materials.",
            alt: "Artwork Com o sol, através do chão, entre a água, by Chacha Barja"
        },
        "obra-darks-miranda": {
            descricao: "Part of a set of works that explores the relationships between image, science fiction, landscape and imaginaries of the future.",
            alt: "Artwork Litoral, by Darks Miranda"
        },
        "obra-emer-freire": {
            nome: "Study of materiality",
            descricao: "Record for the composition of the profile. Inspired by the artist's research on materials, transformation and sculptural experimentation.",
            alt: "Provisional image of a demonstration work by Emer Freire"
        },
        "obra-fykya-pankararu": {
            nome: "Memories of the land",
            descricao: "Record for the composition of the profile. Inspired by the relationship between art, territory and traditional Indigenous knowledge.",
            alt: "Provisional image of a demonstration work by Fykyá Pankararu"
        },
        "obra-gilson-plano": {
            descricao: "A work that is part of Gilson Plano's research on matter, weight, fiction and enchantment, using everyday elements and materials.",
            alt: "Artwork Cintilação, by Gilson Plano"
        },
        "obra-helo-sanvoy": {
            descricao: "A work that is part of the artist's investigation of materials, processes and language experiments, exploring relationships between space and experience.",
            alt: "Artwork Parabrigar, by Helô Sanvoy"
        },
        "obra-iagor-peres": {
            descricao: "A work that is part of Iagor Peres's research on materiality, environment and transformation, considering the relationships between body, matter and space.",
            alt: "Artwork HZ X, by Iagor Peres"
        },
        "obra-josi": {
            nome: "Roots and memories",
            descricao: "Record for the composition of the profile. Inspired by the artist's research on manual knowledge, nature and organic materials.",
            alt: "Provisional image of a demonstration work by Josi"
        },
        "obra-jota-mombaca": {
            descricao: "A work that engages with the artist's research on memory, displacement, imagination and the possibilities of building other futures.",
            alt: "Artwork Um dia vou voltar, by Jota Mombaça"
        },
        "obra-kuenan-mayu": {
            nome: "Territories of memory",
            descricao: "Record for the composition of the profile. Inspired by the artist's research on spirituality, territory and ancestral Indigenous knowledge.",
            alt: "Provisional image of a demonstration work by Kuenan Mayu"
        },
        "obra-lia-d-castro": {
            nome: "Lia D Troia — Boi de Piranha series",
            descricao: "A work from the series Boi de Piranha, which engages with the artist's investigations of identity, social relations and power structures.",
            alt: "Artwork Lia D Troia, from the series Boi de Piranha, by Lia D’Castro"
        },
        "obra-lita-cerqueira": {
            nome: "Set of works",
            descricao: "A photographic set that presents part of Lita Cerqueira's career and her record of the culture, popular manifestations and experiences of Brazilian society.",
            alt: "Set of photographs by Lita Cerqueira"
        },
        "obra-marcelo-conceicao": {
            nome: "Urban prospecting",
            descricao: "Record for the composition of the profile. Inspired by the artist's practice of transforming materials found on the streets into three-dimensional structures.",
            alt: "Provisional image of a demonstration work by Marcelo Conceição"
        },
        "obra-moacir": {
            nome: "Untitled",
            descricao: "A drawing presented at the Panorama that is part of Moacir's visual universe, marked by figures, symbolic forms and references to nature and spirituality.",
            alt: "Artwork Sem título, by Moacir"
        },
        "obra-nazas": {
            nome: "Tecnobrega: imaginaries and territories",
            descricao: "Fictitious demonstration record for the composition of the profile. Inspired by the artist's research on tecnobrega, popular culture and Amazonian imaginaries. To be replaced with a confirmed work.",
            alt: "Provisional image of a demonstration work by Nazas"
        },
        "obra-osvaldo-gaia": {
            descricao: "A work that engages with the artist's research on structures, objects and references to the Amazonian universe and riverside life.",
            alt: "Artwork Mandíbula, by Osvaldo Gaia"
        },
        "obra-oto-ferreira": {
            descricao: "A work that is part of Oto Ferreira's research on wood, matter and references to everyday life and the Afro-Brazilian sacred.",
            alt: "Artwork Para onde ir quando tudo se finda, by Oto Ferreira"
        },
        "obra-rafael-chavez": {
            nome: "Ceramics and painting — set of works",
            descricao: "A set of works related to the artist's research on heat, fire and transformation, exploring matter and the processes of creation.",
            alt: "Set of works by Rafael Chavez"
        },
        "obra-rayana-rayo": {
            descricao: "A painting that is part of the artist's creation of imaginary landscapes and organisms, bringing together natural forms, memories and subjective experiences.",
            alt: "Artwork Ilha Monstro, by Rayana Rayo"
        },
        "obra-rodrigo-cass": {
            descricao: "A work related to the artist's research on surface, volume, color and space, bringing together elements of the constructive tradition and contemporary experimentation.",
            alt: "Artwork Manifestação Revolução Mística, by Rodrigo Cass"
        },
        "obra-rose-afefe": {
            descricao: "A work that engages with the artist's research on territory, memory and the construction of spaces of coexistence and belonging.",
            alt: "Artwork Posse simbólica, by Rose Afefé"
        },
        "obra-thais-muniz": {
            descricao: "A work related to the artist's investigations of identity, memory, displacement and belonging, bringing together personal and collective experiences.",
            alt: "Artwork Me leve para a terra que também é minha, by Thaís Muniz"
        },
        "obra-ygor-landarin": {
            descricao: "A work that is part of the artist's research on memory, archaeology and visual legacies, investigating relationships between time, permanence and transformation.",
            alt: "Artwork Onda mãe, by Ygor Landarin"
        }
    },

    // Termos curtos que se repetem. Valem para qualquer campo cujo texto seja IGUAL ao termo em português.
    // As áreas separadas por vírgula ("Vídeo, escultura e performance") são traduzidas termo a termo.
    termos: {
        // Áreas
        "Arte contemporânea": "Contemporary art",
        "Escultura e pintura": "Sculpture and painting",
        "Pintura e escultura": "Painting and sculpture",
        "Artes visuais e colagem": "Visual arts and collage",
        "Audiovisual e performance": "Audiovisual and performance",
        "Pintura e artes visuais": "Painting and visual arts",
        "Cerâmica e pintura": "Ceramics and painting",
        "Arte digital e multimídia": "Digital art and multimedia",
        "Artes visuais e instalação": "Visual arts and installation",
        "Instalação e pesquisa visual": "Installation and visual research",
        "Cerâmica e escultura": "Ceramics and sculpture",
        "Vídeo": "Video",
        "escultura e performance": "sculpture and performance",
        "Escultura e instalação": "Sculpture and installation",
        "Cerâmica e performance": "Ceramics and performance",
        "Artes visuais e performance": "Visual arts and performance",
        "Artes visuais e pintura": "Visual arts and painting",
        "Performance e arte interdisciplinar": "Performance and interdisciplinary art",
        "Pintura e arte indígena": "Painting and Indigenous art",
        "Artes visuais e pesquisa": "Visual arts and research",
        "Fotografia": "Photography",
        "Escultura e assemblage": "Sculpture and assemblage",
        "Arte bruta e desenho": "Art brut and drawing",
        "Escultura e marcenaria artística": "Sculpture and artistic woodworking",
        "Pintura": "Painting",
        "Pintura e arte contemporânea": "Painting and contemporary art",
        "Instalação e pintura": "Installation and painting",
        "Artes visuais e prática interdisciplinar": "Visual arts and interdisciplinary practice",
        "performance e instalação": "performance and installation",
        "Instalação": "Installation",
        "Escultura": "Sculpture",
        "Assemblage": "Assemblage",
        "Artes visuais": "Visual arts",
        "Vídeo e instalação": "Video and installation",
        "Arte indígena": "Indigenous art",
        "Arte interdisciplinar": "Interdisciplinary art",
        "Desenho": "Drawing",

        // Técnicas
        "Não informado": "Not specified",
        "Registro demonstrativo": "Demonstration record",
        "Registro demonstrativo fictício": "Fictitious demonstration record",

        // Atividades
        "Ateliê Aberto": "Open Studio"
    }

};
