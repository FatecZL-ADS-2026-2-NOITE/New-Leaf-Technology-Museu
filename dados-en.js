// Site data in ENGLISH. The Portuguese file is dados-pt.js.
// Each exhibition/fair/artist/artwork has the SAME "id" in both files. When you create a new one, fill in both files.
// Images: put the files in the "imagem" folder and write the path in "imagens" (e.g. "imagem/expo1.jpg").
// ATTENTION: all texts below are EXAMPLES: replace them with the real texts approved by the museum.

const dadosSite = {

    // Fixed site texts (menu, buttons, filters, titles...)
    textos: {
        menu_exposicoes: "exhibitions", menu_feiras: "fairs", menu_artistas: "artists", menu_obras: "artworks",
        menu_educativo: "education", menu_sobre: "about and visit", ingressos: "tickets",
        pular: "Skip to content", abrir_menu: "Open menu", aria_principal: "Main", aria_idioma: "Language",
        aria_home: "MAM – home page", fechar_detalhes: "Close details",
        titulo_index: "Museum of Modern Art of São Paulo", titulo_exposicoes: "Exhibitions", titulo_feiras: "Fairs",
        titulo_obras: "Artworks", titulo_artistas: "Artists", titulo_educativo: "Education", titulo_sobre: "About and visit",
        filtros_aria: "Filters", buscar_nome_artista: "Search by name or artist", buscar_artista: "Search by artist",
        digite_buscar: "Type to search", digite_nome: "Type the name", situacao: "Status", todas: "All",
        em_cartaz_opcao: "On view", encerradas_opcao: "Past (archive)", area: "Medium", limpar: "Clear filters",
        contador_exposicoes: "{n} of {total} exhibitions found", contador_feiras: "{n} of {total} fairs found",
        contador_obras: "{n} of {total} artworks found", contador_artistas: "{n} of {total} artists found",
        vazio: "Nothing found. Try another name or clear the filters.", nenhum_artista: "No artists found.",
        status_em_cartaz: "On view", status_encerrada: "Closed",
        secao_em_cartaz: "on view", todas_exposicoes: "all exhibitions", secao_feiras: "fairs", todas_feiras: "all fairs",
        secao_obras: "artworks", ver_galeria: "view gallery", secao_educativo: "education", ver_programacao: "view programme",
        secao_sobre: "about mam", saiba_mais: "learn more", ver_exposicao: "view exhibition",
        rotulo_sobre: "about", artistas_dois_pontos: "Artists:", visitacao: "Visiting", ingressos_oficial: "tickets on the official website",
        saiba_artistas: "learn more about our artists", ver_todas_obras: "see all artworks",
        aba_bio: "biography", aba_expo: "exhibitions", aba_feira: "fairs", aba_cv: "cv", nada_cadastrado: "Nothing listed yet.",
        outras_exposicoes: "other exhibitions", outras_feiras: "other fairs", outros_artistas: "other artists",
        obras_destaque: "featured artworks", aria_imagens: "Images of {nome}", aria_texto: "Text about {nome}",
        imagem_anterior: "Previous image", proxima_imagem: "Next image", ver_imagem: "View image {n}", obra_de: "Artwork by {nome}",
        educativo_intro: "Guided visits, workshops, school activities and cultural inclusion initiatives.",
        educativo_inscricao: "To sign up, use the", educativo_canais: "museum's official channels",
        visite: "visit", ingressos_informacoes: "tickets and information", site_oficial: "official website", instagram: "instagram"
    },

    museu: {
        nome: "Museum of Modern Art of São Paulo",
        endereco: "Av. Pedro Álvares Cabral, s/n – Ibirapuera Park, São Paulo, Brazil",
        horario: "Tuesday to Sunday, 10am to 6pm (to be confirmed)",
        ingressos: "https://mam.org.br",
        instagram: "https://www.instagram.com/mam_sp/",
        sobre: [
            "MAM brings people closer to modern and contemporary art, creating experiences that go beyond contemplating the works.",
            "Exhibitions, educational activities and projects encourage reflection, dialogue and different ways of interpreting art.",
            "The museum is a place of exchange and learning: it welcomes students, teachers, artists, researchers, tourists and families."
        ]
    },

    artistas: [
        {
            id: "artista-1", nome: "Sample Artist One", area: "Painting", cor: "#c8553d",
            bio: "Short artist biography, with career highlights and main works. Replace with the real text.",
            cv: ["2024 – Solo exhibition (example)", "2021 – Group exhibition (example)", "2018 – Award (example)"]
        },
        {
            id: "artista-2", nome: "Sample Artist Two", area: "Sculpture", cor: "#5b7c99",
            bio: "Short artist biography, with career highlights and main works. Replace with the real text.",
            cv: ["2023 – Solo exhibition (example)", "2020 – Artist residency (example)"]
        },
        {
            id: "artista-3", nome: "Sample Artist Three", area: "Photography", cor: "#7a8450",
            bio: "Short artist biography, with career highlights and main works. Replace with the real text.",
            cv: ["2022 – Solo exhibition (example)", "2019 – Biennial (example)"]
        }
    ],

    exposicoes: [
        {
            id: "exposicao-exemplo-1", nome: "Sample Exhibition One", area: "Painting, Sculpture",
            artistas: ["artista-1", "artista-2"], curadoria: "Curator name",
            local: "Ibirapuera Park, São Paulo", periodo: "On view until 15.03.2027",
            descricao: "Short summary of the exhibition, in one or two lines.",
            texto: [
                "Conceptual introduction to the exhibition. Replace with the curatorial text.",
                "Second paragraph, with the historical context and featured works.",
                "For longer texts, just add new paragraphs to this list."
            ],
            visita: "Visiting information: opening hours, age rating and accessibility.",
            creditos: "Image credits: photographer or archive.",
            status: true, cor: "#e3262e", imagens: ["imagens/expo1.jpg"], alt: "Image of the exhibition Sample Exhibition One"
        },
        {
            id: "exposicao-exemplo-2", nome: "Sample Exhibition Two", area: "Photography",
            artistas: ["artista-3"], curadoria: "Curator name",
            local: "Ibirapuera Park, São Paulo", periodo: "On view until 30.01.2027",
            descricao: "Short summary of the exhibition, in one or two lines.",
            texto: ["Conceptual introduction to the exhibition.", "Second paragraph."],
            visita: "Visiting information.", creditos: "Image credits.",
            status: true, cor: "#2b4c7e", imagens: ["imagens/expo2.jpg"], alt: "Image of the exhibition Sample Exhibition Two"
        },
        {
            id: "exposicao-exemplo-3", nome: "Sample Exhibition Three", area: "Painting, Photography",
            artistas: ["artista-1", "artista-3"], curadoria: "Curator name",
            local: "Ibirapuera Park, São Paulo", periodo: "02.2025 – 06.2025",
            descricao: "Closed exhibition, kept in the museum's archive.",
            texto: ["Introduction to the closed exhibition."],
            visita: "", creditos: "Image credits.",
            status: false, cor: "#d9a441", imagens: [], alt: "Image of the exhibition Sample Exhibition Three"
        }
    ],

    feiras: [
        {
            id: "feira-exemplo-1", nome: "Sample Fair One", area: "Painting, Sculpture",
            artistas: ["artista-1", "artista-2"], local: "Booth A1, Fair venue, City", periodo: "10 – 14.03.2027",
            descricao: "Short summary of the museum's participation in the fair.",
            texto: [
                "Text about the participation in the fair, with the selection of works and artists presented.",
                "Second paragraph, with the context of the fair."
            ],
            creditos: "Image credits.",
            status: true, cor: "#1f6f5c", imagens: ["imagens/feira1.jpg"], alt: "Image of the booth at Sample Fair One"
        },
        {
            id: "feira-exemplo-2", nome: "Sample Fair Two", area: "Photography",
            artistas: ["artista-3"], local: "Booth B4, Fair venue, City", periodo: "10.2026",
            descricao: "Past participation, kept in the archive.",
            texto: ["Text about the participation in the fair."], creditos: "Image credits.",
            status: false, cor: "#8a4f7d", imagens: ["imagens/feira2.jpg"], alt: "Image of the booth at Sample Fair Two"
        }
    ],

    obras: [
        { id: "obra-1", nome: "Artwork title 1", artista: "artista-1", exposicao: "exposicao-exemplo-1", area: "Painting", ano: "2019", tecnica: "Oil on canvas", dimensoes: "120 × 90 cm", descricao: "Short text that puts the artwork in context.", cor: "#c8553d", imagem: "imagens/obra1.jpg", alt: "Artwork Artwork title 1" },
        { id: "obra-2", nome: "Artwork title 2", artista: "artista-2", exposicao: "exposicao-exemplo-1", area: "Sculpture", ano: "2021", tecnica: "Steel and paint", dimensoes: "200 × 80 × 80 cm", descricao: "Short text that puts the artwork in context.", cor: "#5b7c99", imagem: "imagens/obra2.jpg", alt: "Artwork Artwork title 2" },
        { id: "obra-3", nome: "Artwork title 3", artista: "artista-3", exposicao: "exposicao-exemplo-2", area: "Photography", ano: "2022", tecnica: "Photograph", dimensoes: "60 × 90 cm", descricao: "Short text that puts the artwork in context.", cor: "#7a8450", imagem: "imagens/obra3.jpg", alt: "Artwork Artwork title 3" },
        { id: "obra-4", nome: "Artwork title 4", artista: "artista-1", exposicao: "exposicao-exemplo-3", area: "Painting", ano: "2017", tecnica: "Drawing", dimensoes: "50 × 70 cm", descricao: "Short text that puts the artwork in context.", cor: "#d9a441", imagem: "imagens/obra4.jpg", alt: "Artwork Artwork title 4" }
    ],

    atividades: [
        { nome: "Guided visit", tipo: "Visit", publico: "Schools and groups", data: "Advance booking", descricao: "A tour led by educators through the exhibitions on view." },
        { nome: "Creative workshop", tipo: "Workshop", publico: "Families and children", data: "On Saturdays", descricao: "Hands-on activity exploring techniques and ideas from the exhibitions." },
        { nome: "Meet the artists", tipo: "Talk", publico: "All audiences", data: "Date to be announced", descricao: "Open conversation with artists and curators." }
    ]
};
